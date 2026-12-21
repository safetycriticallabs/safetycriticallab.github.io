/* The homepage picture: the SCL documents fan out under a cut-paper sky and the certificate is sealed in front of
   them, drawn live on a canvas (the same drawing the hero video was recorded from). */
(function () {

// ---------------------------------------------------------------------------
// The documents, in order. Swap names here; the drawing follows.
// ---------------------------------------------------------------------------
const DOCS = [
  { code: 'FRAMEWORK v4.0', title: ['AI Requirements', 'Framework'], body: 'areas' },
  { n: 'CIH-001', title: ['Controlled', 'Information', 'Handling'], body: 'fields' },
  { n: 'CYB-001', title: ['Foundational', 'Cybersecurity', 'Baseline'], body: 'cyber' },
  { n: 'HAZ-001', title: ['Hazard', 'Analysis'], body: 'findings' },
  { n: 'PRV-001', title: ['Personal Data', 'Handling'], body: 'fields' },
  { n: 'RSK-001', title: ['Risk Roles', 'and Risk', 'Measure'], body: 'risk' },
  { n: 'RTA-001', title: ['Monitor and', 'Fallback', 'Assurance'], body: 'review' },
  { n: 'SEB-001', title: ['Software', 'Engineering', 'Baseline'], body: 'lines' },
];
const LOOP = 18;

const cv = document.getElementById('ps-hero-canvas'); if (!cv || !cv.getContext) return;
/* On phones (the same width as the page's own rule for the picture) the drawing is tall: two rows of four papers
   with the certificate in front, so the picture takes more of the page going down, not across. */
const TALL = !!(window.matchMedia && matchMedia('(max-width: 640px)').matches);
if (TALL) { cv.width = 1400; cv.height = 1250; }
const ctx = cv.getContext('2d');
const W = cv.width, H = cv.height;
const LOGO = new Image(); LOGO.src = '/img/hero-paper-logo.png';
const WMARK = new Image(); WMARK.src = '/img/hero-paper-watermark.png';
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const ease = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return 1 - Math.pow(1 - t, 3); };
const back = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
let sd = 5; const rnd = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296);
const INK = '#14203A', NAVY = '#0C2242', QUIET = 'rgba(86,108,132,0.75)', GOLD = '#C8962A';

// ---------- the paper sky ----------
// sky gradient + grain, drawn once
const sky = document.createElement('canvas'); sky.width = W; sky.height = H;
{ const g = sky.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#5E9FDB'); gr.addColorStop(0.55, '#8EC2EC'); gr.addColorStop(1, '#CBE5F6'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const im = g.getImageData(0, 0, W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { const n = (rnd() - 0.5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n; } g.putImageData(im, 0, 0); }
// a paper cloud: a flat-bottomed puff, cut from card, with the shadow of the layer under it
function cloudShape(seed, w) {
  sd = seed; const puffs = []; const n = 4 + Math.floor(rnd() * 3);
  for (let i = 0; i < n; i++) { const x = (i + 0.5) / n * w - w / 2 + (rnd() - 0.5) * w * 0.08; const r = w * (0.13 + rnd() * 0.1) * (1 - Math.abs(i - (n - 1) / 2) / n * 0.9); puffs.push([x, -r * 0.6, r]); }
  return puffs;
}
function drawCloud(g, puffs, w, x, y, fill, shadow) {
  const path = () => { g.beginPath(); for (const [px, py, r] of puffs) { g.moveTo(x + px + r, y + py); g.arc(x + px, y + py, r, 0, 6.2832); } g.rect(x - w / 2 + w * 0.05, y - w * 0.06, w * 0.9, w * 0.08); };
  g.save(); g.translate(0, 0); g.fillStyle = shadow; g.translate(8, 10); path(); g.fill('nonzero'); g.restore();
  g.fillStyle = fill; path(); g.fill('nonzero');
  // a light edge along the top of the card
  g.save(); g.globalAlpha = 0.5; g.strokeStyle = '#ffffff'; g.lineWidth = 3; path(); g.clip(); g.translate(0, 4); g.strokeStyle = 'rgba(255,255,255,0.0)'; g.restore();
}
const CLOUDS = [];
[[0.15, 0.95], [0.45, 1.0], [0.85, 1.05]].forEach(([depth, sc], L) => {
  for (let k = 0; k < 5; k++) { const w = (220 + rnd() * 220) * sc * (0.6 + depth); CLOUDS.push({ L, depth, w, puffs: cloudShape(100 + L * 10 + k, w), x: rnd() * (W + 600) - 300, y: H * (0.12 + 0.75 * rnd()) * (0.6 + 0.5 * depth), speed: 6 + depth * 22 }); }
});
CLOUDS.sort((a, b) => a.depth - b.depth);
// a band of paper hills along the bottom, two layers
function hills(g, t) {
  const layer = (y0, amp, col, sh, ph) => { g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 20) g.lineTo(x, y0 - amp * (0.5 + 0.5 * Math.sin(x / 260 + ph)) - amp * 0.4 * Math.sin(x / 97 + ph * 2)); g.lineTo(W, H); g.closePath();
    g.save(); g.translate(0, -8); g.fillStyle = sh; g.fill(); g.restore(); g.fillStyle = col; g.fill(); };
  layer(H * 0.9, 34, '#E9E2D0', 'rgba(60,90,130,0.18)', 1.3);
  layer(H * 0.97, 24, '#F4EFE3', 'rgba(60,90,130,0.16)', 4.1);
}

