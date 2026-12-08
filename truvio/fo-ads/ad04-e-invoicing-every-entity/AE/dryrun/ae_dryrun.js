#!/usr/bin/env node
// Dry run for an After Effects build script, without After Effects.
// Runs the .jsx against a strict mock of the AE scripting DOM and reports what AE would choke on:
//   - syntax ExtendScript (ES3) can't read: trailing commas, function declarations inside blocks
//   - unknown match names, and effects, shape contents or properties the script asks for that don't exist
//   - references used after an addProperty made them invalid ("Object is invalid" in AE)
//   - setValue on a keyed property, wrong value dimensions, ease arrays of the wrong length, influence out of range
//   - parenting to a layer whose scale is 0 at the current time
//   - expressions that don't parse, or that name a comp, layer, effect or parameter that isn't there
// It doesn't render anything. A clean dry run means the script should build; it does not mean the ad looks right.
//
// Usage: node ae_dryrun.js ../build_ad04_strands.jsx [--legacy-matte]
// acorn (npm i acorn) makes the syntax checks stricter; without it only a basic parse runs.
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
let acorn = null;
try { acorn = require("acorn"); } catch (e) { /* optional */ }

const jsxPath = path.resolve(process.argv[2] || "../build_ad04_strands.jsx");
const LEGACY_MATTE = process.argv.includes("--legacy-matte");
const src = fs.readFileSync(jsxPath, "utf8");
const problems = [], notes = [];
function problem(m) { problems.push(m); }

// ---------- 1. ExtendScript syntax ----------
for (let i = 0; i < src.length; i++) if (src.charCodeAt(i) > 126) { problem("non-ASCII character at offset " + i); break; }
if (acorn) {
  let ast;
  try { ast = acorn.parse(src, { ecmaVersion: 3, locations: true }); }
  catch (e) { console.error("ES3 parse failed: " + e.message); process.exit(1); }
  let prev = null;
  for (const tok of acorn.tokenizer(src, { ecmaVersion: 3, locations: true })) {
    if (prev && prev.type.label === "," && (tok.type.label === "]" || tok.type.label === "}"))
      problem("trailing comma at line " + prev.loc.start.line);
    prev = tok;
  }
  (function walk(node, okForDecl) {
    if (!node || typeof node.type !== "string") return;
    if (node.type === "FunctionDeclaration" && !okForDecl) problem("function declaration inside a block at line " + node.loc.start.line + " (not ES3)");
    for (const k of Object.keys(node)) {
      const v = node[k];
      const childOk = (node.type === "Program" || ((node.type === "FunctionDeclaration" || node.type === "FunctionExpression") && k === "body"));
      if (Array.isArray(v)) v.forEach(c => walk(c, childOk && node.type === "Program"));
      else if (v && typeof v.type === "string") {
        if (childOk && v.type === "BlockStatement") v.body.forEach(c => walk(c, true));
        else walk(v, false);
      }
    }
  })(ast, true);
} else {
  try { new Function(src); } catch (e) { console.error("parse failed: " + e.message); process.exit(1); }
  notes.push("acorn not installed: ES3-specific syntax checks skipped");
}

// ---------- 2. enums and small classes ----------
let enumN = 1000;
function enumOf(names) { const o = {}; names.forEach(n => { o[n] = ++enumN; }); return Object.freeze(o); }
const PropertyValueType = enumOf(["NO_VALUE", "ThreeD_SPATIAL", "ThreeD", "TwoD_SPATIAL", "TwoD", "OneD", "COLOR", "CUSTOM_VALUE", "MARKER", "LAYER_INDEX", "MASK_INDEX", "SHAPE", "TEXT_DOCUMENT"]);
const PropertyType = enumOf(["PROPERTY", "INDEXED_GROUP", "NAMED_GROUP"]);
const TrackMatteType = enumOf(["ALPHA", "ALPHA_INVERTED", "LUMA", "LUMA_INVERTED", "NO_TRACK_MATTE"]);
const ParagraphJustification = enumOf(["LEFT_JUSTIFY", "CENTER_JUSTIFY", "RIGHT_JUSTIFY", "FULL_JUSTIFY_LASTLINE_LEFT"]);
const AutoOrientType = enumOf(["NO_AUTO_ORIENT", "ALONG_PATH", "CAMERA_OR_POINT_OF_INTEREST", "CHARACTERS_TOWARD_CAMERA"]);

function strict(obj, label, staleCheck) {
  return new Proxy(obj, {
    get(t, k) {
      if (typeof k === "symbol" || k === "toJSON" || k === "then" || k === "inspect") return t[k];
      if (staleCheck && staleCheck()) throw new Error("Object is invalid (" + label + "." + String(k) + ")");
      if (!(k in t)) throw new Error("mock: " + label + " has no attribute '" + String(k) + "'");
      return t[k];
    },
    set(t, k, v) {
      if (staleCheck && staleCheck()) throw new Error("Object is invalid (" + label + "." + String(k) + " =)");
      if (!(k in t)) throw new Error("mock: can't set unknown attribute '" + String(k) + "' on " + label);
      t[k] = v; return true;
    }
  });
}

class KeyframeEase {
  constructor(speed, influence) {
    if (typeof speed !== "number" || typeof influence !== "number") throw new Error("KeyframeEase needs numbers");
    if (influence < 0.1 || influence > 100) throw new Error("KeyframeEase influence " + influence + " out of 0.1..100");
    this.speed = speed; this.influence = influence;
  }
}
class Shape { constructor() { this.vertices = []; this.inTangents = []; this.outTangents = []; this.closed = true; } }
class TextDocument {
  constructor(text) {
    this.text = text; this.font = "ArialMT"; this.fontSize = 36; this.fillColor = [1, 1, 1]; this.applyFill = true;
    this.applyStroke = false; this.justification = ParagraphJustification.LEFT_JUSTIFY; this.tracking = 0;
    this.leading = 43; this.autoLeading = true; this.fontObject = { isSubstitute: false };
  }
  resetCharStyle() {} resetParagraphStyle() {}
  clone() { const t = new TextDocument(this.text); Object.assign(t, this); t.fillColor = this.fillColor.slice(); return t; }
}
function newTextDoc(s) { return strict(new TextDocument(s), "TextDocument"); }

