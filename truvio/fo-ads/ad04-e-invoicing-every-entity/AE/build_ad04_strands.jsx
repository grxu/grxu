// Ad 04 "Strands": e-invoicing for every entity (F&O Products campaign).
// Builds the whole ad in After Effects from live layers. The only file it imports is assets/Truvio_logo.png.
// Run it in After Effects: File > Scripts > Run Script File, then pick this file. Keep the assets folder next to it.
// 1080x1350 (4:5), 30 fps, 10 s.
//
// Where to change things:
// - Colours: the CONTROLS null (Color Controls), also in Essential Graphics.
// - Copy: the COPY_ text layers at the top of the main comp, also in Essential Graphics. Every visible
//   text layer, in the main comp and in the card precomps, reads its words from them.
// - Hairline width and shadow strength: the sliders on CONTROLS.
// Don't rename the main comp: the expressions find CONTROLS and COPY_ through it.
//
// ExtendScript is ES3: no let/const, no trailing commas, no JSON, no Array helpers.
(function () {
  var MAIN = "Ad04_Strands_4x5";
  var W = 1080, H = 1350, FPS = 30, DUR = 10;
  var FONT_HEAD = "MuseoSlab-700";
  var FONT_BODY = "BeVietnamPro-Medium";

  var COLORS = [
    ["Ground", "#E6E8FC"],
    ["Deep Violet", "#400685"],
    ["Blue", "#008FC4"],
    ["Green", "#2DB34A"],
    ["Yellow", "#FFB310"],
    ["Card", "#FFFFFF"]
  ];

  // Entity names are fictional and need copy-owner sign-off, as do the chip words.
  var COPY = [
    ["Source", "D365 F&O"],
    ["Headline", "Every entity, its own\re-invoicing workaround?"],
    ["End_1", "One e-invoicing setup"],
    ["End_2", "for every entity"],
    ["Chip_Sent", "Sent"],
    ["Chip_Received", "Received"],
    ["Chip_Compliant", "Compliant"],
    ["Code_1", "NL"], ["Entity_1", "Truvio NL B.V."], ["Format_1", "Peppol"],
    ["Code_2", "DE"], ["Entity_2", "Truvio DE GmbH"], ["Format_2", "XRechnung"],
    ["Code_3", "IT"], ["Entity_3", "Truvio IT S.r.l."], ["Format_3", "FatturaPA"],
    ["Code_4", "PL"], ["Entity_4", "Truvio PL Sp. z o.o."], ["Format_4", "KSeF"],
    ["Code_5", "FR"], ["Entity_5", "Truvio FR SAS"], ["Format_5", "Factur-X"]
  ];

  // World layout for acts 1 and 2. These layers hang off CAM_RIG, whose y moves the "camera" down the strands.
  var CX = 540;
  var FO_Y = 380;                         // D365 F&O card centre
  var FO_W = 440, FO_H = 140;
  var SPLIT_Y = 660;                      // where one line becomes five
  var TILE_X = [140, 340, 540, 740, 940];
  var TILE_Y = 1100, TILE_W = 172, TILE_H = 196;
  var HEAD_Y = 1360;                      // act 1 headline centre
  var CAM_A = 460, CAM_B = 1700;          // camera stops (world y at the top of the frame)
  var MERGE_Y = 1720;                     // where five become one again
  var EINV_Y = 2400, EINV_W = 840, EINV_H = 370;

  // Timeline, in frames at 30 fps.
  var F = {
    stem: [0, 8], strands: [7, 27],
    camA: [14, 46], tilePop: 22, tileStagger: 3,
    headIn: [34, 46], camB: [50, 80], headOut: [52, 60],
    lower: [54, 72], curve: [68, 84],
    einvPop: 82, row1: 86, row2: 96,
    whip: [120, 126], blur: [121, 123, 125],
    act12Out: 127,
    cardsIn: 121, end1In: [128, 142], end2In: [195, 209],
    cardsOut: 246, lockup: [246, 264], logoIn: [254, 270]
  };

  // ---------- helpers ----------
  function fr(n) { return n / FPS; }
  function hex(h) {
    return [parseInt(h.substr(1, 2), 16) / 255, parseInt(h.substr(3, 2), 16) / 255, parseInt(h.substr(5, 2), 16) / 255];
  }
  function copyDefault(id) {
    for (var i = 0; i < COPY.length; i++) if (COPY[i][0] == id) return COPY[i][1];
    throw new Error("No copy for " + id);
  }
  function ctl(name) { return 'comp("' + MAIN + '").layer("CONTROLS").effect("' + name + '")'; }
  function ctlColor(name) { return ctl(name) + '("Color")'; }
  function copyExpr(id) { return '"" + comp("' + MAIN + '").layer("COPY_' + id + '").text.sourceText'; }

  function T(L, mn) { return L.property("ADBE Transform Group").property(mn); }
  function fx(L) { return L.property("ADBE Effect Parade"); }

  function easeDims(p) {
    var t = p.propertyValueType;
    if (t == PropertyValueType.TwoD) return 2;
    if (t == PropertyValueType.ThreeD) return 3;
    return 1;
  }
  function isSpatial(p) {
    var t = p.propertyValueType;
    return t == PropertyValueType.TwoD_SPATIAL || t == PropertyValueType.ThreeD_SPATIAL;
  }
  // list: [[frame, value, easeInInfluence, easeOutInfluence], ...]
  // A small out-influence leaves a key fast; a large in-influence lands on a key softly.
  function keys(p, list) {
    var i, d, k, ein, eout, z;
    for (i = 0; i < list.length; i++) p.setValueAtTime(fr(list[i][0]), list[i][1]);
    for (i = 0; i < list.length; i++) {
      k = p.nearestKeyIndex(fr(list[i][0]));
      ein = []; eout = [];
      for (d = 0; d < easeDims(p); d++) {
        ein.push(new KeyframeEase(0, list[i][2]));
        eout.push(new KeyframeEase(0, list[i][3]));
      }
      p.setTemporalEaseAtKey(k, ein, eout);
      if (isSpatial(p)) {
        z = p.propertyValueType == PropertyValueType.ThreeD_SPATIAL ? [0, 0, 0] : [0, 0];
        p.setSpatialAutoBezierAtKey(k, false);
        p.setSpatialContinuousAtKey(k, false);
        p.setSpatialTangentsAtKey(k, z, z);
      }
    }
  }
  // Scale 0 to 110 to 100 over 8 frames. Key it after the layer's children are parented.
  function pop(L, frame, base) {
    var b = base || 100, s = T(L, "ADBE Scale");
    function v(x) { return L.threeDLayer ? [x, x, x] : [x, x]; }
    keys(s, [[frame, v(0), 33, 20], [frame + 5, v(b * 1.1), 50, 50], [frame + 8, v(b), 75, 33]]);
  }

  function fillWith(L, colorName) {
    var e = fx(L).addProperty("ADBE Fill");
    e.property("ADBE Fill-0002").expression = ctlColor(colorName);
  }
  function shadow(L, dist, soft) {
    var e = fx(L).addProperty("ADBE Drop Shadow");
    e.property("ADBE Drop Shadow-0001").expression = ctlColor("Deep Violet");
    // Drop Shadow opacity runs 0 to 255 inside AE, so the percent slider is scaled.
    e.property("ADBE Drop Shadow-0002").expression = ctl("Shadow Opacity") + '("Slider") * 2.55';
    e.property("ADBE Drop Shadow-0003").setValue(180);
    e.property("ADBE Drop Shadow-0004").setValue(dist);
    e.property("ADBE Drop Shadow-0005").setValue(soft);
  }

  // Shape layer contents. Always fetch groups fresh by name: adding a property invalidates older references.
  function root(L) { return L.property("ADBE Root Vectors Group"); }
  function vec(L, g) { return root(L).property(g).property("ADBE Vectors Group"); }
  function gxf(L, g) { return root(L).property(g).property("ADBE Vector Transform Group"); }
  function newGroup(L, g) { root(L).addProperty("ADBE Vector Group").name = g; }
  function rect(L, g, size, pos, round) {
    var r = vec(L, g).addProperty("ADBE Vector Shape - Rect");
    r.property("ADBE Vector Rect Size").setValue(size);
    r.property("ADBE Vector Rect Position").setValue(pos);
    r.property("ADBE Vector Rect Roundness").setValue(round);
  }
  function ellipse(L, g, size) {
    var e = vec(L, g).addProperty("ADBE Vector Shape - Ellipse");
    e.property("ADBE Vector Ellipse Size").setValue(size);
  }
  function path(L, g, verts, inT, outT) {
    var s = new Shape(), zero = [], i;
    for (i = 0; i < verts.length; i++) zero.push([0, 0]);
    s.vertices = verts;
    s.inTangents = inT || zero;
    s.outTangents = outT || zero;
    s.closed = false;
    vec(L, g).addProperty("ADBE Vector Shape - Group").property("ADBE Vector Shape").setValue(s);
  }
  function fill(L, g, colorName) {
    vec(L, g).addProperty("ADBE Vector Graphic - Fill").property("ADBE Vector Fill Color").expression = ctlColor(colorName);
  }
  function stroke(L, g, colorName, width) {
    var s = vec(L, g).addProperty("ADBE Vector Graphic - Stroke");
    s.property("ADBE Vector Stroke Color").expression = ctlColor(colorName);
    if (typeof width == "string") s.property("ADBE Vector Stroke Width").expression = width;
    else s.property("ADBE Vector Stroke Width").setValue(width);
    s.property("ADBE Vector Stroke Line Cap").setValue(2);   // round
    s.property("ADBE Vector Stroke Line Join").setValue(2);  // round
  }
  function trimOn(L, g, f0, f1) {
    vec(L, g).addProperty("ADBE Vector Filter - Trim");
    keys(vec(L, g).property("ADBE Vector Filter - Trim").property("ADBE Vector Trim End"),
      [[f0, 0, 33, 10], [f1, 100, 80, 33]]);
  }

  // Icons: a filled disc with a white glyph. kind: "out" (sent), "in" (received), "ok" (compliant).
  function icon(L, prefix, kind, center) {
    var col = kind == "out" ? "Deep Violet" : (kind == "in" ? "Blue" : "Green");
    newGroup(L, prefix + "_Disc");
    ellipse(L, prefix + "_Disc", [64, 64]);
    fill(L, prefix + "_Disc", col);
    gxf(L, prefix + "_Disc").property("ADBE Vector Position").setValue(center);
    newGroup(L, prefix + "_Glyph");
    if (kind == "ok") {
      path(L, prefix + "_Glyph", [[-11, 1], [-3, 9], [12, -7]]);
    } else {
      path(L, prefix + "_Glyph", [[-10, 10], [10, -10]]);
      path(L, prefix + "_Glyph", [[-4, -10], [10, -10], [10, 4]]);
    }
    stroke(L, prefix + "_Glyph", "Card", 5);
    gxf(L, prefix + "_Glyph").property("ADBE Vector Position").setValue(center);
    if (kind == "in") gxf(L, prefix + "_Glyph").property("ADBE Vector Rotation").setValue(180);
  }

  // Text. Every visible text layer reads its words from a COPY_ layer.
  // Anchors are expressions, so a copy swap stays centred (or left-aligned) without moving anything.
  var missingFonts = {};
  function text(comp, name, id, font, size, colorName, opts) {
    var L = comp.layers.addText(copyDefault(id));
    L.name = name;
    var st = L.property("ADBE Text Properties").property("ADBE Text Document");
    var td = st.value;
    td.resetCharStyle();
    td.resetParagraphStyle();
    td.font = font;
    td.fontSize = size;
    td.applyFill = true;
    td.fillColor = [1, 1, 1];
    td.applyStroke = false;
    td.tracking = 0;
    td.justification = opts.align == "left" ? ParagraphJustification.LEFT_JUSTIFY : ParagraphJustification.CENTER_JUSTIFY;
    if (opts.leading) {
      try { td.autoLeading = false; td.leading = opts.leading; } catch (e) {}
    }
    st.setValue(td);
    var back = st.value;
    if (back.font != font) missingFonts[font] = true;
    try { if (back.fontObject && back.fontObject.isSubstitute) missingFonts[font] = true; } catch (e2) {}
    st.expression = copyExpr(id);
    // "mid" puts the position on the middle of the lowercase/cap band, so rows of text line up on one axis.
    var mid = -size * 0.35;
    var a = "var r = sourceRectAtTime(time, false); ";
    if (opts.align == "left") a += "[r.left, " + mid + "]";
    else if (opts.multiline) a += "[r.left + r.width / 2, r.top + r.height / 2]";
    else a += "[r.left + r.width / 2, " + mid + "]";
    T(L, "ADBE Anchor Point").expression = a;
    fillWith(L, colorName);
    return L;
  }

  // A pill that sizes itself to its text. align "center": its centre sits on pos.
  // align "right": its right edge sits on pos[0], so it grows leftwards for longer words.
  function chip(comp, prefix, id, fillName, textName, size, h, padX, tickW, pos, align) {
    var txt = text(comp, prefix + "_Text", id, FONT_BODY, size, textName, { align: "center" });
    var shp = comp.layers.addShape();
    shp.name = prefix + "_Chip";
    var wExpr = 'var t = thisComp.layer("' + prefix + '_Text").sourceRectAtTime(time, false); ' +
      'var w = t.width + ' + (padX * 2 + tickW) + '; ';
    newGroup(shp, "Pill");
    rect(shp, "Pill", [100, h], [0, 0], h / 2);
    vec(shp, "Pill").property("ADBE Vector Shape - Rect").property("ADBE Vector Rect Size").expression =
      wExpr + "[w, " + h + "]";
    fill(shp, "Pill", fillName);
    if (tickW > 0) {
      newGroup(shp, "Tick");
      path(shp, "Tick", [[-7, 0], [-2, 5], [8, -6]]);
      stroke(shp, "Tick", textName, 3.5);
      gxf(shp, "Tick").property("ADBE Vector Position").expression =
        wExpr + "[-w / 2 + " + (padX + tickW / 2 - 4) + ", 0]";
    }
    if (align == "right") T(shp, "ADBE Position").expression = wExpr + "[" + pos[0] + " - w / 2, " + pos[1] + "]";
    else T(shp, "ADBE Position").setValue(pos);
    txt.moveBefore(shp);
    txt.parent = shp;
    T(txt, "ADBE Position").setValue([tickW / 2, 0]);
    return { shape: shp, text: txt };
  }

  function fontInstalled(ps) {
    try {
      if (app.fonts && app.fonts.getFontsByPostScriptName) return app.fonts.getFontsByPostScriptName(ps).length > 0;
    } catch (e) {}
    return true;
  }

  // ---------- build ----------
  for (var ci = 1; ci <= app.project.numItems; ci++) {
    if (app.project.item(ci) instanceof CompItem && app.project.item(ci).name == MAIN) {
      alert("This project already has a comp called " + MAIN + ".\nDelete or rename it, then run the script again.");
      return;
    }
  }

  var root0 = new File($.fileName).parent;
  app.beginUndoGroup("Build Ad 04 Strands");
  try {
    var folder = app.project.items.addFolder("Ad04 Strands");
    var main = app.project.items.addComp(MAIN, W, H, 1, DUR, FPS);
    main.parentFolder = folder;
    main.bgColor = hex("#E6E8FC");

    var addComp = function (name, w, h) {
      var c = app.project.items.addComp(name, w, h, 1, DUR, FPS);
      c.parentFolder = folder;
      c.bgColor = hex("#E6E8FC");
      return c;
    };

    // CONTROLS and COPY_ come first so every expression below can find them. They move to the top at the end.
    var C = main.layers.addNull(DUR);
    C.name = "CONTROLS";
    var i, e;
    for (i = 0; i < COLORS.length; i++) {
      e = fx(C).addProperty("ADBE Color Control");
      e.name = COLORS[i][0];
      e.property("ADBE Color Control-0001").setValue(hex(COLORS[i][1]));
    }
    e = fx(C).addProperty("ADBE Slider Control");
    e.name = "Strand Width";
    e.property("ADBE Slider Control-0001").setValue(4);
    e = fx(C).addProperty("ADBE Slider Control");
    e.name = "Shadow Opacity";
    e.property("ADBE Slider Control-0001").setValue(18);

    var copyLayers = [];
    for (i = 0; i < COPY.length; i++) {
      var cl = main.layers.addText(COPY[i][1]);
      cl.name = "COPY_" + COPY[i][0];
      cl.guideLayer = true;
      cl.shy = true;
      T(cl, "ADBE Opacity").setValue(0);
      copyLayers.push(cl);
    }

    var rig = main.layers.addNull(DUR);
    rig.name = "CAM_RIG";
    T(rig, "ADBE Anchor Point").setValue([0, 0]);
    // rig y = minus the camera's world y
    keys(T(rig, "ADBE Position"), [
      [0, [0, 0], 33, 33],
      [F.camA[0], [0, 0], 33, 40],
      [F.camA[1], [0, -CAM_A], 80, 33],
      [F.camB[0], [0, -CAM_A], 33, 50],
      [F.camB[1], [0, -CAM_B], 80, 33],
      [F.whip[0], [0, -CAM_B], 33, 70],
      [F.whip[1], [0, -CAM_B - 1500], 5, 33]
    ]);

    var act12 = [];   // layers that end at the whip
    var onRig = function (L, pos) {
      L.parent = rig;
      T(L, "ADBE Position").setValue(pos);
      act12.push(L);
      return L;
    };

    // Background
    var bg = main.layers.addSolid([1, 1, 1], "BG", W, H, 1, DUR);
    fillWith(bg, "Ground");

    // Strand gradient: three 2-colour ramps side by side, violet > blue > green > yellow, left to right.
    var gc = addComp("Ad04_StrandGradient", W, H);
    var stops = [["Deep Violet", "Blue"], ["Blue", "Green"], ["Green", "Yellow"]];
    for (i = 0; i < 3; i++) {
      var sol = gc.layers.addSolid([1, 1, 1], "Ramp_" + (i + 1), 362, H, 1, DUR);
      T(sol, "ADBE Position").setValue([360 * i + 180, H / 2]);
      var rp = fx(sol).addProperty("ADBE Ramp");
      rp.property("ADBE Ramp-0001").setValue([0, H / 2]);
      rp.property("ADBE Ramp-0002").expression = ctlColor(stops[i][0]);
      rp.property("ADBE Ramp-0003").setValue([362, H / 2]);
      rp.property("ADBE Ramp-0004").expression = ctlColor(stops[i][1]);
      rp.property("ADBE Ramp-0005").setValue(1);
    }
    var grad = main.layers.add(gc);
    grad.name = "STRAND_GRADIENT";
    act12.push(grad);

    // All the lines live in one shape layer, used as the alpha matte for the gradient.
    var S = main.layers.addShape();
    S.name = "STRANDS";
    onRig(S, [0, 0]);
    var SW = ctl("Strand Width") + '("Slider")';
    var line = function (g, verts, inT, outT, f0, f1) {
      newGroup(S, g);
      path(S, g, verts, inT, outT);
      stroke(S, g, "Card", SW);
      trimOn(S, g, f0, f1);
    };
    line("Stem", [[CX, FO_Y + FO_H / 2], [CX, SPLIT_Y]], null, null, F.stem[0], F.stem[1]);
    var tileTop = TILE_Y - TILE_H / 2, tileBottom = TILE_Y + TILE_H / 2;
    for (i = 0; i < 5; i++) {
      var dx = TILE_X[i] - CX;
      line("Split_" + (i + 1), [[CX, SPLIT_Y], [TILE_X[i], tileTop]],
        [[0, 0], [0, -200]], [[dx * 0.55, 120], [0, 0]], F.strands[0], F.strands[1]);
    }
    for (i = 0; i < 5; i++) {
      var dx2 = TILE_X[i] - CX;
      line("Merge_" + (i + 1), [[TILE_X[i], tileBottom], [CX, MERGE_Y]],
        [[0, 0], [dx2 * 0.55, -140]], [[0, 200], [0, 0]], F.lower[0], F.lower[1]);
    }
    line("Curve", [[CX, MERGE_Y], [CX, EINV_Y - EINV_H / 2]],
      [[0, 0], [-420, -170]], [[-420, 170], [0, 0]], F.curve[0], F.curve[1]);

    if (grad.setTrackMatte) {
      grad.setTrackMatte(S, TrackMatteType.ALPHA);
    } else {
      S.moveBefore(grad);
      grad.trackMatteType = TrackMatteType.ALPHA;
    }
    S.enabled = false;

    // D365 F&O card: a Dynamics-style tile (no Microsoft logo) and the label.
    var fo = main.layers.addShape();
    fo.name = "FO_Card";
    newGroup(fo, "Card");
    rect(fo, "Card", [FO_W, FO_H], [0, 0], 30);
    fill(fo, "Card", "Card");
    var iconX = -FO_W / 2 + 24 + 42;
    newGroup(fo, "AppTile");
    rect(fo, "AppTile", [84, 84], [iconX, 0], 20);
    fill(fo, "AppTile", "Blue");
    newGroup(fo, "AppBars");
    var bars = [20, 34, 48];
    for (i = 0; i < 3; i++) rect(fo, "AppBars", [10, bars[i]], [iconX - 18 + i * 18, 24 - bars[i] / 2], 3);
    fill(fo, "AppBars", "Card");
    shadow(fo, 12, 44);
    onRig(fo, [CX, FO_Y]);
    var foTxt = text(main, "FO_Label", "Source", FONT_HEAD, 48, "Deep Violet", { align: "left" });
    foTxt.parent = fo;
    T(foTxt, "ADBE Position").setValue([-FO_W / 2 + 24 + 84 + 24, 0]);
    act12.push(foTxt);

    // Five entity tiles: country code and a format chip.
    for (i = 0; i < 5; i++) {
      var n = i + 1;
      var tile = main.layers.addShape();
      tile.name = "Tile" + n;
      newGroup(tile, "Card");
      rect(tile, "Card", [TILE_W, TILE_H], [0, 0], 28);
      fill(tile, "Card", "Card");
      shadow(tile, 10, 36);
      onRig(tile, [TILE_X[i], TILE_Y]);
      var code = text(main, "Tile" + n + "_Code", "Code_" + n, FONT_HEAD, 54, "Deep Violet", { align: "center" });
      code.parent = tile;
      T(code, "ADBE Position").setValue([0, -34]);
      var tc = chip(main, "Tile" + n + "_Format", "Format_" + n, "Ground", "Deep Violet", 21, 40, 14, 0, [0, 0], "center");
      tc.shape.parent = tile;
      T(tc.shape, "ADBE Position").setValue([0, 52]);
      act12.push(code, tc.shape, tc.text);
      pop(tile, F.tilePop + i * F.tileStagger);
    }

    // Act 1 headline
    var head = text(main, "Headline", "Headline", FONT_HEAD, 66, "Deep Violet", { align: "center", multiline: true, leading: 80 });
    head.parent = rig;
    act12.push(head);
    keys(T(head, "ADBE Position"), [[F.headIn[0], [CX, HEAD_Y + 30], 33, 15], [F.headIn[1], [CX, HEAD_Y], 80, 33]]);
    keys(T(head, "ADBE Opacity"), [[F.headIn[0], 0, 33, 33], [F.headIn[0] + 8, 100, 50, 33],
      [F.headOut[0], 100, 33, 50], [F.headOut[1], 0, 50, 33]]);

    // Invoice item precomp: icon, entity name, format, status chip.
    // The chip pops 6 frames after the layer's in point, so set the layer's startTime to time it.
    var itemComp = function (name, n, kind, chipId, w, h, bgOn) {
      var cw = w + 120, chh = h + 120, cx = cw / 2, cy = chh / 2, left = cx - w / 2;
      var c = addComp(name, cw, chh);
      var body = c.layers.addShape();
      body.name = "Body";
      if (bgOn) {
        newGroup(body, "Card");
        rect(body, "Card", [w, h], [0, 0], 28);
        fill(body, "Card", "Card");
      }
      icon(body, "Icon", kind, [-w / 2 + 24 + 32, 0]);
      if (bgOn) shadow(body, 10, 40);
      var nm = text(c, "Name", "Entity_" + n, FONT_BODY, 28, "Deep Violet", { align: "left" });
      T(nm, "ADBE Position").setValue([left + 112, cy - 22]);
      var fm = text(c, "Format", "Format_" + n, FONT_BODY, 22, "Deep Violet", { align: "left" });
      T(fm, "ADBE Position").setValue([left + 112, cy + 24]);
      T(fm, "ADBE Opacity").setValue(65);
      var chipCol = chipId == "Received" ? "Blue" : "Green";
      var st = chip(c, "Status", "Chip_" + chipId, chipCol, "Card", 20, 38, 16, chipId == "Compliant" ? 22 : 0,
        [left + w - 24, cy + 24], "right");
      pop(st.shape, 6);
      st.shape.motionBlur = true;
      return c;
    };

    // Act 2: the curve lands in one e-invoice card. A sent invoice goes out, a received one comes back.
    var einv = main.layers.addShape();
    einv.name = "EInvoice_Card";
    newGroup(einv, "Card");
    rect(einv, "Card", [EINV_W, EINV_H], [0, 0], 32);
    fill(einv, "Card", "Card");
    newGroup(einv, "Divider");
    rect(einv, "Divider", [EINV_W - 80, 2], [0, 0], 1);
    fill(einv, "Divider", "Ground");
    shadow(einv, 14, 48);
    onRig(einv, [CX, EINV_Y]);
    var rowSent = main.layers.add(itemComp("Ad04_Row_Sent", 1, "out", "Sent", 760, 130, false));
    rowSent.name = "Row_Sent";
    rowSent.parent = einv;
    rowSent.startTime = fr(F.row1);
    var rowRec = main.layers.add(itemComp("Ad04_Row_Received", 2, "in", "Received", 760, 130, false));
    rowRec.name = "Row_Received";
    rowRec.parent = einv;
    rowRec.startTime = fr(F.row2);
    act12.push(rowSent, rowRec);
    keys(T(rowSent, "ADBE Position"), [[F.row1, [0, -68], 33, 15], [F.row1 + 8, [0, -92], 80, 33]]);
    keys(T(rowSent, "ADBE Opacity"), [[F.row1, 0, 33, 33], [F.row1 + 6, 100, 60, 33]]);
    keys(T(rowRec, "ADBE Position"), [[F.row2, [140, 92], 33, 15], [F.row2 + 12, [0, 92], 85, 33]]);
    keys(T(rowRec, "ADBE Opacity"), [[F.row2, 0, 33, 33], [F.row2 + 6, 100, 60, 33]]);
    rowSent.motionBlur = true;
    rowRec.motionBlur = true;
    pop(einv, F.einvPop, 112);   // 112 percent: this is the beat the copy is about, so it reads bigger

    // Act 3: invoice cards float in shallow 3D around the end line. Closest cards fall out of focus.
    var CARDS = [
      [1, "out", "Sent", [300, 250, -300], 75, 10],
      [2, "in", "Received", [820, 400, 300], 90, -8],
      [3, "ok", "Compliant", [200, 960, 200], 85, 8],
      [4, "out", "Sent", [760, 1090, -250], 75, -10],
      [5, "in", "Received", [330, 1250, 450], 90, 6]
    ];
    for (i = 0; i < CARDS.length; i++) {
      var d = CARDS[i], p = d[3];
      var cc = itemComp("Ad04_Card_" + d[0] + "_" + d[2], d[0], d[1], d[2], 600, 150, true);
      var cl3 = main.layers.add(cc);
      cl3.name = "Float_" + d[0] + "_" + d[2];
      cl3.threeDLayer = true;
      var t0 = F.cardsIn + i * 2, t1 = F.cardsOut + i * 2;
      cl3.startTime = fr(t0);
      T(cl3, "ADBE Scale").setValue([d[4], d[4], d[4]]);
      T(cl3, "ADBE Rotate Y").setValue(d[5]);
      T(cl3, "ADBE Rotate Y").expression = "value + Math.sin(time * 0.5 + " + (i * 1.7) + ") * 4";
      keys(T(cl3, "ADBE Position"), [
        [t0, [p[0], p[1] + 700, p[2]], 33, 20],
        [t0 + 18, [p[0], p[1], p[2]], 85, 33],
        [t1, [p[0], p[1], p[2]], 33, 40],
        [t1 + 14, [p[0], p[1], p[2] + 300], 70, 33]
      ]);
      T(cl3, "ADBE Position").expression =
        "value + [Math.sin(time * 0.6 + " + (i * 1.3) + ") * 14, Math.cos(time * 0.45 + " + (i * 2.1) + ") * 10, 0]";
      keys(T(cl3, "ADBE Opacity"), [[t0, 0, 33, 33], [t0 + 4, 100, 50, 33], [t1, 100, 33, 50], [t1 + 12, 0, 50, 33]]);
      cl3.motionBlur = true;
    }

    var cam = main.layers.addCamera("CAM_3D", [W / 2, H / 2]);
    cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
    var co = cam.property("ADBE Camera Options Group");
    co.property("ADBE Camera Zoom").setValue(1500);
    co.property("ADBE Camera Depth of Field").setValue(1);
    co.property("ADBE Camera Focus Distance").expression = "-transform.position[2]";
    co.property("ADBE Camera Aperture").setValue(60);
    co.property("ADBE Camera Blur Level").setValue(100);
    // Gentle dolly in and drift: z = 0 sits at 100 percent and in focus at the start of act 3.
    keys(T(cam, "ADBE Position"), [[F.cardsIn, [540, 675, -1500], 33, 33], [DUR * FPS - 1, [528, 662, -1380], 33, 33]]);

    // End line, in two halves, then the lockup.
    var end1 = text(main, "End_1", "End_1", FONT_HEAD, 70, "Deep Violet", { align: "center" });
    keys(T(end1, "ADBE Position"), [
      [F.end1In[0], [CX, 650], 33, 15], [F.end1In[1], [CX, 620], 80, 33],
      [F.lockup[0], [CX, 620], 33, 50], [F.lockup[1], [CX, 520], 80, 33]
    ]);
    keys(T(end1, "ADBE Opacity"), [[F.end1In[0], 0, 33, 33], [F.end1In[0] + 8, 100, 50, 33]]);
    var end2 = text(main, "End_2", "End_2", FONT_HEAD, 70, "Deep Violet", { align: "center" });
    keys(T(end2, "ADBE Position"), [
      [F.end2In[0], [CX, 760], 33, 15], [F.end2In[1], [CX, 720], 80, 33],
      [F.lockup[0], [CX, 720], 33, 50], [F.lockup[1], [CX, 620], 80, 33]
    ]);
    keys(T(end2, "ADBE Opacity"), [[F.end2In[0], 0, 33, 33], [F.end2In[0] + 10, 100, 50, 33]]);
    end1.motionBlur = true;
    end2.motionBlur = true;

    var logoNote = "";
    var logoFile = new File(root0.fsName + "/assets/Truvio_logo.png");
    if (!logoFile.exists) logoFile = File.openDialog("Pick the Truvio logo (PNG or AI)");
    if (logoFile) {
      var logoItem = app.project.importFile(new ImportOptions(logoFile));
      logoItem.parentFolder = folder;
      var logo = main.layers.add(logoItem);
      logo.name = "Truvio_Logo";
      var ls = 440 / logoItem.width * 100;
      keys(T(logo, "ADBE Scale"), [[F.logoIn[0], [ls * 0.92, ls * 0.92], 33, 15], [F.logoIn[1], [ls, ls], 80, 33]]);
      keys(T(logo, "ADBE Position"), [[F.logoIn[0], [CX, 830], 33, 15], [F.logoIn[1], [CX, 800], 80, 33]]);
      keys(T(logo, "ADBE Opacity"), [[F.logoIn[0], 0, 33, 33], [F.logoIn[0] + 8, 100, 50, 33]]);
    } else {
      logoNote = "\nNo logo was picked, so the end card has no logo. Add it at y 800, 440 px wide.";
    }

    // Whip: a 4-frame vertical directional blur over everything.
    var adj = main.layers.addSolid([1, 1, 1], "WHIP_BLUR", W, H, 1, DUR);
    adj.adjustmentLayer = true;
    var db = fx(adj).addProperty("ADBE Motion Blur");
    db.property("ADBE Motion Blur-0001").setValue(0);
    keys(db.property("ADBE Motion Blur-0002"),
      [[F.blur[0], 0, 33, 33], [F.blur[1], 160, 33, 33], [F.blur[2], 0, 33, 33]]);
    adj.inPoint = fr(F.blur[0] - 2);
    adj.outPoint = fr(F.blur[2] + 2);

    // Acts 1 and 2 are off screen after the whip.
    for (i = 0; i < act12.length; i++) {
      act12[i].outPoint = fr(F.act12Out);
      if (act12[i] != S && act12[i] != grad) act12[i].motionBlur = true;
    }
    S.outPoint = fr(F.act12Out);
    main.motionBlur = true;

    // Housekeeping layers on top: CONTROLS, then COPY_, then CAM_RIG.
    rig.moveToBeginning();
    for (i = copyLayers.length - 1; i >= 0; i--) copyLayers[i].moveToBeginning();
    C.moveToBeginning();

    // Essential Graphics: copy first, then colours and sliders.
    var egpFail = 0;
    try { main.motionGraphicsTemplateName = "Ad04 Strands"; } catch (e3) {}
    var toEGP = function (prop, label) {
      try {
        if (prop.addToMotionGraphicsTemplateAs) { if (!prop.addToMotionGraphicsTemplateAs(main, label)) egpFail++; }
        else if (prop.addToMotionGraphicsTemplate) { if (!prop.addToMotionGraphicsTemplate(main)) egpFail++; }
        else egpFail++;
      } catch (e4) { egpFail++; }
    };
    for (i = 0; i < COPY.length; i++) {
      toEGP(main.layer("COPY_" + COPY[i][0]).property("ADBE Text Properties").property("ADBE Text Document"),
        COPY[i][0].replace("_", " "));
    }
    for (i = 0; i < COLORS.length; i++) {
      toEGP(fx(C).property(COLORS[i][0]).property("ADBE Color Control-0001"), COLORS[i][0]);
    }
    toEGP(fx(C).property("Strand Width").property("ADBE Slider Control-0001"), "Strand Width");
    toEGP(fx(C).property("Shadow Opacity").property("ADBE Slider Control-0001"), "Shadow Opacity");

    main.openInViewer();

    var msg = "Ad 04 Strands is built: " + MAIN + ", 1080x1350, 30 fps, 10 s.";
    var miss = [];
    if (!fontInstalled(FONT_HEAD)) missingFonts[FONT_HEAD] = true;
    if (!fontInstalled(FONT_BODY)) missingFonts[FONT_BODY] = true;
    for (var mf in missingFonts) if (missingFonts.hasOwnProperty(mf)) miss.push(mf);
    if (miss.length) msg += "\n\nMissing fonts: " + miss.join(", ") +
      ".\nActivate them (Adobe Fonts or installed), then reopen the project. The text layers keep these font names.";
    if (egpFail) msg += "\n\n" + egpFail + " controls could not go into Essential Graphics (needs AE 2018 or later). " +
      "Use the CONTROLS null and the COPY_ layers directly.";
    msg += logoNote;
    alert(msg);
  } catch (err) {
    alert("The Ad 04 build stopped: " + err.toString() + (err.line ? " (line " + err.line + ")" : ""));
  } finally {
    app.endUndoGroup();
  }
})();