// ---------- the documents ----------
const PW = 300, PH = 392;
function bodyFor(g, kind, L, R, T, B) {
  g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 2;
  const ln = (y, f = 1) => { g.beginPath(); g.moveTo(L, y); g.lineTo(L + (R - L) * f, y); g.stroke(); };
  if (kind === 'fields') { g.lineWidth = 1.6; for (let i = 0; i < 3; i++) g.strokeRect(L, T + i * 32, R - L, 22); g.lineWidth = 2;
    for (const [x0, x1] of [[L, L + (R - L) * 0.44], [L + (R - L) * 0.56, R]]) { g.beginPath(); g.moveTo(x0, B - 6); g.lineTo(x1, B - 6); g.stroke(); g.beginPath(); g.moveTo(x0 + 4, B - 14); for (let k = 1; k < 8; k++) g.lineTo(x0 + 4 + k * 10, B - 14 - 7 * Math.sin(k * 1.8)); g.stroke(); } }
  if (kind === 'review') { [0.95, 0.7, 0.85, 0.6, 0.9, 0.75, 0.55].forEach((f, i) => ln(T + 4 + i * 20, f)); g.fillStyle = '#D07A2E'; [1, 4].forEach(i => g.fillRect(R - 16, T + i * 20 - 2, 16, 8)); }
  if (kind === 'findings' || kind === 'areas') { g.font = '600 11px "DM Sans"'; g.textBaseline = 'middle'; for (let i = 0; i < 7; i++) { const y = T + 6 + i * 20; g.fillText((kind === 'areas' ? 'AI-' : 'H-') + (i + 1), L, y); g.beginPath(); g.moveTo(L + 40, y + 1); g.lineTo(R - 22, y + 1); g.stroke(); g.strokeRect(R - 12, y - 6, 12, 12); } }
  if (kind === 'risk') { // a small risk matrix
    const s = 22; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const v = (r + c) / 6; g.fillStyle = v > 0.66 ? 'rgba(208,90,50,.75)' : v > 0.33 ? 'rgba(220,170,70,.7)' : 'rgba(120,170,120,.6)'; g.fillRect(L + c * (s + 3), T + 6 + (3 - r) * (s + 3), s, s); }
    [0.9, 0.7].forEach((f, i) => ln(B - 30 + i * 18, f * 0.9)); }
  if (kind === 'cyber') { // a shield and lines
    const cx = L + 34, cy = T + 44; g.beginPath(); g.moveTo(cx, cy - 34); g.lineTo(cx + 28, cy - 24); g.lineTo(cx + 26, cy + 8); g.quadraticCurveTo(cx + 18, cy + 30, cx, cy + 38); g.quadraticCurveTo(cx - 18, cy + 30, cx - 26, cy + 8); g.lineTo(cx - 28, cy - 24); g.closePath(); g.lineWidth = 2.4; g.stroke();
    g.beginPath(); g.moveTo(cx - 10, cy + 2); g.lineTo(cx - 2, cy + 10); g.lineTo(cx + 12, cy - 8); g.stroke(); g.lineWidth = 2;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(L + 82, T + 14 + i * 20); g.lineTo(R - (i % 2 ? 30 : 0), T + 14 + i * 20); g.stroke(); }
    [0.9, 0.7, 0.8].forEach((f, i) => ln(T + 106 + i * 20, f)); }
  if (kind === 'lines') { [0.92, 0.8, 0.88, 0.66, 0.9, 0.7, 0.6].forEach((f, i) => ln(T + 4 + i * 20, f)); }
  if (kind === 'determination') { [0.9, 0.75, 0.85].forEach((f, i) => ln(T + 4 + i * 20, f)); g.font = '600 12px "DM Sans"'; g.textBaseline = 'middle';
    const y = T + 80; g.strokeRect(L, y - 7, 14, 14); g.fillRect(L + 3, y - 4, 8, 8); g.fillText('CERTIFIED', L + 20, y); g.strokeRect(L + 112, y - 7, 14, 14); g.fillText('NOT CERTIFIED', L + 132, y); }
}
function page(g, d) {
  g.fillStyle = '#FBF8F0'; g.fillRect(-PW / 2, -PH / 2, PW, PH);
  g.save(); g.globalAlpha = 0.05; const ww = PW * 0.6; g.drawImage(WMARK, -ww / 2, -PH / 2 + PH * 0.34, ww, ww * 1.5); g.restore();
  g.strokeStyle = 'rgba(20,32,58,.85)'; g.lineWidth = 2; g.strokeRect(-PW / 2, -PH / 2, PW, PH);
  const L = -PW / 2 + 24, R = PW / 2 - 24;
  // the quiet head: a small emblem and the name, in grey
  const ls = 26; g.save(); g.globalAlpha = 0.6; g.beginPath(); g.arc(L + ls / 2, -PH / 2 + 20 + ls / 2, ls * 0.485, 0, 6.2832); g.clip(); g.drawImage(LOGO, L, -PH / 2 + 20, ls, ls); g.restore();
  g.fillStyle = QUIET; g.font = '600 10.5px "DM Sans"'; g.textBaseline = 'middle'; g.fillText('SAFETY CRITICAL LABS', L + ls + 8, -PH / 2 + 20 + ls / 2);
  g.fillStyle = GOLD; g.font = '700 12px "DM Sans"'; g.fillText(d.code || ('SCL-' + d.n), L, -PH / 2 + 58);
  // the title, large: this is what reads
  g.fillStyle = NAVY; g.textBaseline = 'alphabetic';
  let fs = 27; g.font = `700 ${fs}px "DM Sans"`; while (Math.max(...d.title.map(l => g.measureText(l).width)) > 222 && fs > 18) { fs -= 0.5; g.font = `700 ${fs}px "DM Sans"`; }
  d.title.forEach((line, i) => g.fillText(line, L, -PH / 2 + 92 + i * 31));
  g.strokeStyle = GOLD; g.lineWidth = 2.2; const ty = -PH / 2 + 92 + d.title.length * 31 - 10; g.beginPath(); g.moveTo(L, ty); g.lineTo(L + 46, ty); g.stroke();
  bodyFor(g, d.body, L, R, ty + 26, PH / 2 - 24);
}
function certificate(g, w, h, sealK) {
  g.fillStyle = '#FDFAF2'; g.fillRect(-w / 2, -h / 2, w, h);
  g.save(); g.globalAlpha = 0.06; const ww = w * 0.6; g.drawImage(WMARK, -ww / 2, -h / 2 + h * 0.32, ww, ww * 1.5); g.restore();
  g.strokeStyle = GOLD; g.lineWidth = 2.4; g.strokeRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20);
  g.strokeStyle = 'rgba(20,32,58,.85)'; g.lineWidth = 2; g.strokeRect(-w / 2, -h / 2, w, h);
  const ls = 30; g.save(); g.globalAlpha = 0.65; g.beginPath(); g.arc(0, -h / 2 + 30 + ls / 2, ls * 0.485, 0, 6.2832); g.clip(); g.drawImage(LOGO, -ls / 2, -h / 2 + 30, ls, ls); g.restore();
  g.textAlign = 'center'; g.fillStyle = QUIET; g.font = '600 10.5px "DM Sans"'; g.fillText('SAFETY CRITICAL LABS', 0, -h / 2 + 78);
  g.fillStyle = NAVY; g.font = '700 30px "DM Sans"'; g.fillText('Certificate of', 0, -h / 2 + 128); g.fillText('Conformance', 0, -h / 2 + 162);
  g.fillStyle = QUIET; g.font = 'italic 400 13px "DM Sans"'; g.fillText('This is to certify that', 0, -h / 2 + 200);
  g.fillStyle = NAVY; g.font = '600 20px "DM Sans"'; g.fillText('System Name', 0, -h / 2 + 230);
  g.strokeStyle = 'rgba(20,32,58,.4)'; g.lineWidth = 1.5; [0.66, 0.52, 0.6].forEach((f, i) => { g.beginPath(); g.moveTo(-w * f / 2, -h / 2 + 256 + i * 16); g.lineTo(w * f / 2, -h / 2 + 256 + i * 16); g.stroke(); });
  g.fillStyle = QUIET; g.font = '600 10.5px "DM Sans"'; g.fillText('SCL-CERT-2025-001', 0, h / 2 - 26); g.textAlign = 'left';
  // the seal, pressed in gold
  if (sealK > 0) { g.save(); g.translate(w * 0.24, h * 0.24); const s = 1.5 - 0.5 * sealK; g.scale(s, s); g.globalAlpha = Math.min(1, sealK * 1.5); g.drawImage(sealInk, -46, -46, 92, 92); g.restore(); }
}
// the emblem as gold ink: rings, the eye, and its name around the band
const sealInk = document.createElement('canvas'); sealInk.width = sealInk.height = 256;
function inkSeal() {
  const g = sealInk.getContext('2d'); g.translate(128, 128); g.strokeStyle = g.fillStyle = '#C8962A';
  const ring = (r, w) => { g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.lineWidth = w; g.stroke(); };
  ring(122, 5); ring(78, 9); ring(60, 2.5); ring(44, 2.5); g.beginPath(); g.arc(0, 0, 30, 0, 6.2832); g.lineWidth = 5; g.stroke();
  g.fillRect(-20, -3, 40, 6); g.beginPath(); g.arc(0, 0, 8, 0, 6.2832); g.fill();
  g.font = '700 21px "DM Sans"'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const arcText = (txt, r, dir) => { const ch = [...txt]; ch.forEach((c, i) => { const a = dir * (i - (ch.length - 1) / 2) * 0.118; g.save(); g.rotate(a); g.translate(0, -r * dir); if (dir < 0) g.rotate(Math.PI); g.fillText(c, 0, 0); g.restore(); }); };
  arcText('SAFETY CRITICAL LABS', 100, 1); arcText('AI CERTIFICATION AUTHORITY', 100, -1);
  // ink texture: knock out speckles so it reads as pressed, not printed flat
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; sd = 77;
  for (let i = 0; i < 2600; i++) { g.fillRect(rnd() * 256, rnd() * 256, 1.6, 1.6); } g.globalCompositeOperation = 'source-over';
}