// ---------- 3. property schemas ----------
const PVT = PropertyValueType;
const EFFECTS = {
  "ADBE Color Control": { name: "Color Control", params: [["ADBE Color Control-0001", "Color", PVT.COLOR]] },
  "ADBE Slider Control": { name: "Slider Control", params: [["ADBE Slider Control-0001", "Slider", PVT.OneD]] },
  "ADBE Fill": { name: "Fill", params: [["ADBE Fill-0001", "Fill Mask", PVT.MASK_INDEX], ["ADBE Fill-0007", "All Masks", PVT.OneD], ["ADBE Fill-0002", "Color", PVT.COLOR], ["ADBE Fill-0006", "Invert", PVT.OneD], ["ADBE Fill-0003", "Horizontal Feather", PVT.OneD], ["ADBE Fill-0004", "Vertical Feather", PVT.OneD], ["ADBE Fill-0005", "Opacity", PVT.OneD]] },
  "ADBE Drop Shadow": { name: "Drop Shadow", params: [["ADBE Drop Shadow-0001", "Shadow Color", PVT.COLOR], ["ADBE Drop Shadow-0002", "Opacity", PVT.OneD], ["ADBE Drop Shadow-0003", "Direction", PVT.OneD], ["ADBE Drop Shadow-0004", "Distance", PVT.OneD], ["ADBE Drop Shadow-0005", "Softness", PVT.OneD], ["ADBE Drop Shadow-0006", "Shadow Only", PVT.OneD]] },
  "ADBE Ramp": { name: "Gradient Ramp", params: [["ADBE Ramp-0001", "Start of Ramp", PVT.TwoD_SPATIAL], ["ADBE Ramp-0002", "Start Color", PVT.COLOR], ["ADBE Ramp-0003", "End of Ramp", PVT.TwoD_SPATIAL], ["ADBE Ramp-0004", "End Color", PVT.COLOR], ["ADBE Ramp-0005", "Ramp Shape", PVT.OneD], ["ADBE Ramp-0006", "Ramp Scatter", PVT.OneD], ["ADBE Ramp-0007", "Blend With Original", PVT.OneD]] },
  "ADBE Motion Blur": { name: "Directional Blur", params: [["ADBE Motion Blur-0001", "Direction", PVT.OneD], ["ADBE Motion Blur-0002", "Blur Length", PVT.OneD]] }
};
const SHAPE_ITEMS = ["ADBE Vector Group", "ADBE Vector Shape - Group", "ADBE Vector Shape - Rect", "ADBE Vector Shape - Ellipse", "ADBE Vector Graphic - Stroke", "ADBE Vector Graphic - Fill", "ADBE Vector Filter - Trim"];
const SHAPE_SCHEMA = {
  "ADBE Vector Group": { name: "Group", kids: [["ADBE Vectors Group", "Contents", "INDEXED", SHAPE_ITEMS], ["ADBE Vector Transform Group", "Transform", "NAMED", [
    ["ADBE Vector Anchor", "Anchor Point", PVT.TwoD_SPATIAL], ["ADBE Vector Position", "Position", PVT.TwoD_SPATIAL], ["ADBE Vector Scale", "Scale", PVT.TwoD], ["ADBE Vector Rotation", "Rotation", PVT.OneD], ["ADBE Vector Group Opacity", "Opacity", PVT.OneD]]]] },
  "ADBE Vector Shape - Group": { name: "Path", kids: [["ADBE Vector Shape", "Path", PVT.SHAPE]] },
  "ADBE Vector Shape - Rect": { name: "Rectangle Path", kids: [["ADBE Vector Rect Size", "Size", PVT.TwoD], ["ADBE Vector Rect Position", "Position", PVT.TwoD_SPATIAL], ["ADBE Vector Rect Roundness", "Roundness", PVT.OneD]] },
  "ADBE Vector Shape - Ellipse": { name: "Ellipse Path", kids: [["ADBE Vector Ellipse Size", "Size", PVT.TwoD], ["ADBE Vector Ellipse Position", "Position", PVT.TwoD_SPATIAL]] },
  "ADBE Vector Graphic - Stroke": { name: "Stroke", kids: [["ADBE Vector Stroke Color", "Color", PVT.COLOR], ["ADBE Vector Stroke Opacity", "Opacity", PVT.OneD], ["ADBE Vector Stroke Width", "Stroke Width", PVT.OneD], ["ADBE Vector Stroke Line Cap", "Line Cap", PVT.OneD], ["ADBE Vector Stroke Line Join", "Line Join", PVT.OneD]] },
  "ADBE Vector Graphic - Fill": { name: "Fill", kids: [["ADBE Vector Fill Color", "Color", PVT.COLOR], ["ADBE Vector Fill Opacity", "Opacity", PVT.OneD]] },
  "ADBE Vector Filter - Trim": { name: "Trim Paths", kids: [["ADBE Vector Trim Start", "Start", PVT.OneD], ["ADBE Vector Trim End", "End", PVT.OneD], ["ADBE Vector Trim Offset", "Offset", PVT.OneD]] }
};
const DEFAULTS = { "ADBE Vector Trim End": 100, "ADBE Vector Rect Size": [100, 100], "ADBE Vector Ellipse Size": [100, 100], "ADBE Opacity": 100, "ADBE Scale": [100, 100, 100], "ADBE Vector Scale": [100, 100], "ADBE Vector Group Opacity": 100, "ADBE Vector Stroke Width": 2, "ADBE Vector Fill Opacity": 100, "ADBE Vector Stroke Opacity": 100 };

// ---------- 4. property nodes ----------
let wrapSerial = 0;
const expressions = [];   // {comp, layer, path, expr}
const egp = [];
class Node {
  constructor(layer, parent, mn, name, kind, spec) {
    this.layer = layer; this.parent = parent; this.matchName = mn; this.name = name; this.kind = kind; // "leaf" | "INDEXED" | "NAMED"
    this.spec = spec; this.children = []; this.gen = 0;
    if (kind === "leaf") { this.type = spec; this.keys = []; this.static = defaultValue(mn, spec); this.expression = ""; }
  }
  path() { const p = []; let n = this; while (n) { p.unshift(n.name); n = n.parent; } return this.layer.name + " > " + p.join(" > "); }
}
function defaultValue(mn, type) {
  if (mn in DEFAULTS) return Array.isArray(DEFAULTS[mn]) ? DEFAULTS[mn].slice() : DEFAULTS[mn];
  switch (type) {
    case PVT.OneD: case PVT.MASK_INDEX: return 0;
    case PVT.TwoD: case PVT.TwoD_SPATIAL: return [0, 0];
    case PVT.ThreeD: case PVT.ThreeD_SPATIAL: return [0, 0, 0];
    case PVT.COLOR: return [1, 1, 1, 1];
    case PVT.SHAPE: return new Shape();
    case PVT.TEXT_DOCUMENT: return new TextDocument("");
  }
  return 0;
}
function buildKids(node, kids) {
  for (const k of kids) {
    if (k[2] === "INDEXED" || k[2] === "NAMED") {
      const c = new Node(node.layer, node, k[0], k[1], k[2], k[3]);
      if (k[2] === "NAMED") buildKids(c, k[3]);
      node.children.push(c);
    } else node.children.push(new Node(node.layer, node, k[0], k[1], "leaf", k[2]));
  }
}
function makeContent(layer, parent, mn) {
  let node;
  if (EFFECTS[mn]) {
    node = new Node(layer, parent, mn, EFFECTS[mn].name, "NAMED", null);
    buildKids(node, EFFECTS[mn].params);
  } else if (SHAPE_SCHEMA[mn]) {
    node = new Node(layer, parent, mn, SHAPE_SCHEMA[mn].name, "NAMED", null);
    buildKids(node, SHAPE_SCHEMA[mn].kids);
  } else throw new Error("mock: unknown match name " + mn);
  // unique default names among siblings, as AE does ("Group 1", "Group 2")
  const same = parent.children.filter(c => c.matchName === mn).length;
  node.name = node.name + " " + (same + 1);
  return node;
}

