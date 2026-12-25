// AMOSTRA DO FIVERR (inglês): THE LATER THIEF
const ORG = "#ff9f1c";
const room = (t, day, warm, q, extra = "", s = 1.45, bg = "") => cam(960, 540, s, roomBg(day, warm) + `<ellipse cx="960" cy="420" rx="520" ry="430" fill="${day < 0.2 ? "#5a6fd0" : "url(#gWarm)"}" opacity="${day < 0.2 ? 0.16 : 0.25 + 0.45 * day}"/>` + bg + josephFront(t, Object.assign({ desk: true, hR: [1040, 630], hL: [880, 630] }, q)) + extra, 1080);
function pill(t, a, s, col, y, size = 60, x = 540) { const p = pop(t, a); if (p <= 0) return ""; const w = s.length * size * 0.62 + 130; return `<g transform="translate(${x} ${y}) scale(${p})"><rect x="${-w / 2}" y="${-size * 0.85}" width="${w}" height="${size * 1.7}" rx="${size * 0.85}" fill="#07080b" opacity="0.92" stroke="${col}" stroke-width="6"/>${txt(s, 0, 0, size, col)}</g>`; }
function bubble(x, y, s, str) {
  if (s <= 0) return "";
  const w = str.length * 40 + 90;
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M ${w / 2 - 150} 60 L ${w / 2 - 60} 150 L ${w / 2 - 70} 60 Z" fill="#fff" stroke="#000" stroke-width="8" stroke-linejoin="round"/><rect x="${-w / 2}" y="-75" width="${w}" height="150" rx="44" fill="#fff" stroke="#000" stroke-width="8"/><rect x="${w / 2 - 142}" y="50" width="66" height="18" fill="#fff"/><text class="hand" x="0" y="26" font-size="76" text-anchor="middle" fill="${INK}">${str}</text></g>`;
}
function render(t) {
  const end = window.TL.duration;
  const FIVE = S(3) + 2.35, NOW = S(3) + 3.83, THIEF_T = S(4) + 2.24; // pausas medidas na narração
  let o = plainBg();
  if (t < S(3) - 0.2) {
    const two = t >= S(2) - 0.15, z = 1.4 + 0.1 * seg(t, 0, S(3));
    const f = two ? { look: [10, -2], smile: -3, browSad: 0.7, lid: 0.35 + 0.1 * Math.sin(t * 2) } : { look: [lerp(0, 11, seg(t, 1.3, 1.8)), 4], smile: 0, lid: blink(t, 0.15), browUp: 7 * seg(t, 1.4, 1.8) };
    o += room(t, 0.1, 0, { face: f, book: null }, "", z);
    o += thief(lerp(1240, 850, seg(t, 0.8, 1.7)), 800, 1.35, -1, seg(t, 0.8, 1.4), t, { mask: ORG, grin: 1, reach: two ? 0.5 : 0, look: -8 });
    if (!two) o += txt("THE LATER", 540, 330, 130, CREAM, 1, pop(t, 0.15)) + txt("THIEF", 540, 480, 170, ORG, 1, pop(t, 0.4));
    else o += bubble(480, 440, pop(t, S(2) + 0.75), "Start tomorrow...");
  } else if (t < S(4) - 0.2) {
    const go = seg(t, NOW - 0.1, NOW + 0.3);
    o += room(t, 0.45, 0.3, { face: { look: [0, 5], smile: 5, browAng: 0.6 + 0.4 * go }, }, "", 1.45 + 0.2 * go);
    o += thief(lerp(880, 960, go), 850, 0.95, -1, 1 - 0.5 * go, t, { mask: ORG, shrug: 1 });
    const p = pop(t, FIVE);
    if (p > 0) o += `<g transform="translate(540 400) scale(${p})">${timerFace(0, 0, 190, 1 - 0.12 * seg(t, NOW, S(4)), t < NOW ? "5:00" : mmss(300 - (t - NOW) * 25), GREEN)}</g>`;
    else o += txt("ONE SMALL", 540, 380, 120, CREAM, 1, pop(t, S(3) + 0.9)) + txt("TRICK", 540, 520, 160, GOLD, 1, pop(t, S(3) + 1.2));
  } else if (t < S(5) - 0.2) {
    const win = t >= THIEF_T - 0.15;
    if (!win) {
      const k = seg(t, S(4), S(4) + 1.6);
      o += room(t, 0.45 + 0.4 * k, 0.4 + 0.4 * k, { face: { look: [0, 12], smile: 6, browAng: 0.5, lid: blink(t, 0.1) }, book: [960, 600], hR: [1058, 612 + 4 * Math.sin(t * 9)], hL: [862, 612] });
      o += txt(`${Math.round(lerp(5, 20, k))} MIN`, 540, 430, 200, GREEN, 1, 1 + 0.06 * Math.sin(k * Math.PI));
    } else {
      const lv = seg(t, THIEF_T + 1.1, S(5) - 0.2);
      o += room(t, 0.85, 0.8, { armsUp: seg(t, THIEF_T, THIEF_T + 0.4), hR: null, hL: null, face: { happy: 1, smile: 13, bob: -8 * Math.abs(Math.sin(t * 7)) } });
      o += thief(lerp(925, 1300, lv), 640, lerp(0.95, 0.6, lv), 1, 1 - lv * 0.6, t, { mask: ORG, shrug: 1 });
      o += pill(t, THIEF_T + 0.2, "DONE ✓", GREEN, 380, 100);
    }
  } else {
    const a = S(5) - 0.2, d = (t - a) * 520;
    o += cam(960, 600, 1.45, streetBg(900 + d) + sidePerson({ x: 960, dir: 1, groundY: 815, phase: (t - a) * 9.5, gait: 1, lean: 7, look: [3, 0], lid: blink(t, 0), smile: 10, browUp: 2, browAng: 0.3, browSad: 0, pant: 0 }, t), 1050);
    o += txt("YOUR STORY", 540, 215, 130, CREAM, 1, pop(t, a + 0.1)) + txt("ANIMATED", 540, 355, 150, GOLD, 1, pop(t, S(5) + 0.9));
  }
  for (const c of [S(3) - 0.2, S(4) - 0.2, S(5) - 0.2]) { const k = 1 - Math.abs(t - c) / 0.12; if (k > 0) o += `<rect width="${SW}" height="${SH}" fill="#fff" opacity="${0.35 * k}"/>`; }
  o += vignette() + capShort(t, 1520);
  o += blackout(seg(t, end - 0.25, end));
  document.getElementById("frame").innerHTML = o;
}
window.render = render;
document.getElementById("root").style.filter = "brightness(1.18) saturate(1.2)";
