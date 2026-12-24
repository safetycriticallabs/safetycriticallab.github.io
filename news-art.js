/* NEWS ART. The picture on a news card (/news) when the source sends no image of its own: a small cut-paper scene
   chosen from the item's title, in the same style as the page skies. The document number, article or version in the
   title is printed on the paper in the picture, so two items on one subject still differ.
   To add a subject: draw a scene in SCENES, then add a line to RULES. The first rule that matches the title wins;
   the summary is read only when no rule matches the title. Decoration only: hidden from assistive technology.
   Drawn on 500 x 180. Narrow cards crop the sides, so the subject stays between x 130 and x 380. */
(function () {
  var NAVY = '#0C2242', BLUE = '#2E6DB4', PALE = '#BCD6EE', PAPER = '#FBFAF6', CREAM = '#F6F1E4', LINE = '#CFC8B6',
      GOLD = '#C8962A', SUN = '#EFC75E', RUST = '#C4684A', GREEN = '#6F9A6B', GREY = '#8C99A8';

  /* ── small drawing helpers ── */
  function R(x, y, w, h, r, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"/>'; }
  function C(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>'; }
  function P(d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; }
  function S(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function G(t, m) { return '<g transform="' + t + '">' + m + '</g>'; }
  function T(x, y, s, size, f, w) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + (f || NAVY) + '" font-weight="' + (w || 700) + '" text-anchor="middle">' + esc(s) + '</text>'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  /* a cut piece of paper: its outline again, offset, as the shadow */
  function cut(m) { return '<g class="na-shadow" transform="translate(3 4)">' + m + '</g>' + m; }
  function lines(x, y, w, n, gap, c) {
    var o = '';
    for (var i = 0; i < n; i++) o += R(x, y + i * (gap || 9), i === n - 1 ? w * 0.6 : w, 3.4, 1.7, c || LINE);
    return o;
  }
  /* a page, 88 x 116, centred on 0,0 */
  function page(label, body, fill) {
    var size = label ? Math.min(17, 128 / label.length) : 0;
    return cut(R(-44, -58, 88, 116, 5, fill || PAPER)) + (label ? T(0, -34, label, size) : R(-32, -44, 40, 6, 3, NAVY)) + (body === undefined ? lines(-32, -20, 64, 7) : body);
  }
  function at(x, y, m, rot, s) { return G('translate(' + x + ' ' + y + ')' + (rot ? ' rotate(' + rot + ')' : '') + (s ? ' scale(' + s + ')' : ''), m); }
  function cloud(x, y, s) {
    return at(x, y, cut(C(-30, 3, 17, PAPER) + C(-4, 0, 25, PAPER) + C(21, 0, 25, PAPER) + C(42, 3, 17, PAPER) + R(-40, 5, 94, 15, 7.5, PAPER)), 0, s);
  }
  function star(x, y, r, f) {
    var d = '';
    for (var i = 0; i < 10; i++) { var a = Math.PI * (i / 5 - 0.5), q = i % 2 ? r * 0.4 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1); }
    return P(d + 'Z', f);
  }
  function bubble(f, m) { return cut(P('M-34 -24 H34 Q42 -24 42 -16 V12 Q42 20 34 20 H-10 L-24 34 L-22 20 H-34 Q-42 20 -42 12 V-16 Q-42 -24 -34 -24 Z', f)) + (m === undefined ? R(-28, -13, 56, 4.5, 2, NAVY) + R(-28, -3, 56, 4.5, 2, NAVY) + R(-28, 7, 32, 4.5, 2, NAVY) : m); }
  function tick(x, y, s, c) { return S('M' + (x - 5 * s) + ' ' + y + ' l' + 4 * s + ' ' + 4 * s + ' l' + 7 * s + ' ' + (-8 * s), c || GREEN, 3 * s); }
  function shield(f) { return P('M0 -46 C14 -36 28 -33 40 -33 V-4 C40 22 22 38 0 48 C-22 38 -40 22 -40 -4 V-33 C-28 -33 -14 -36 0 -46 Z', f); }
  function lock(f) { var hole = f === PAPER ? BLUE : PAPER; return S('M-10 -2 V-11 A10 10 0 0 1 10 -11 V-2', f, 5) + R(-16, -3, 32, 25, 4, f) + C(0, 7, 3.6, hole) + R(-1.6, 8, 3.2, 8, 1.6, hole); }
  function person(f) { return cut(C(0, -17, 11, f) + P('M-20 26 V14 A20 18 0 0 1 20 14 V26 Z', f)); }
  function robot(body) {
    return cut(R(-2, -62, 4, 14, 2, NAVY) + C(0, -63, 5, SUN) + R(-29, -50, 58, 42, 11, PAPER) + R(-24, -4, 48, 42, 9, body || BLUE) + R(-37, 0, 10, 30, 5, PAPER) + R(27, 0, 10, 30, 5, PAPER)) +
      R(-21, -40, 42, 21, 9, NAVY) + C(-9, -29.5, 4, SUN) + C(9, -29.5, 4, SUN);
  }
  function wheat(x, y, h) {
    var o = S('M' + x + ' ' + y + ' V' + (y - h), GOLD, 3);
    for (var i = 0; i < 4; i++) { var v = y - h + i * 11; o += '<ellipse cx="' + (x - 6) + '" cy="' + v + '" rx="3.8" ry="8" transform="rotate(-32 ' + (x - 6) + ' ' + v + ')" fill="' + SUN + '"/><ellipse cx="' + (x + 6) + '" cy="' + v + '" rx="3.8" ry="8" transform="rotate(32 ' + (x + 6) + ' ' + v + ')" fill="' + SUN + '"/>'; }
    return o + '<ellipse cx="' + x + '" cy="' + (y - h - 9) + '" rx="3.8" ry="8.5" fill="' + SUN + '"/>';
  }
  function turbofan(r) {
    var o = cut(C(0, 0, r, PAPER)) + C(0, 0, r * 0.86, NAVY);
    for (var i = 0; i < 14; i++) o += G('rotate(' + i * 360 / 14 + ')', P('M0 0 C' + r * 0.1 + ' ' + -r * 0.3 + ' ' + r * 0.26 + ' ' + -r * 0.55 + ' ' + r * 0.2 + ' ' + -r * 0.81 + ' L' + -r * 0.02 + ' ' + -r * 0.83 + ' C' + r * 0.06 + ' ' + -r * 0.5 + ' ' + -r * 0.04 + ' ' + -r * 0.3 + ' 0 0 Z', PALE));
    return o + C(0, 0, r * 0.24, PAPER) + S('M' + -r * 0.1 + ' 0 A' + r * 0.1 + ' ' + r * 0.1 + ' 0 1 1 0 ' + r * 0.1, GOLD, r * 0.06);
  }
  function columns() { /* a public building, 150 wide, standing on y 0 */
    var o = P('M-76 -62 L0 -98 L76 -62 Z', PAPER) + R(-70, -60, 140, 9, 0, CREAM) + R(-76, -9, 152, 9, 0, PAPER);
    for (var i = 0; i < 6; i++) o += R(-62 + i * 22.4, -51, 12, 42, 0, PAPER);
    return cut(o) + R(-66, -51, 132, 3, 0, LINE) + C(0, -75, 7, GOLD);
  }
  function nodes() {
    var pts = [[-70, -26], [-70, 4], [-70, 34], [-22, -40], [-22, -12], [-22, 18], [-22, 46], [26, -26], [26, 4], [26, 34], [72, 4]],
        cols = [[0, 1, 2], [3, 4, 5, 6], [7, 8, 9], [10]], o = '', q = '';
    for (var c = 0; c < 3; c++) cols[c].forEach(function (a) { cols[c + 1].forEach(function (b) { o += S('M' + pts[a] + ' L' + pts[b], 'rgba(12,34,66,.34)', 1.5); }); });
    pts.forEach(function (p, i) { q += C(p[0], p[1], 9, i === 10 ? GOLD : i < 3 ? BLUE : PAPER); });
    return o + cut(q);
  }
  function gauge() {
    return cut(P('M-58 22 A58 58 0 0 1 58 22 Z', PAPER)) + S('M-42 14 A44 44 0 0 1 -18 -21', GREEN, 10) + S('M-9 -25 A44 44 0 0 1 15 -23', SUN, 10) + S('M23 -19 A44 44 0 0 1 42 14', RUST, 10) + S('M0 14 L20 -10', NAVY, 5) + C(0, 14, 7, NAVY);
  }
  function chart(w, h) { return cut(R(-w / 2, -h / 2, w, h, 5, PAPER)) + S('M' + (-w / 2 + 12) + ' ' + (-h / 2 + 12) + ' V' + (h / 2 - 12) + ' H' + (w / 2 - 12), LINE, 2.5); }

  /* ── skies ── */
  var SKIES = {
    day:   ['#5E9FDB', '#8EC2EC', '#CBE5F6', '#E9DFC8', '#F1EADB'],
    mint:  ['#5BA3B4', '#94CBD0', '#D6EDEA', '#E9DFC8', '#F1EADB'],
    dawn:  ['#7FAFDB', '#EFCFAE', '#F8E6CF', '#DCCBA8', '#EADDC2'],
    dusk:  ['#1F3E7C', '#3F6BB0', '#93B4DF', '#D8D2C6', '#E9E3D6'],
    night: ['#0A1B38', '#17355F', '#3C68A3', '#C9C5BD', '#DEDAD1'],
    field: ['#5E9FDB', '#A3CDEF', '#DDEEF8', '#B9C487', '#CFD6A4']
  };
  var SOURCE_SKY = { scl: 'day', us: 'dawn', eu: 'dusk', ec: 'dusk', nist: 'mint', csrc: 'mint', mit: 'day', ai2: 'day' };

  /* ── the scenes: each takes { label, key, title } ── */
  var SCENES = {
    journal: function () { /* a paper in a journal, on a fault-detection network for turbofans */
      return at(250, 100, cut(P('M0 -48 C-26 -62 -70 -60 -96 -52 V50 C-70 42 -26 42 0 54 C26 42 70 42 96 50 V-52 C70 -60 26 -62 0 -48 Z', PAPER)) + S('M0 -47 V53', LINE, 2) +
        lines(-82, -36, 66, 3, 9, NAVY) + lines(-82, -4, 66, 5) + G('translate(48 -16)', turbofan(27)) + S('M18 34 L30 30 L42 32 L54 24 L64 25 L78 13', RUST, 3));
    },
    fan: function (c) { /* several standards, fanned, with a comment on them */
      var n = c.count || 5, o = '';
      for (var i = 0; i < n; i++) {
        var t = n === 1 ? 0 : i / (n - 1) - 0.5;
        o += G('translate(' + (236 + t * 150) + ' ' + (104 + Math.abs(t) * 26) + ') rotate(' + t * 40 + ')', cut(R(-29, -44, 58, 88, 4, i % 2 ? CREAM : PAPER)) + R(-21, -34, 28, 5, 2.5, NAVY) + lines(-21, -22, 42, 5, 8) + C(14, 32, 5, GOLD));
      }
      return o + at(338, 56, bubble(SUN));
    },
    space: function () { /* a flight, for the AIAA space track */
      var o = '';
      [[60, 30], [120, 62], [172, 22], [214, 60], [300, 20], [344, 62], [392, 34], [440, 70], [28, 88], [470, 20]].forEach(function (p, i) { o += star(p[0], p[1], i % 3 ? 3 : 5, i % 3 ? PAPER : SUN); });
      return o + cut(C(368, 44, 20, CREAM)) + C(361, 38, 4, LINE) + C(375, 50, 5.5, LINE) + S('M118 158 C168 150 206 132 232 104', 'rgba(251,250,246,.6)', 5) +
        at(256, 78, cut(P('M0 -56 C20 -36 22 -8 16 22 H-16 C-22 -8 -20 -36 0 -56 Z', PAPER) + P('M-17 0 L-33 26 L-15 22 Z M17 0 L33 26 L15 22 Z', RUST)) + P('M-9 24 H9 L0 50 Z', SUN) + C(0, -18, 8, BLUE) + R(-13, 8, 26, 4, 0, GOLD), 38);
    },
    comment: function (c) { /* our comment on someone else's draft */
      return at(218, 98, page(c.label), -5) + at(306, 74, bubble(SUN)) + at(292, 128, cut(P('M-4 4 L40 -40 L50 -30 L6 14 L-9 19 Z', NAVY)) + P('M-4 4 L6 14 L-9 19 Z', CREAM), 0, 0.8);
    },
    evalComment: function (c) { return at(196, 98, page(c.label), -5) + at(276, 112, stopwatch()) + at(346, 68, bubble(SUN), 0, 0.9); },
    template: function (c) { /* a documentation template with a comment */
      var b = ''; for (var i = 0; i < 4; i++) b += R(-32, -22 + i * 18, 11, 11, 2, i < 3 ? BLUE : LINE) + R(-15, -19 + i * 18, 47, 4, 2, LINE);
      return at(218, 98, page(c.label, b), -4) + at(314, 82, bubble(SUN));
    },
    release: function (c) { /* a bound edition with its version on the cover */
      var tone = [BLUE, NAVY, '#3F7F8C', '#8A5A3C', '#5B6FA8'][c.minor % 5], o = '';
      for (var i = 3; i > 0; i--) o += G('translate(' + i * 9 + ' ' + -i * 5 + ')', cut(R(196, 40, 96, 122, 4, i % 2 ? PAPER : CREAM)));
      return o + cut(R(196, 40, 96, 122, 4, tone)) + R(196, 40, 9, 122, 4, 'rgba(255,255,255,.22)') + T(249, 92, c.version || c.label || 'SCL', 27, PAPER) + R(222, 104, 54, 3, 1.5, SUN) + R(222, 114, 54, 3, 1.5, 'rgba(255,255,255,.55)') + R(222, 122, 34, 3, 1.5, 'rgba(255,255,255,.55)') + C(273, 146, 7, SUN);
    },
    whitepaper: function (c) {
      return at(268, 104, page(' ', ''), 9) + at(236, 100, page(c.version || c.label, R(-32, -24, 64, 22, 3, PALE) + lines(-32, 6, 28, 5) + lines(4, 6, 28, 5)), -4);
    },
    engine: function () { /* open demonstration on turbofan data */
      return at(196, 96, turbofan(56)) + at(326, 94, chart(116, 92) + S('M-44 -24 L-30 -20 L-18 -25 L-4 -14 L8 -12 L20 4 L34 22', RUST, 4) + S('M-44 12 H44', GOLD, 2.5));
    },
    shelf: function () { /* the source document library */
      var o = R(136, 146, 230, 8, 2, '#A9825A'), x = 146, w = [22, 28, 20, 30, 24, 20, 28], h = [84, 96, 74, 90, 100, 80, 92], f = [BLUE, PAPER, GOLD, NAVY, CREAM, RUST, '#3F7F8C'], m = '';
      w.forEach(function (v, i) { o += R(x, 146 - h[i], v, h[i], 2, f[i]); m += R(x + 5, 158 - h[i], v - 10, 4, 2, i === 1 || i === 4 ? NAVY : SUN); x += v + 3; });
      return cut(o) + m;
    },
    risk: function (c) { return at(196, 98, page(c.label), -5) + at(306, 116, gauge(), 0, 1.08); },
    overlays: function (c) { /* control overlays: sheets laid over a shield */
      return at(192, 98, page(c.label), -5) + at(330, 80, cut(shield(PALE))) + at(314, 88, cut(shield(PAPER))) + at(298, 96, cut(shield(BLUE)) + G('translate(0 -4)', lock(PAPER)));
    },
    overlaysPredict: function (c) { /* the same, for predictive systems */
      return at(182, 98, page(c.label), -5) + at(284, 92, chart(98, 88) + S('M-34 20 L-20 8 L-8 13 L4 -4', BLUE, 4) + '<path d="M4 -4 L18 -14 L34 -25" fill="none" stroke="' + GOLD + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/>') + at(348, 118, cut(shield(BLUE)) + G('translate(0 -4)', lock(PAPER)), 0, 0.72);
    },
    secure: function (c) { return at(200, 98, page(c.label), -5) + at(306, 96, cut(shield(BLUE)) + G('translate(0 -4)', lock(PAPER)), 0, 1.12); },
    proof: function () { /* a proof, and a system watched in a loop */
      return at(196, 98, page('', T(0, -12, '∀x ∃y', 17, BLUE) + lines(-32, 0, 64, 4) + R(20, 38, 11, 11, 0, NAVY)), -5) +
        at(306, 94, cut(C(0, 0, 47, PAPER)) + S('M-31 -10 A33 33 0 0 1 27 -19', BLUE, 5) + P('M31 -32 L33 -11 L14 -17 Z', BLUE) + S('M31 10 A33 33 0 0 1 -27 19', BLUE, 5) + P('M-31 32 L-33 11 L-14 17 Z', BLUE) + S('M-20 1 H-9 L-4 -11 L4 12 L9 1 H20', RUST, 3.4));
    },
    agent: function () { return at(214, 112, robot()) + at(316, 80, bubble(PAPER, tick(-18, -8, 0.9) + R(-6, -10, 34, 4.5, 2, NAVY) + tick(-18, 8, 0.9) + R(-6, 6, 26, 4.5, 2, NAVY))); },
    agentSecure: function () { return at(206, 112, robot()) + at(312, 96, cut(shield(NAVY)) + tick(-2, 2, 2.6, SUN), 0, 1.05); },
    badge: function () { /* identity and authorization for agents */
      return at(206, 112, robot()) + at(312, 96, S('M-14 -80 L0 -40 L14 -80', RUST, 5) + cut(R(-32, -42, 64, 84, 7, PAPER)) + R(-9, -36, 18, 5, 2.5, LINE) + R(-14, -22, 28, 22, 6, NAVY) + C(-5, -11, 2.6, SUN) + C(5, -11, 2.6, SUN) + lines(-20, 10, 40, 2, 8) + tick(12, 32, 0.9));
    },
    robot: function () { return at(250, 112, robot(RUST)) + at(330, 132, cut(R(-20, -20, 40, 40, 4, '#C39B6B'))) + R(326, 112, 8, 40, 0, SUN); },
    factory: function () {
      return cut(R(150, 98, 136, 58, 0, PAPER) + P('M150 98 V72 L184 98 V72 L218 98 V72 L252 98 V72 L286 98 Z', PAPER) + R(262, 40, 14, 60, 0, RUST)) + R(164, 114, 18, 16, 2, BLUE) + R(194, 114, 18, 16, 2, BLUE) + R(224, 114, 18, 16, 2, BLUE) + R(256, 122, 18, 34, 2, NAVY) + cloud(288, 30, 0.5) + pylon(344);
    },
    grid: function () { return S('M20 62 Q110 92 190 58 Q260 92 330 58 Q400 92 480 62', NAVY, 2) + pylon(190) + pylon(330) + at(260, 104, cut(P('M8 -38 L-20 8 H-3 L-10 42 L22 -8 H4 Z', SUN))); },
    act: function (c) { /* a regulation, with the ring of stars */
      return ring(250, 88, 74) + at(250, 100, page(c.label || 'AI Act', T(0, 6, '§', 38, BLUE) + lines(-32, 24, 64, 3)), 0);
    },
    amend: function (c) { /* an amending act: lines struck and lines added */
      return ring(250, 88, 80) + at(222, 100, page(c.label || 'AI Act', lines(-32, -20, 64, 2) + S('M-34 -18 H34', RUST, 2.4) + R(-32, 0, 64, 4, 2, GREEN) + R(-32, 9, 44, 4, 2, GREEN) + lines(-32, 24, 64, 3)), -6) + at(300, 104, page('', lines(-32, -26, 64, 8)), 7, 0.86);
    },
    scales: function () {
      return ring(250, 88, 80) + at(250, 96, cut(R(-3, -52, 6, 104, 2, PAPER) + R(-24, 50, 48, 9, 4, PAPER) + R(-62, -46, 124, 6, 3, PAPER) + C(0, -52, 8, SUN)) + S('M-58 -42 L-76 2 M-58 -42 L-40 2 M58 -42 L40 -8 M58 -42 L76 -8', PAPER, 2) + cut(P('M-80 2 H-36 A22 18 0 0 1 -80 2 Z', SUN) + P('M36 -8 H80 A22 18 0 0 1 36 -8 Z', SUN)));
    },
    panel: function () { /* a panel of experts */
      var o = ring(250, 74, 70);
      [[178, 98, PALE], [226, 90, PAPER], [274, 90, SUN], [322, 98, PALE]].forEach(function (p) { o += at(p[0], p[1], person(p[2])); });
      return o + cut(P('M136 122 H364 L352 154 H148 Z', '#A9825A')) + R(166, 132, 30, 12, 2, PAPER) + R(210, 132, 30, 12, 2, PAPER) + R(258, 132, 30, 12, 2, PAPER) + R(302, 132, 30, 12, 2, PAPER);
    },
    enforce: function (c) { /* procedures and fines */
      return ring(230, 88, 78) + at(212, 98, page(c.label || 'AI Act'), -5) + at(312, 106, cut(G('rotate(-34)', R(-5, -8, 10, 74, 4, '#A9825A') + R(-32, -32, 64, 28, 5, '#8A5A3C') + R(-38, -36, 9, 36, 3, GOLD) + R(29, -36, 9, 36, 3, GOLD)))) + cut(R(262, 146, 62, 9, 3, '#8A5A3C'));
    },
    trade: function () { /* goods: crops and crates */
      return cut(wheat(164, 158, 72) + wheat(186, 158, 92) + wheat(208, 158, 76)) + cut(R(236, 106, 52, 50, 3, '#C39B6B') + R(292, 106, 52, 50, 3, '#B0885A') + R(264, 54, 52, 50, 3, '#D0AA7C')) + R(236, 126, 52, 7, 0, CREAM) + R(292, 126, 52, 7, 0, CREAM) + R(264, 74, 52, 7, 0, CREAM);
    },
    crops: function () { var o = ''; for (var i = 0; i < 9; i++) o += wheat(140 + i * 28, 164 + (i % 2) * 6, 62 + (i * 37 % 30)); return cut(o); },
    market: function () { /* an exchange */
      var v = [[-44, 14, 26, 1], [-28, 4, 24, 0], [-12, 8, 22, 1], [4, -8, 26, 1], [20, -14, 20, 0], [36, -28, 28, 1]], b = '';
      v.forEach(function (k) { b += R(k[0] + 3, k[1] - 7, 2, k[2] + 14, 0, NAVY) + R(k[0], k[1], 8, k[2], 1, k[3] ? GREEN : RUST); });
      return at(196, 158, columns()) + at(322, 98, chart(118, 96) + b);
    },
    order: function () { return at(204, 158, columns()) + at(324, 102, page('', lines(-32, -30, 64, 6) + S('M-26 34 C-18 18 -12 44 -4 32 S8 24 12 36 S24 34 28 30', BLUE, 3)), 6, 0.86); },
    notice: function (c) { return at(204, 158, columns()) + at(324, 100, page(c.label), 6, 0.86); },
    consult: function (c) { return at(214, 98, page(c.label), -5) + at(312, 66, bubble(PAPER)) + at(330, 122, G('scale(-1 1)', bubble(SUN, '')) + R(-26, -12, 52, 4.5, 2, NAVY) + R(-26, -2, 34, 4.5, 2, NAVY), 0, 0.8); },
    evaluate: function (c) { return at(204, 98, page(c.label, tick(-24, -14, 1) + R(-12, -16, 44, 4, 2, LINE) + tick(-24, 6, 1) + R(-12, 4, 44, 4, 2, LINE) + tick(-24, 26, 1) + R(-12, 24, 34, 4, 2, LINE)), -5) + at(310, 100, stopwatch(), 0, 1.2); },
    health: function () { return at(196, 98, cut(R(-46, -46, 92, 92, 12, PAPER)) + R(-9, -28, 18, 56, 3, RUST) + R(-28, -9, 56, 18, 3, RUST)) + at(316, 98, chart(116, 84) + S('M-44 4 H-22 L-12 -24 L2 26 L12 4 H44', BLUE, 4)); },
    road: function () { return P('M170 184 L232 132 H268 L330 184 Z', GREY) + S('M250 176 V166 M250 156 V149 M250 142 V138', PAPER, 4) + at(250, 116, cut(P('M-58 22 V2 Q-58 -4 -50 -6 L-34 -10 L-18 -32 H20 L40 -10 L52 -6 Q60 -4 60 4 V22 Z', BLUE)) + P('M-24 -11 L-13 -26 H0 V-11 Z M5 -26 H17 L30 -11 H5 Z', PALE) + C(-32, 22, 12, NAVY) + C(34, 22, 12, NAVY) + C(-32, 22, 5, PAPER) + C(34, 22, 5, PAPER)) + S('M232 62 A26 26 0 0 1 268 62 M220 50 A43 43 0 0 1 280 50', NAVY, 4); },
    aircraft: function () { return cloud(176, 124, 0.8) + cloud(344, 44, 0.6) + at(256, 88, cut(P('M-84 6 L-96 -26 L-78 -24 L-58 -6 H46 C70 -6 90 2 92 9 C88 16 68 18 46 18 H-58 Z', PAPER) + P('M6 8 L-34 50 H-14 L38 8 Z', PALE)) + S('M-40 3 H38', BLUE, 3) + P('M58 -2 H72 L80 5 H62 Z', NAVY), -9); },
    privacy: function (c) { return at(250, 104, cut(P('M-76 -44 H-24 L-14 -32 H76 V48 H-76 Z', SUN) + R(-76, -22, 152, 70, 4, '#E2B54A')) + G('translate(0 4) scale(1.15)', lock(NAVY))); },
    school: function () { return at(250, 104, cut(P('M0 -20 C-22 -34 -60 -32 -84 -26 V44 C-60 38 -22 38 0 50 C22 38 60 38 84 44 V-26 C60 -32 22 -34 0 -20 Z', PAPER)) + S('M0 -19 V49', LINE, 2) + lines(-70, -10, 54, 4) + lines(16, -10, 54, 4)) + at(250, 60, bubble(SUN, C(-16, -2, 4.5, NAVY) + C(0, -2, 4.5, NAVY) + C(16, -2, 4.5, NAVY)), 0, 0.8); },
    chip: function () {
      var o = ''; for (var i = 0; i < 5; i++) { var v = -32 + i * 16 - 3; o += R(v, -62, 6, 124, 2, GOLD) + R(-62, v, 124, 6, 2, GOLD); }
      return at(250, 96, cut(o + R(-48, -48, 96, 96, 8, NAVY)) + R(-28, -28, 56, 56, 5, BLUE) + T(0, 8, 'AI', 24, PAPER));
    },
    rights: function () { return at(210, 98, page('', R(-32, -26, 64, 40, 3, PALE) + P('M-32 14 L-12 -8 L2 6 L14 -4 L32 14 Z', BLUE) + lines(-32, 26, 64, 3)), -5) + at(312, 98, cut(C(0, 0, 42, PAPER)) + S('M13 -13 A19 19 0 1 0 13 13', NAVY, 7)); },
    work: function () { return at(196, 112, person(BLUE), 0, 1.5) + at(306, 112, robot(GOLD), 0, 0.92); },
    talk: function () { /* language models */
      return at(200, 78, bubble(PAPER), 0, 1.25) + at(312, 106, G('scale(-1 1)', bubble(BLUE, '')) + C(-16, -2, 5, PAPER) + C(0, -2, 5, PAPER) + C(16, -2, 5, PAPER), 0, 1.25);
    },
    documents: function (c) { var b = ''; for (var i = 0; i < 4; i++) b += R(-32, -22 + i * 18, 11, 11, 2, i % 2 ? GOLD : BLUE) + R(-15, -19 + i * 18, 47, 4, 2, LINE); return at(222, 98, page(c.label, b), -4) + at(302, 104, cut(C(0, -8, 32, PALE)) + C(0, -8, 24, PAPER) + S('M23 15 L44 38', NAVY, 9)); },
    network: function (c) { return c.label ? at(188, 98, page(c.label), -5) + at(312, 92, nodes(), 0, 0.82) : at(250, 90, nodes(), 0, 1.15); }
  };
  function stopwatch() { return cut(R(-6, -47, 12, 10, 2, GOLD) + G('rotate(38)', R(-4, -45, 8, 9, 2, GOLD)) + C(0, 0, 36, GOLD)) + C(0, 0, 28, PAPER) + S('M0 -22 V-18 M22 0 H18 M0 22 V18 M-22 0 H-18', NAVY, 2.4) + S('M0 0 L11 -12', RUST, 4) + C(0, 0, 4, NAVY); }
  function ring(x, y, r) { var o = ''; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6; o += star(x + Math.sin(a) * r * 1.5, y - Math.cos(a) * r, 7, SUN); } return o; }
  function pylon(x) { return S('M' + (x - 18) + ' 156 L' + x + ' 40 L' + (x + 18) + ' 156 M' + (x - 24) + ' 58 H' + (x + 24) + ' M' + (x - 20) + ' 76 H' + (x + 20) + ' M' + (x - 13) + ' 124 L' + (x + 9) + ' 98 M' + (x + 13) + ' 124 L' + (x - 9) + ' 98', NAVY, 3); }

  /* ── title to scene: first match wins. [pattern, scene, sky (optional), sources (optional)] ── */
  var RULES = [
    /* Safety Critical Labs */
    [/scientific reports|journal/i, 'journal', '', 'scl'],
    [/standards? (?:open|published|released)/i, 'fan', '', 'scl'],
    [/AIAA|SciTech|spaceflight/i, 'space', 'night', 'scl'],
    [/comments? submitted.*(?:evaluat|TEVV|test)/i, 'evalComment', '', 'scl'],
    [/comments? submitted.*(?:documentation|template)/i, 'template', '', 'scl'],
    [/comments? submitted/i, 'comment', '', 'scl'],
    [/white paper/i, 'whitepaper', '', 'scl'],
    [/turbofan|C-MAPSS|engine/i, 'engine', '', 'scl'],
    [/library|website/i, 'shelf', '', 'scl'],
    [/framework v|v\d+\.\d+/i, 'release', '', 'scl'],
    /* European Union */
    [/tariff|customs|agricultural (?:and|products)/i, 'trade', 'field'],
    [/liability/i, 'scales'],
    [/panel|expert|advisory|committee|board/i, 'panel', '', 'eu ec'],
    [/amend|omnibus|corrigend/i, 'amend', '', 'eu ec'],
    [/art(?:icle)?s?\.? ?\d+|fine|penalt|enforce|proceeding/i, 'enforce', '', 'eu ec'],
    /* any source, the particular before the general */
    [/overlays?.*predictive/i, 'overlaysPredict'],
    [/overlays?/i, 'overlays'],
    [/proof|theorem|mathemat/i, 'proof'],
    [/identity|authoriz|authentic|credential/i, 'badge'],
    [/stock|exchange|securities|bank|financ|credit|invest/i, 'market'],
    [/health|medic|drug|patient|clinical|hospital/i, 'health'],
    [/manufactur|industr(?:y|ial)|factory|supply chain/i, 'factory'],
    [/infrastructure|electric|power grid|energy|nuclear|utilit/i, 'grid'],
    [/vehicle|driving|highway|transport|\broads?\b/i, 'road'],
    [/aviation|aircraft|airspace|airworth|drone|unmanned/i, 'aircraft'],
    [/space|satellite|orbit/i, 'space', 'night'],
    [/child|school|educat|student/i, 'school'],
    [/privacy|personal data|data protection|personally/i, 'privacy'],
    [/copyright|patent|intellectual property/i, 'rights'],
    [/semiconductor|\bchips?\b|data cent(?:er|re)|comput(?:e|ing) capacity|export/i, 'chip'],
    [/crop|farm|agricultur/i, 'crops', 'field'],
    [/employ|worker|workforce|labou?r\b/i, 'work'],
    [/executive order/i, 'order'],
    [/agent.*(?:secur|standard)|secur.*agent/i, 'agentSecure'],
    [/risk/i, 'risk'],
    [/secur|cyber|adversarial|attack|vulnerab/i, 'secure'],
    [/robot/i, 'robot'],
    [/\bagents?\b|agentic/i, 'agent'],
    [/request for (?:comment|information)|public comment|consultation|feedback|hearing/i, 'consult'],
    [/evaluat|benchmark|\btest|measur|TEVV/i, 'evaluate'],
    [/documentation|transparen|disclos|model card|template|label/i, 'documents'],
    [/\bLLMs?\b|language model|chatbot|text/i, 'talk'],
    [/regulation|directive|\bact\b|strategy|harmoni[sz]ed/i, 'act', '', 'eu ec']
  ];
  var SOURCE_SCENE = { scl: 'whitepaper', us: 'notice', eu: 'act', ec: 'act' };
  var WORDS = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

  function find(text, key) {
    for (var i = 0; i < RULES.length; i++) {
      if (RULES[i][3] && RULES[i][3].split(' ').indexOf(key) === -1) continue;
      if (RULES[i][0].test(text)) return RULES[i];
    }
    return null;
  }
  /* the number a reader would look the document up by */
  function labelOf(t) {
    var m;
    if ((m = t.match(/\b(?:IR|SP|FIPS|CSWP|AI) \d{1,4}(?:-\d+)?[A-Z]?\b/))) return m[0];
    if ((m = t.match(/\b(AI|SI) RMF(?: \d\.\d)?/i))) return m[0];
    if ((m = t.match(/(Super|Artificial) Intelligence Risk Management Framework/i))) return (/super/i.test(m[1]) ? 'SI' : 'AI') + ' RMF';
    if ((m = t.match(/\bArt(?:icle)?s?\.? ?(\d+)/))) return 'Art. ' + m[1];
    if ((m = t.match(/\(EU\) (?:No )?(\d+\/\d+)/))) return m[1];
    return '';
  }

  window.SCLNewsArt = function (item, wide) {
    var title = String(item.title || ''), text = title.replace(/^CELEX:\S+\s*/, ''), key = item.key;
    var rule = find(text, key) || find(String(item.summary || ''), key);
    var scene = rule ? rule[1] : SOURCE_SCENE[key] || 'network';
    var sky = SKIES[(rule && rule[2]) || SOURCE_SKY[key] || 'day'];
    var v = text.match(/v?(\d+)\.(\d+)(?:\.\d+)?/), n = text.match(/^(\w+) standards/i);
    var c = { key: key, title: text, label: labelOf(text), version: v ? 'v' + v[0].replace(/^v/, '') : '', minor: v ? +v[2] : 0, count: n ? WORDS[n[1].toLowerCase()] || Math.min(+n[1] || 5, 10) : 0 };

    /* the clouds sit differently from card to card, and stay put for each item */
    var seed = 7; for (var i = 0; i < title.length; i++) seed = (seed * 31 + title.charCodeAt(i)) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    var id = 'na' + seed.toString(36) + (wide ? 'w' : '');
    var clouds = sky === SKIES.night ? '' : wide ? cloud(128 + rnd() * 24, 4 + rnd() * 14, 0.55) + cloud(346 + rnd() * 24, 14 + rnd() * 14, 0.45) : cloud(20 + rnd() * 90, 44 + rnd() * 44, 0.42 + rnd() * 0.2) + cloud(396 + rnd() * 80, 26 + rnd() * 50, 0.42 + rnd() * 0.24);

    /* sky and ground run past the drawing, so the taller featured picture shows no edge */
    return '<svg class="news-art" viewBox="' + (wide ? '55 -25 390 225' : '0 0 500 180') + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset=".65" stop-color="' + sky[1] + '"/><stop offset="1" stop-color="' + sky[2] + '"/></linearGradient></defs>' +
      '<rect x="-300" y="' + (wide ? -120 : 0) + '" width="1100" height="' + (wide ? 280 : 160) + '" fill="url(#' + id + ')"/>' + clouds +
      P('M-300 138 C-100 130 20 128 130 134 S330 144 420 134 S640 130 800 138 V400 H-300 Z', sky[3]) +
      P('M-300 154 C-100 150 60 160 180 154 S380 148 520 157 S700 156 800 152 V400 H-300 Z', sky[4]) +
      SCENES[scene](c) + '</svg>';
  };
})();