function dims(type) { return type === PVT.TwoD ? 2 : type === PVT.ThreeD ? 3 : 1; }
function checkValue(node, v) {
  const t = node.type, where = node.path();
  const nums = (a, ok) => { if (!Array.isArray(a) || !ok.includes(a.length) || a.some(x => typeof x !== "number" || !isFinite(x))) throw new Error("bad value " + JSON.stringify(a) + " for " + where); };
  switch (t) {
    case PVT.OneD: case PVT.MASK_INDEX: if (typeof v !== "number" || !isFinite(v)) throw new Error("bad value " + v + " for " + where); break;
    case PVT.TwoD: case PVT.TwoD_SPATIAL: nums(v, [2]); break;
    case PVT.ThreeD: case PVT.ThreeD_SPATIAL: nums(v, node.layer.threeDLayer || node.layer.kind === "camera" ? [3] : [2, 3]); break;
    case PVT.COLOR: nums(v, [3, 4]); if (v.some(x => x < 0 || x > 1)) throw new Error("colour out of 0..1 for " + where); break;
    case PVT.SHAPE:
      if (!(v instanceof Shape)) throw new Error("Path needs a Shape: " + where);
      if (v.vertices.length < 2 || v.inTangents.length !== v.vertices.length || v.outTangents.length !== v.vertices.length) throw new Error("Shape vertices/tangents mismatch: " + where);
      break;
    case PVT.TEXT_DOCUMENT: if (!(v instanceof TextDocument)) throw new Error("Source Text needs a TextDocument: " + where); break;
    default: throw new Error("can't set " + where);
  }
}
function lerp(a, b, u) { return Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * u) : a + (b - a) * u; }
function valueAt(node, t) {
  const k = node.keys;
  if (!k.length) return node.static;
  if (t <= k[0].t) return k[0].v;
  if (t >= k[k.length - 1].t) return k[k.length - 1].v;
  for (let i = 0; i < k.length - 1; i++) if (t >= k[i].t && t <= k[i + 1].t) {
    if (typeof k[i].v !== "number" && !Array.isArray(k[i].v)) return k[i].v;
    return lerp(k[i].v, k[i + 1].v, (t - k[i].t) / (k[i + 1].t - k[i].t));
  }
}
const spatial = t => t === PVT.TwoD_SPATIAL || t === PVT.ThreeD_SPATIAL;
function easeDims(node) { return node.type === PVT.TwoD ? 2 : node.type === PVT.ThreeD ? 3 : 1; }

