// usage: node render.js  -> ../proof/*.png (8 px per mm) and ../print/<name>.pdf per sheet
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const PRINT = path.resolve(__dirname, '../print'), PROOF = path.resolve(__dirname, '../proof');
fs.mkdirSync(PROOF, { recursive: true });
(async () => {
  const b = await chromium.launch();
  for (const f of fs.readdirSync(PRINT).filter(f => f.endsWith('.svg')).sort()) {
    const svg = fs.readFileSync(path.join(PRINT, f), 'utf8');
    const [, w, h] = svg.match(/width="([\d.]+)mm" height="([\d.]+)mm"/);
    const pxmm = 8, W = Math.round(w * pxmm), H = Math.round(h * pxmm);
    const p = await b.newPage({ viewport: { width: W, height: H } });
    await p.goto('file://' + path.join(PRINT, f));
    await p.evaluate(async () => { await document.fonts.ready; });
    await p.waitForTimeout(300);
    const name = f.replace('.svg', '');
    // proof png: scale the svg to the viewport
    await p.evaluate(([W, H]) => { const s = document.documentElement; s.setAttribute('width', W); s.setAttribute('height', H); }, [W, H]);
    await p.screenshot({ path: path.join(PROOF, name + '.png') });
    // pdf at true size: wrap inline in html so fonts load
    const hp = await b.newPage();
    const body = svg.replace(/^<\?xml[^>]*>/, '')
      .replace(/<g id="(Trim_guide|Glue_guide|Production_notes)"[\s\S]*?<\/g>/g, '').replace(/url\(\.\.\/source\//g, 'url(file://' + __dirname + '/');
    await hp.setContent(`<html><head><style>@page{size:${w}mm ${h}mm;margin:0}html,body{margin:0}svg{display:block;width:${w}mm;height:${h}mm}</style></head><body>${body}</body></html>`);
    await hp.evaluate(async () => { await document.fonts.ready; });
    await hp.waitForTimeout(300);
    await hp.pdf({ path: path.join(PRINT, name + '.pdf'), width: w + 'mm', height: h + 'mm', printBackground: true, pageRanges: '1' });
    await p.close(); await hp.close();
    console.log(name, w + 'x' + h + 'mm');
  }
  await b.close();
})();