// where each page settles: a fan, like a hand of cards, around a point below the frame
const N = DOCS.length, CX = W * 0.5, PIV = H * 2.42, RAD = H * 1.97;
const slot = TALL
  ? i => { const j = i % 4 - 1.5; return { x: CX + j * 300, y: (i < 4 ? 300 : 630) + j * j * 16, r: j * 0.07 }; }
  : i => { const a = (i - (N - 1) / 2) * 0.12; return { x: CX + Math.sin(a) * RAD, y: PIV - Math.cos(a) * RAD, r: a }; };
const CERT_Y = TALL ? 930 : H * 0.715;
/* The papers arrive once and stay; the clouds go on drifting for as long as the page is open. Once the certificate
   is sealed the papers are drawn once onto a layer of their own, so each later frame only moves the clouds. */
const HOLD = 8;
let papers = null;
function drawPapers(g, t) {
  DOCS.forEach((d, i) => {
    const t0 = 0.4 + i * 0.55, k = back(t0, t0 + 1.0, t); if (t < t0) return;
    const s = slot(i); const from = { x: s.x + (i - 3.5) * 60, y: H + PH, r: s.r * 2.4 };
    const x = from.x + (s.x - from.x) * k, y = from.y + (s.y - from.y) * k, r = from.r + (s.r - from.r) * Math.min(1, k);
    g.save(); g.translate(x, y); g.rotate(r);
    g.fillStyle = 'rgba(30,60,110,0.20)'; g.fillRect(-PW / 2 + 9, -PH / 2 + 12, PW, PH);
    page(g, d); g.restore();
  });
  const c = back(5.4, 6.6, t);
  if (t > 5.4) {
    g.save(); g.translate(CX, CERT_Y + (1 - c) * (H * 0.7)); g.rotate(-0.02 * c);
    g.fillStyle = 'rgba(30,60,110,0.26)'; g.fillRect(-170 + 12, -220 + 16, 340, 440);
    certificate(g, 340, 440, ease(7.0, 7.5, t)); g.restore();
  }
}
function draw(t, clock) {
  ctx.drawImage(sky, 0, 0);
  for (const c of CLOUDS) { const x = ((c.x + clock * c.speed) % (W + 700)) - 350; const tone = 0.93 + c.depth * 0.07;
    drawCloud(ctx, c.puffs, c.w, x, c.y, `rgb(${250 * tone | 0},${250 * tone | 0},${246 * tone | 0})`, `rgba(40,80,140,${0.10 + 0.08 * c.depth})`); }
  hills(ctx, 0);
  if (t >= HOLD) {
    if (!papers) { papers = document.createElement('canvas'); papers.width = W; papers.height = H; drawPapers(papers.getContext('2d'), HOLD); }
    ctx.drawImage(papers, 0, 0);
  } else drawPapers(ctx, t);
}
const fig = cv.closest('figure'), btn = fig && fig.querySelector('.ps-hero-pause');
const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
let run = !reduce, visible = true, raf = 0, last = 0, elapsed = 0, lastPaint = 0;
function frame(now) {
  raf = 0; if (!run || !visible) return;
  elapsed += Math.min(0.1, (now - (last || now)) / 1000); last = now;
  if (now - lastPaint > 30) { draw(elapsed, elapsed); lastPaint = now; }   /* about 30 frames a second is plenty for paper */
  raf = requestAnimationFrame(frame);
}
function go() { if (!raf && run && visible) { last = 0; raf = requestAnimationFrame(frame); } }
function setRun(on) {
  run = on; if (fig) fig.classList.toggle('is-paused', !on);
  if (btn) btn.setAttribute('aria-label', on ? 'Pause the animation' : 'Play the animation');
  go();
}
const fonts = document.fonts ? Promise.all(['600 10px "DM Sans"', '700 10px "DM Sans"', 'italic 400 10px "DM Sans"'].map(f => document.fonts.load(f))).catch(() => {}) : Promise.resolve();
const img = im => im.decode ? im.decode().catch(() => {}) : new Promise(r => { im.onload = im.onerror = r; });
Promise.all([fonts, img(LOGO), img(WMARK)]).then(() => {
  inkSeal();
  /* People who ask for less motion get the finished picture, still. */
  if (reduce) { draw(HOLD, 0); setRun(false); } else draw(0, 0);
  if (fig) fig.classList.add('is-drawn');
  if (btn) btn.addEventListener('click', () => setRun(!run));
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; go(); }).observe(cv);
  go();
});

})();