function wrap(node) {
  const anc = []; let p = node.parent;
  while (p) { anc.push([p, p.gen]); p = p.parent; }
  const stale = () => anc.some(([g, gen]) => g.gen !== gen);
  const id = ++wrapSerial;
  const f = { _node: node, _id: id };
  Object.defineProperty(f, "name", { get: () => node.name, set: v => { if (node.kind === "leaf") throw new Error("can't rename a property"); node.name = String(v); }, enumerable: true });
  Object.defineProperty(f, "matchName", { get: () => node.matchName, enumerable: true });
  Object.defineProperty(f, "parentProperty", { get: () => node.parent ? wrap(node.parent) : null, enumerable: true });
  if (node.kind === "leaf") {
    Object.defineProperty(f, "propertyType", { get: () => PropertyType.PROPERTY, enumerable: true });
    Object.defineProperty(f, "propertyValueType", { get: () => node.type, enumerable: true });
    Object.defineProperty(f, "value", { get: () => { const v = valueAt(node, 0); return v instanceof TextDocument ? strict(v.clone(), "TextDocument") : (Array.isArray(v) ? v.slice() : v); }, enumerable: true });
    Object.defineProperty(f, "numKeys", { get: () => node.keys.length, enumerable: true });
    Object.defineProperty(f, "expression", { get: () => node.expression, set: v => setExpr(node, v), enumerable: true });
    Object.defineProperty(f, "canSetExpression", { get: () => true, enumerable: true });
    const unwrapTD = v => (v && v.clone && v instanceof TextDocument) ? v : (v && typeof v === "object" && !Array.isArray(v) && "font" in v ? Object.assign(new TextDocument(""), v) : v);
    f.setValue = v => {
      if (node.keys.length) throw new Error("setValue on a keyed property: " + node.path());
      v = unwrapTD(v); checkValue(node, v);
      node.static = v instanceof TextDocument ? v.clone() : (Array.isArray(v) ? v.slice() : v);
    };
    f.setValueAtTime = (t, v) => {
      if (node.type === PVT.TEXT_DOCUMENT) v = unwrapTD(v);
      checkValue(node, v);
      if (typeof t !== "number" || !isFinite(t)) throw new Error("bad key time on " + node.path());
      const comp = node.layer.containingComp;
      if (t < -1e-9 || t > comp.duration + 1e-9) problem("key at " + t.toFixed(3) + " s outside the comp on " + node.path());
      const i = node.keys.findIndex(k => Math.abs(k.t - t) < 1e-6);
      const key = { t, v: Array.isArray(v) ? v.slice() : v, ease: null };
      if (i >= 0) node.keys[i] = key; else { node.keys.push(key); node.keys.sort((a, b) => a.t - b.t); }
    };
    f.valueAtTime = t => valueAt(node, t);
    f.nearestKeyIndex = t => { if (!node.keys.length) throw new Error("no keys on " + node.path()); let b = 0; node.keys.forEach((k, i) => { if (Math.abs(k.t - t) < Math.abs(node.keys[b].t - t)) b = i; }); return b + 1; };
    f.keyTime = i => node.keys[i - 1].t;
    f.keyValue = i => node.keys[i - 1].v;
    const keyCheck = i => { if (!(i >= 1 && i <= node.keys.length)) throw new Error("key index " + i + " out of range on " + node.path()); };
    f.setTemporalEaseAtKey = (i, ein, eout) => {
      keyCheck(i);
      const n = easeDims(node);
      for (const arr of [ein, eout]) {
        if (!Array.isArray(arr) || arr.length !== n) throw new Error("ease array length " + (arr && arr.length) + ", expected " + n + " on " + node.path());
        arr.forEach(e => { if (!(e instanceof KeyframeEase)) throw new Error("ease must be KeyframeEase on " + node.path()); });
      }
      node.keys[i - 1].ease = [ein, eout];
    };
    const sp = name => { if (!spatial(node.type)) throw new Error(name + " on a non-spatial property: " + node.path()); };
    f.setSpatialAutoBezierAtKey = (i, b) => { sp("setSpatialAutoBezierAtKey"); keyCheck(i); };
    f.setSpatialContinuousAtKey = (i, b) => { sp("setSpatialContinuousAtKey"); keyCheck(i); };
    f.setSpatialTangentsAtKey = (i, a, b) => {
      sp("setSpatialTangentsAtKey"); keyCheck(i);
      const n = node.type === PVT.ThreeD_SPATIAL ? 3 : 2;
      if (a.length !== n || b.length !== n) throw new Error("spatial tangent length " + a.length + ", expected " + n + " on " + node.path());
    };
    f.canAddToMotionGraphicsTemplate = c => true;
    f.addToMotionGraphicsTemplateAs = (c, label) => { egp.push({ comp: c.name, label, path: node.path() }); return true; };
    f.addToMotionGraphicsTemplate = c => { egp.push({ comp: c.name, label: node.name, path: node.path() }); return true; };
  } else {
    Object.defineProperty(f, "propertyType", { get: () => node.kind === "INDEXED" ? PropertyType.INDEXED_GROUP : PropertyType.NAMED_GROUP, enumerable: true });
    Object.defineProperty(f, "numProperties", { get: () => node.children.length, enumerable: true });
    f.property = key => {
      let c;
      if (typeof key === "number") c = node.children[key - 1];
      else c = node.children.find(x => x.matchName === key) || node.children.find(x => x.name === key);
      if (!c) {
        if (node.matchName === "ADBE Transform Group") throw new Error("mock: " + key + " isn't on " + node.path() + (/Rotate [XY]|Orientation/.test(key) ? " (3D-only: set threeDLayer first)" : ""));
        throw new Error("mock: " + node.path() + " has no property " + key);
      }
      return wrap(c);
    };
    f.canAddProperty = mn => node.kind === "INDEXED" && node.spec.includes(mn);
    f.addProperty = mn => {
      if (node.kind !== "INDEXED") throw new Error("addProperty on a named group: " + node.path());
      if (!node.spec.includes(mn)) throw new Error("can't add " + mn + " to " + node.path());
      const c = makeContent(node.layer, node, mn);
      node.children.push(c);
      node.gen++;
      return wrap(c);
    };
  }
  return strict(f, node.path(), stale);
}

function setExpr(node, v) {
  if (typeof v !== "string") throw new Error("expression must be a string: " + node.path());
  node.expression = v;
  if (v) expressions.push({ node, expr: v });
}

// ---------- 5. layers, comps, project ----------
const items = [];
class Item { constructor(name) { this.name = name; this.parentFolder = null; this.id = items.length + 1; items.push(this); } }
class FolderItem extends Item {}
class FootageItem extends Item { constructor(name, w, h, file) { super(name); this.width = w; this.height = h; this.file = file; } }
class CompItem extends Item {
  constructor(name, w, h, par, dur, fps) {
    super(name);
    if (!(w > 0 && h > 0 && dur > 0 && fps > 0)) throw new Error("bad comp settings for " + name);
    this.width = w; this.height = h; this.pixelAspect = par; this.duration = dur; this.frameRate = fps;
    this.bgColor = [0, 0, 0]; this.motionBlur = false; this.time = 0; this.motionGraphicsTemplateName = "";
    this._layers = [];
    const self = this;
    this.layers = strict({
      add: (item) => {
        if (!(item instanceof CompItem || item instanceof FootageItem)) throw new Error("layers.add needs an item");
        if (item === self) throw new Error("can't add a comp to itself");
        return self._add(new Layer(self, "av", item.name, item));
      },
      addText: (s) => { const L = new Layer(self, "text", typeof s === "string" ? s.split("\r")[0] : "Text"); L._text.children[0].static = new TextDocument(s || ""); return self._add(L); },
      addShape: () => self._add(new Layer(self, "shape", "Shape Layer " + (self._layers.filter(l => l.kind === "shape").length + 1))),
      addNull: (d) => { const L = new Layer(self, "av", "Null"); L.nullLayer = true; L._tr.children.find(c => c.matchName === "ADBE Anchor Point").static = [50, 50]; return self._add(L); },
      addSolid: (col, name, w, h, par, d) => { checkColor(col, "solid"); if (!(w > 0 && h > 0)) throw new Error("bad solid size"); return self._add(new Layer(self, "av", name, new FootageItem(name, w, h, null))); },
      addCamera: (name, poi) => { if (!Array.isArray(poi) || poi.length !== 2) throw new Error("addCamera needs a 2D centre point"); return self._add(new Layer(self, "camera", name)); },
      get length() { return self._layers.length; }
    }, "LayerCollection of " + name);
  }
  get numLayers() { return this._layers.length; }
  _add(L) { this._layers.unshift(L); return L._proxy; }
  layer(k) {
    const L = typeof k === "number" ? this._layers[k - 1] : this._layers.find(l => l.name === k);
    if (!L) throw new Error("mock: no layer " + k + " in " + this.name);
    return L._proxy;
  }
  openInViewer() {}
}
function checkColor(c, w) { if (!Array.isArray(c) || c.length < 3 || c.some(x => x < 0 || x > 1)) throw new Error("bad colour for " + w); }

