// node gerar.js -> cenas/*.png (quadros reais dos shorts, sem os textos em português) e anuncio-1..3.png
// Galeria do Fiverr: 1280x769, exportado em 2x.
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const V = path.join(__dirname, '..', 'videos');
const CENAS = [
  ['corrida', 'short-10-ladrao-da-energia', 37.9],
  ['familia', 'short-15-a-mae-do-joseph', 43],
  ['escola', 'short-20-ladrao-da-coragem', 9.7],
  ['ladrao', 'short-18-ladrao-do-depois', 9.3],
  ['resposta', 'short-20-ladrao-da-coragem', 45.1],
];
(async () => {
  const b = await chromium.launch();
  for (const [nome, dir, t] of CENAS) {
    const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    await p.goto('file://' + path.join(V, dir, 'cena.html'));
    const tl = JSON.parse(fs.readFileSync(path.join(V, dir, 'timeline.json'), 'utf8'));
    await p.evaluate(([tl, t]) => {
      window.TL = tl;
      for (const f of ['capShort', 'topTag', 'txt', 'pill', 'bubble']) window[f] = () => '';
      window.render(t);
    }, [tl, t]);
    await p.evaluate(() => document.querySelectorAll('#frame path[d^="M 6 -34 L -18 4"]').forEach(e => e.remove())); // raios
    await p.evaluate(() => document.querySelectorAll('#frame text').forEach(e => { if (e.textContent.trim() === 'AGORA') e.textContent = 'NOW'; }));
    await p.screenshot({ path: path.join(__dirname, 'cenas', nome + '.png') });
    await p.close();
  }
  const p = await b.newPage({ viewport: { width: 1280, height: 769 }, deviceScaleFactor: 2 });
  p.on('pageerror', e => console.log(e.message));
  await p.goto('file://' + path.join(__dirname, 'anuncio.html'));
  await p.evaluate(() => document.fonts.load('700 50px Kalam'));
  for (const n of [1, 2, 3]) {
    await p.evaluate(n => window.show(n), n);
    await p.waitForFunction(() => [...document.images].every(i => i.complete && i.naturalWidth));
    await p.screenshot({ path: path.join(__dirname, `anuncio-${n}.png`) });
  }
  await b.close();
})();