class Layer {
  constructor(comp, kind, name, source) {
    this.containingComp = comp; this.kind = kind; this.source = source || null;
    this._name = name; this.enabled = true; this.guideLayer = false; this.shy = false; this._three = false;
    this.motionBlur = false; this.adjustmentLayer = false; this.nullLayer = false; this._parent = null;
    this._start = 0; this.inPoint = 0; this.outPoint = comp.duration; this.matte = null; this.matteType = null;
    this.autoOrient = AutoOrientType.ALONG_PATH;
    const root = new Node(this, null, "ADBE Layer", "", "NAMED", null);
    this._root = root;
    const tr = new Node(this, root, "ADBE Transform Group", "Transform", "NAMED", null);
    if (kind === "camera") buildKids(tr, [["ADBE Anchor Point", "Point of Interest", PVT.ThreeD_SPATIAL], ["ADBE Position", "Position", PVT.ThreeD_SPATIAL], ["ADBE Orientation", "Orientation", PVT.ThreeD], ["ADBE Rotate X", "X Rotation", PVT.OneD], ["ADBE Rotate Y", "Y Rotation", PVT.OneD], ["ADBE Rotate Z", "Z Rotation", PVT.OneD]]);
    else buildKids(tr, [["ADBE Anchor Point", "Anchor Point", PVT.ThreeD_SPATIAL], ["ADBE Position", "Position", PVT.ThreeD_SPATIAL], ["ADBE Scale", "Scale", PVT.ThreeD], ["ADBE Rotate Z", "Rotation", PVT.OneD], ["ADBE Opacity", "Opacity", PVT.OneD]]);
    if (kind !== "camera") {
      const pos = tr.children.find(c => c.matchName === "ADBE Position");
      pos.static = source && source.width ? [comp.width / 2, comp.height / 2] : [comp.width / 2, comp.height / 2];
      const ap = tr.children.find(c => c.matchName === "ADBE Anchor Point");
      ap.static = source && source.width ? [source.width / 2, source.height / 2] : [0, 0];
    }
    root.children.push(tr);
    this._tr = tr;
    if (kind !== "camera") root.children.push(new Node(this, root, "ADBE Effect Parade", "Effects", "INDEXED", Object.keys(EFFECTS)));
    if (kind === "shape") root.children.push(new Node(this, root, "ADBE Root Vectors Group", "Contents", "INDEXED", SHAPE_ITEMS));
    if (kind === "text") {
      const tp = new Node(this, root, "ADBE Text Properties", "Text", "NAMED", null);
      buildKids(tp, [["ADBE Text Document", "Source Text", PVT.TEXT_DOCUMENT]]);
      root.children.push(tp); this._text = tp;
    }
    if (kind === "camera") {
      const co = new Node(this, root, "ADBE Camera Options Group", "Camera Options", "NAMED", null);
      buildKids(co, [["ADBE Camera Zoom", "Zoom", PVT.OneD], ["ADBE Camera Depth of Field", "Depth of Field", PVT.OneD], ["ADBE Camera Focus Distance", "Focus Distance", PVT.OneD], ["ADBE Camera Aperture", "Aperture", PVT.OneD], ["ADBE Camera Blur Level", "Blur Level", PVT.OneD]]);
      root.children.push(co);
    }
    const self = this;
    const face = {
      get name() { return self._name; }, set name(v) { self._name = String(v); },
      get index() { return comp._layers.indexOf(self) + 1; },
      get containingComp() { return comp; },
      get source() { return self.source; },
      get enabled() { return self.enabled; }, set enabled(v) { self.enabled = !!v; },
      get guideLayer() { return self.guideLayer; }, set guideLayer(v) { self.guideLayer = !!v; },
      get shy() { return self.shy; }, set shy(v) { self.shy = !!v; },
      get motionBlur() { return self.motionBlur; }, set motionBlur(v) { self.motionBlur = !!v; },
      get adjustmentLayer() { return self.adjustmentLayer; }, set adjustmentLayer(v) { if (kind !== "av") throw new Error("adjustmentLayer on " + kind); self.adjustmentLayer = !!v; },
      get nullLayer() { return self.nullLayer; },
      get threeDLayer() { return self._three; },
      set threeDLayer(v) {
        if (kind === "camera") throw new Error("threeDLayer on a camera");
        self._three = !!v;
        if (v) buildKids(tr, [["ADBE Orientation", "Orientation", PVT.ThreeD], ["ADBE Rotate X", "X Rotation", PVT.OneD], ["ADBE Rotate Y", "Y Rotation", PVT.OneD]]);
      },
      get autoOrient() { return self.autoOrient; }, set autoOrient(v) { self.autoOrient = v; },
      get parent() { return self._parent ? self._parent._proxy : null; },
      set parent(p) {
        if (p === null) { self._parent = null; return; }
        const P = p._layer;
        if (!P || P.containingComp !== comp) throw new Error("parent must be a layer in the same comp: " + self._name);
        for (let q = P; q; q = q._parent) if (q === self) throw new Error("parent cycle: " + self._name);
        if (P.kind !== "camera") {
          const sc = valueAt(P._tr.children.find(c => c.matchName === "ADBE Scale"), comp.time);
          if (sc[0] === 0 || sc[1] === 0) problem("parented " + self._name + " to " + P._name + " while its scale is 0: AE would blow up the child's scale");
        }
        self._parent = P;
      },
      get startTime() { return self._start; },
      set startTime(t) { const d = t - self._start; self._start = t; self.inPoint += d; self.outPoint = Math.min(comp.duration, self.outPoint + d); },
      get inPoint() { return self.inPoint; }, set inPoint(t) { self.inPoint = t; },
      get outPoint() { return self.outPoint; }, set outPoint(t) { if (t <= self.inPoint) throw new Error("outPoint before inPoint on " + self._name); self.outPoint = t; },
      set trackMatteType(t) {
        const i = comp._layers.indexOf(self);
        if (i === 0) throw new Error("trackMatteType on the top layer: no matte above " + self._name);
        self.matte = comp._layers[i - 1]; self.matteType = t;
      },
      get trackMatteType() { return self.matteType || TrackMatteType.NO_TRACK_MATTE; },
      moveBefore: (o) => { const O = o._layer; comp._layers.splice(comp._layers.indexOf(self), 1); comp._layers.splice(comp._layers.indexOf(O), 0, self); },
      moveToBeginning: () => { comp._layers.splice(comp._layers.indexOf(self), 1); comp._layers.unshift(self); },
      property: (k) => wrap(root).property(k),
      _layer: self
    };
    face.setTrackMatte = LEGACY_MATTE ? undefined : (m, t) => { const M = m._layer; if (!M || M.containingComp !== comp || M === self) throw new Error("bad matte for " + self._name); self.matte = M; self.matteType = t; };
    this._proxy = strict(face, "Layer(" + name + ")");
  }
  get name() { return this._name; }
  get threeDLayer() { return this._three; }
}

function pngSize(file) {
  const b = fs.readFileSync(file);
  if (b.toString("ascii", 1, 4) !== "PNG") throw new Error("not a PNG: " + file);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}
class MockFile {
  constructor(p) { this._p = path.resolve(String(p)); }
  get exists() { return fs.existsSync(this._p); }
  get fsName() { return this._p; }
  get parent() { return new MockFile(path.dirname(this._p)); }
  get name() { return path.basename(this._p); }
  static openDialog() { problem("File.openDialog was called: the script didn't find its file"); return null; }
}
class ImportOptions { constructor(f) { if (!(f instanceof MockFile)) throw new Error("ImportOptions needs a File"); this.file = f; } }

const alerts = [];
const app = strict({
  project: strict({
    items: strict({
      addComp: (n, w, h, par, d, fps) => new CompItem(n, w, h, par, d, fps),
      addFolder: n => new FolderItem(n)
    }, "ItemCollection"),
    get numItems() { return items.length; },
    item: i => items[i - 1],
    importFile: (o) => {
      if (!o.file.exists) throw new Error("import: file not found " + o.file.fsName);
      const [w, h] = pngSize(o.file.fsName);
      return new FootageItem(path.basename(o.file.fsName), w, h, o.file.fsName);
    }
  }, "Project"),
  beginUndoGroup: () => {}, endUndoGroup: () => {},
  fonts: strict({ getFontsByPostScriptName: n => [{ postScriptName: n }] }, "Fonts")
}, "app");

const sandbox = {
  app, alert: m => alerts.push(String(m)), $: { fileName: jsxPath, writeln: () => {} },
  File: MockFile, ImportOptions, Shape, KeyframeEase, CompItem, FootageItem, FolderItem,
  PropertyValueType, PropertyType, TrackMatteType, ParagraphJustification, AutoOrientType, TextDocument
};
vm.createContext(sandbox);
vm.runInContext(src, sandbox, { filename: path.basename(jsxPath) });

// ---------- 6. checks after the build ----------
const comps = items.filter(i => i instanceof CompItem);
const compByName = n => comps.filter(c => c.name === n);
for (const c of comps) {
  const seen = {};
  for (const L of c._layers) { if (seen[L.name]) problem("duplicate layer name '" + L.name + "' in " + c.name); seen[L.name] = 1; }
}
function effectParamOk(layer, effName, param) {
  const fxp = layer._root.children.find(n => n.matchName === "ADBE Effect Parade");
  if (!fxp) return "no effects on " + layer.name;
  const e = fxp.children.find(n => n.name === effName);
  if (!e) return "no effect '" + effName + "' on " + layer.name;
  if (param && !e.children.find(p => p.name === param)) return "effect '" + effName + "' has no parameter '" + param + "'";
  return null;
}
for (const { node, expr } of expressions) {
  const where = node.layer.containingComp.name + " / " + node.path();
  if (acorn) { try { acorn.parse(expr, { ecmaVersion: 2018 }); } catch (e) { problem("expression doesn't parse (" + e.message + ") on " + where); } }
  const re = /(thisComp|comp\("([^"]+)"\))\.layer\("([^"]+)"\)((?:\.[A-Za-z]+(?:\("[^"]*"\))?(?:\("[^"]*"\))?)*)/g;
  let m;
  while ((m = re.exec(expr))) {
    const cs = m[1] === "thisComp" ? [node.layer.containingComp] : compByName(m[2]);
    if (cs.length !== 1) { problem((cs.length ? "ambiguous" : "missing") + " comp '" + m[2] + "' in expression on " + where); continue; }
    const L = cs[0]._layers.find(l => l.name === m[3]);
    if (!L) { problem("missing layer '" + m[3] + "' in expression on " + where); continue; }
    const tail = m[4] || "";
    const em = /^\.effect\("([^"]+)"\)(?:\("([^"]+)"\))?/.exec(tail);
    if (em) { const err = effectParamOk(L, em[1], em[2]); if (err) problem(err + " (expression on " + where + ")"); }
    if (/^\.text\.sourceText/.test(tail) && L.kind !== "text") problem("'" + m[3] + "' isn't a text layer (expression on " + where + ")");
    if (/^\.sourceRectAtTime/.test(tail) && L.kind !== "text" && L.kind !== "shape") problem("sourceRectAtTime on a " + L.kind + " layer (" + where + ")");
    if (L.containingComp === node.layer.containingComp && /^\.sourceRectAtTime/.test(tail)) {
      // a sourceRect dependency on a child that is parented to us is fine; one on ourselves is a loop
      if (L === node.layer) problem("expression reads its own layer's sourceRect: " + where);
    }
  }
}
for (const c of comps) for (const L of c._layers) {
  if (L.matte && !L.matte.enabled === false) {}
  if (L.matte && L.matte.enabled) notes.push("matte layer " + L.matte.name + " is still visible");
  if (L.kind === "text") {
    const td = L._text.children[0].static;
    if (!L.guideLayer && !["MuseoSlab-700", "BeVietnamPro-Medium"].includes(td.font)) problem("text layer " + L.name + " in " + c.name + " uses font " + td.font);
  }
}

// ---------- 7. report ----------
console.log("Dry run of " + path.basename(jsxPath) + (LEGACY_MATTE ? " (legacy track matte path)" : ""));
for (const c of comps) {
  console.log("\n" + c.name + "  " + c.width + "x" + c.height + ", " + c.frameRate + " fps, " + c.duration + " s, " + c._layers.length + " layers");
  if (c._layers.length > 12 && c.name.indexOf("Ad04_Strands") === 0) {
    c._layers.forEach((L, i) => {
      let k = 0; (function count(n) { if (n.kind === "leaf") k += n.keys.length; n.children.forEach(count); })(L._root);
      const flags = [L.kind, L._three ? "3D" : "", L._parent ? "parent " + L._parent.name : "", L.matte ? "matte " + L.matte.name : "", L.guideLayer ? "guide" : "", !L.enabled ? "hidden" : "",
        (L.inPoint > 0 || L.outPoint < c.duration) ? ("in " + Math.round(L.inPoint * c.frameRate) + " out " + Math.round(L.outPoint * c.frameRate)) : "", k ? k + " keys" : ""].filter(Boolean).join(", ");
      console.log("  " + String(i + 1).padStart(3) + "  " + L.name.padEnd(28) + flags);
    });
  } else console.log("  " + c._layers.map(L => L.name).join(", "));
}
console.log("\nExpressions: " + expressions.length + "   Essential Graphics entries: " + egp.length);
alerts.forEach(a => { if (/stopped/i.test(a)) problem("script alert: " + a); });
console.log("Alerts from the script:\n  " + alerts.join("\n  ").replace(/\n/g, "\n  "));
notes.forEach(n => console.log("Note: " + n));
if (problems.length) { console.log("\nPROBLEMS (" + problems.length + "):"); problems.forEach(p => console.log("  - " + p)); process.exit(2); }
console.log("\nNo problems found.");

// ---------- 8. optional schematic frames: --frames out.html f1,f2,... ----------
// A rough SVG drawing of the mock's layers at chosen frames, to check layout and framing.
// Linear interpolation (no eases), estimated text widths, a stand-in font, no motion blur. Not a render.
const fi = process.argv.indexOf("--frames");
if (fi > 0) {
  const out = process.argv[fi + 1];
  const frames = (process.argv[fi + 2] || "0,15,30,48,66,84,110,140,200,240,299").split(",").map(Number);
  const main = comps.find(c => c.name === "Ad04_Strands_4x5");
  const fps = main.frameRate;
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const rgb = c => "rgb(" + c.slice(0, 3).map(x => Math.round(x * 255)).join(",") + ")";
  const kid = (n, mn) => n.children.find(c => c.matchName === mn);
  const tprop = (L, mn) => kid(L._tr, mn);
  let uid = 0;

  function textOf(L, t) { return String(evalProp(kid(L._text, "ADBE Text Document"), t, L).text); }
  function textRect(L, t) {
    const td = kid(L._text, "ADBE Text Document").static;
    const lines = textOf(L, t).split("\r");
    const k = td.font.indexOf("Museo") === 0 ? 0.6 : 0.56;
    const w = Math.max.apply(null, lines.map(s => s.length)) * td.fontSize * k;
    const lead = td.autoLeading ? td.fontSize * 1.2 : td.leading;
    const left = td.justification === ParagraphJustification.LEFT_JUSTIFY ? 0 : -w / 2;
    return { left, top: -td.fontSize * 0.75, width: w, height: td.fontSize * 0.75 + lead * (lines.length - 1) + td.fontSize * 0.2 };
  }
  function layerApi(L, t) {
    return {
      get text() { return { sourceText: { text: textOf(L, t), toString() { return textOf(L, t); } } }; },
      sourceRectAtTime: () => textRect(L, t),
      effect: name => { const e = kid(L._root, "ADBE Effect Parade").children.find(x => x.name === name); return p => evalProp(e.children.find(x => x.name === p), t, L); },
      transform: { position: valueAt(tprop(L, "ADBE Position"), t) }
    };
  }
  function evalProp(node, t, L) {
    const v = valueAt(node, t);
    if (!node.expression || /value \+/.test(node.expression) || /transform\.position/.test(node.expression)) return v;
    const comp = L.containingComp;
    const ctx = {
      time: t, value: v, Math,
      thisComp: { layer: n => layerApi(comp._layers.find(l => l.name === n), t) },
      comp: n => ({ layer: m => layerApi(compByName(n)[0]._layers.find(l => l.name === m), t) }),
      sourceRectAtTime: () => textRect(L, t)
    };
    try {
      const r = new Function("ctx", "with (ctx) { return eval(" + JSON.stringify(node.expression) + "); }")(ctx);
      if (node.type === PVT.TEXT_DOCUMENT) { const td = v.clone(); td.text = String(r); return td; }
      return r;
    } catch (e) { if (process.env.DEBUG_EXPR) console.log("expr fail:", e.message, "::", node.expression.slice(0, 80)); return v; }
  }
  const P = (L, mn, t) => evalProp(tprop(L, mn), t, L);
  function xform(L, t) {
    const p = P(L, "ADBE Position", t), a = P(L, "ADBE Anchor Point", t);
    const s = L.kind === "camera" ? [100, 100] : P(L, "ADBE Scale", t), r = valueAt(tprop(L, "ADBE Rotate Z"), t);
    return "translate(" + p[0] + "," + p[1] + ") rotate(" + r + ") scale(" + s[0] / 100 + "," + s[1] / 100 + ") translate(" + (-a[0]) + "," + (-a[1]) + ")";
  }
  function fxColor(L, t, mn, param) {
    const e = kid(L._root, "ADBE Effect Parade").children.find(x => x.matchName === mn);
    return e ? evalProp(kid(e, param), t, L) : null;
  }
  function shadowAttr(L, t, defs) {
    if (!fxColor(L, t, "ADBE Drop Shadow", "ADBE Drop Shadow-0001")) return "";
    const id = "sh" + (++uid);
    defs.push('<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="12" stdDeviation="18" flood-color="#400685" flood-opacity="0.18"/></filter>');
    return ' filter="url(#' + id + ')"';
  }
  function shapeSvg(L, group, t, strokeOverride) {
    let s = "";
    const shapes = [], vecs = group.matchName === "ADBE Root Vectors Group" ? group : kid(group, "ADBE Vectors Group");
    let fillC = null, stroke = null, trim = null;
    for (const c of vecs.children) {
      if (c.matchName === "ADBE Vector Graphic - Fill") fillC = rgb(evalProp(kid(c, "ADBE Vector Fill Color"), t, L));
      if (c.matchName === "ADBE Vector Graphic - Stroke") stroke = { c: rgb(evalProp(kid(c, "ADBE Vector Stroke Color"), t, L)), w: evalProp(kid(c, "ADBE Vector Stroke Width"), t, L) };
      if (c.matchName === "ADBE Vector Filter - Trim") trim = valueAt(kid(c, "ADBE Vector Trim End"), t);
    }
    if (strokeOverride && stroke) stroke.c = strokeOverride;
    const paint = (extra) => ' fill="' + (fillC || "none") + '"' + (stroke ? ' stroke="' + stroke.c + '" stroke-width="' + stroke.w + '" stroke-linecap="round" stroke-linejoin="round"' : "") + (extra || "");
    for (const c of vecs.children) {
      if (c.matchName === "ADBE Vector Group") {
        const tg = kid(c, "ADBE Vector Transform Group");
        const gp = evalProp(kid(tg, "ADBE Vector Position"), t, L), gr = valueAt(kid(tg, "ADBE Vector Rotation"), t);
        s += '<g transform="translate(' + gp[0] + "," + gp[1] + ") rotate(" + gr + ')">' + shapeSvg(L, c, t, strokeOverride) + "</g>";
      } else if (c.matchName === "ADBE Vector Shape - Rect") {
        const sz = evalProp(kid(c, "ADBE Vector Rect Size"), t, L), ps = valueAt(kid(c, "ADBE Vector Rect Position"), t), rd = valueAt(kid(c, "ADBE Vector Rect Roundness"), t);
        const r = Math.min(rd, sz[0] / 2, sz[1] / 2);
        s += '<rect x="' + (ps[0] - sz[0] / 2) + '" y="' + (ps[1] - sz[1] / 2) + '" width="' + sz[0] + '" height="' + sz[1] + '" rx="' + r + '"' + paint() + "/>";
      } else if (c.matchName === "ADBE Vector Shape - Ellipse") {
        const sz = valueAt(kid(c, "ADBE Vector Ellipse Size"), t);
        s += '<ellipse cx="0" cy="0" rx="' + sz[0] / 2 + '" ry="' + sz[1] / 2 + '"' + paint() + "/>";
      } else if (c.matchName === "ADBE Vector Shape - Group") {
        const sh = kid(c, "ADBE Vector Shape").static, v = sh.vertices;
        let d = "M" + v[0][0] + "," + v[0][1];
        for (let i = 1; i < v.length; i++) {
          const a = v[i - 1], b = v[i], o = sh.outTangents[i - 1], n = sh.inTangents[i];
          d += " C" + (a[0] + o[0]) + "," + (a[1] + o[1]) + " " + (b[0] + n[0]) + "," + (b[1] + n[1]) + " " + b[0] + "," + b[1];
        }
        if (trim !== null && trim <= 0.01) continue;
        s += '<path d="' + d + '"' + paint(trim !== null && trim < 100 ? ' pathLength="100" stroke-dasharray="' + trim + ' 200"' : "") + "/>";
      }
    }
    return s;
  }
  function textSvg(L, t) {
    const td = kid(L._text, "ADBE Text Document").static;
    const col = fxColor(L, t, "ADBE Fill", "ADBE Fill-0002") || td.fillColor;
    const lines = textOf(L, t).split("\r"), lead = td.autoLeading ? td.fontSize * 1.2 : td.leading;
    const anchor = td.justification === ParagraphJustification.LEFT_JUSTIFY ? "start" : "middle";
    const fam = td.font.indexOf("Museo") === 0 ? "font-family=\"DejaVu Serif, serif\" font-weight=\"bold\"" : "font-family=\"DejaVu Sans, sans-serif\"";
    return lines.map((ln, i) => '<text x="0" y="' + i * lead + '" font-size="' + td.fontSize + '" ' + fam + ' text-anchor="' + anchor + '" fill="' + rgb(col) + '">' + esc(ln) + "</text>").join("");
  }
  function compSvg(comp, t, defs, depth) {
    let s = "";
    const cam = comp._layers.find(l => l.kind === "camera");
    for (let i = comp._layers.length - 1; i >= 0; i--) {
      const L = comp._layers[i];
      if (L.guideLayer || L.nullLayer || L.kind === "camera" || L.adjustmentLayer) continue;
      if (t < L.inPoint - 1e-6 || t >= L.outPoint - 1e-6) continue;
      if (!L.enabled) continue;
      const op = valueAt(tprop(L, "ADBE Opacity"), t);
      if (op <= 0.5) continue;
      let inner = "";
      if (L.kind === "shape") inner = shapeSvg(L, kid(L._root, "ADBE Root Vectors Group"), t);
      else if (L.kind === "text") inner = textSvg(L, t);
      else if (L.source instanceof CompItem) inner = compSvg(L.source, t - L._start, defs, depth + 1);
      else if (L.source && L.source.file) inner = '<image href="file://' + L.source.file + '" width="' + L.source.width + '" height="' + L.source.height + '"/>';
      else if (L.source) {
        const c = fxColor(L, t, "ADBE Fill", "ADBE Fill-0002");
        if (c) inner = '<rect width="' + L.source.width + '" height="' + L.source.height + '" fill="' + rgb(c) + '"/>';
        else continue;   // gradient solids: drawn through their matte below
      }
      if (L.matte) {   // the gradient precomp matted by STRANDS: draw the strands with a gradient stroke
        const M = L.matte;
        if (!defs.some(d => d.indexOf('id="strandgrad"') >= 0)) defs.push('<linearGradient id="strandgrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1080" y2="0"><stop offset="0" stop-color="#400685"/><stop offset="0.333" stop-color="#008FC4"/><stop offset="0.667" stop-color="#2DB34A"/><stop offset="1" stop-color="#FFB310"/></linearGradient>');
        inner = shapeSvg(M, kid(M._root, "ADBE Root Vectors Group"), t, "url(#strandgrad)");
        let g = '<g transform="' + xform(M, t) + '">' + inner + "</g>";
        for (let q = M._parent; q; q = q._parent) g = '<g transform="' + xform(q, t) + '">' + g + "</g>";
        s += g; continue;
      }
      let attrs = ' opacity="' + op / 100 + '"' + shadowAttr(L, t, defs);
      let g;
      if (L._three && cam) {
        const p = P(L, "ADBE Position", t), c = valueAt(tprop(cam, "ADBE Position"), t);
        const zoom = valueAt(kid(cam._root.children.find(n => n.matchName === "ADBE Camera Options Group"), "ADBE Camera Zoom"), t);
        const k = zoom / (p[2] - c[2]), sc = P(L, "ADBE Scale", t), a = P(L, "ADBE Anchor Point", t);
        const ry = valueAt(tprop(L, "ADBE Rotate Y"), t) * Math.PI / 180;
        const blur = Math.abs(p[2]) / 1500 * 18;
        if (blur > 1) { const id = "b" + (++uid); defs.push('<filter id="' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + blur.toFixed(1) + '"/></filter>'); attrs += ' filter="url(#' + id + ')"'; }
        g = '<g transform="translate(' + (comp.width / 2 + (p[0] - c[0]) * k) + "," + (comp.height / 2 + (p[1] - c[1]) * k) + ") scale(" + (sc[0] / 100 * k * Math.cos(ry)) + "," + sc[1] / 100 * k + ") translate(" + (-a[0]) + "," + (-a[1]) + ')"' + attrs + ">" + inner + "</g>";
      } else {
        g = '<g transform="' + xform(L, t) + '"' + attrs + ">" + inner + "</g>";
        for (let q = L._parent; q; q = q._parent) g = '<g transform="' + xform(q, t) + '">' + g + "</g>";
      }
      if (depth > 0) s += g; else s += g;
    }
    return s;
  }
  let html = '<!DOCTYPE html><html><body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:12px;padding:12px;font:14px sans-serif;color:#ddd">';
  for (const f of frames) {
    const defs = [];
    const body = compSvg(main, f / fps, defs, 0);
    html += '<div><div>f' + f + " (" + (f / fps).toFixed(2) + ' s)</div><svg width="270" height="337.5" viewBox="0 0 1080 1350" style="background:#fff"><defs>' + defs.join("") + "</defs>" + body + "</svg></div>";
  }
  fs.writeFileSync(out, html + "</body></html>");
  console.log("Schematic frames written to " + out);
}
