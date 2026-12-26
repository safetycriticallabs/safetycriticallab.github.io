/* PAGE HEROES. Each page's opening has its own picture and its own layout. The page names both on its opening:
     <div class="inner-hero ph-wide" data-scene="markets">
   data-scene picks the picture from SCENES below; the class picks the layout (paper.css, "PAGE HEROES"):
     ph-wide    text over a wide picture          ph-beside  text left, picture right
     ph-above   the picture stands on the page itself, over the text, with no frame
     ph-spot    text left, a small picture right with no frame, inside the narrow reading column
     ph-plain   text only, no picture
   A page that names neither still gets the plain sky described next.

   PAGE SKY. The short paper sky under the opening of every page but the homepage: the homepage picture's sky,
   clouds and sand, without its papers. Placed after .inner-hero-inner; the clouds drift slowly, a near-invisible
   button at the lower right pauses them, and reduced motion holds them still (paper.css). The cloud layout is
   seeded by the page's address, so each page has its own sky and keeps it on every visit. Decoration only:
   hidden from assistive technology, and nothing is lost without scripts. */
(function () {
  var hero = document.querySelector('.inner-hero, [data-pp-sky]');
  if (!hero || hero.querySelector(".pp-sky") || document.body.hasAttribute("data-pp-nosky") || hero.classList.contains('ph-plain')) return;

  /* ── small drawing helpers, the same cut paper as the news pictures (news-art.js) ── */
  var NAVY = '#0C2242', BLUE = '#2E6DB4', PALE = '#BCD6EE', PAPER = '#FBFAF6', CREAM = '#F6F1E4', LINE = '#CFC8B6',
      GOLD = '#C8962A', SUN = '#EFC75E', RUST = '#C4684A', GREEN = '#6F9A6B', WOOD = '#A9825A';
  function R(x, y, w, h, r, f) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + f + '"/>'; }
  function C(x, y, r, f) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>'; }
  function P(d, f) { return '<path d="' + d + '" fill="' + f + '"/>'; }
  function S(d, c, w) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function at(x, y, m, s, rot) { return '<g transform="translate(' + x + ' ' + y + ')' + (rot ? ' rotate(' + rot + ')' : '') + (s ? ' scale(' + s + ')' : '') + '">' + m + '</g>'; }
  function mv(cls, m) { return '<g class="' + cls + '">' + m + '</g>'; }
  function cut(m) { return '<g class="ph-shade" transform="translate(4 5)">' + m + '</g>' + m; }
  function lines(x, y, w, n, gap, c) { var o = ''; for (var i = 0; i < n; i++) o += R(x, y + i * gap, i === n - 1 ? w * 0.6 : w, 4, 2, c || LINE); return o; }
  function puff(x, y, s) { return at(x, y, cut(C(-30, 3, 17, PAPER) + C(-4, 0, 25, PAPER) + C(21, 0, 25, PAPER) + C(42, 3, 17, PAPER) + R(-40, 5, 94, 15, 7.5, PAPER)), s); }
  function sky(id, w, h, a, b, c) { return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset=".65" stop-color="' + b + '"/><stop offset="1" stop-color="' + c + '"/></linearGradient></defs><rect width="' + w + '" height="' + h + '" fill="url(#' + id + ')"/>'; }

  function T(x, y, t, size, f, w) { return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + (f || NAVY) + '" font-weight="' + (w || 700) + '" text-anchor="middle">' + t + '</text>'; }
  function tick(x, y, k, c) { return S('M' + (x - 5 * k) + ' ' + y + ' l' + 4 * k + ' ' + 4 * k + ' l' + 7 * k + ' ' + -8 * k, c || GREEN, 3 * k); }
  function sheet(w, h, f) { return cut(R(-w / 2, -h / 2, w, h, 5, f || PAPER)) + '<rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="5" fill="none" stroke="#E5DFD0" stroke-width="1.5"/>'; }
  function lay(m) { return '<g transform="rotate(90)">' + m + '</g>'; }
  function floor(x, y, rx) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="10" fill="#EFE8D8"/>'; }
  function bubble(f, m) { return cut(P('M-62 -44 H62 Q76 -44 76 -30 V22 Q76 36 62 36 H-14 L-42 62 L-38 36 H-62 Q-76 36 -76 22 V-30 Q-76 -44 -62 -44 Z', f)) + m; }

  /* ── the pictures: each gives its size and its drawing ── */
  var SCENES = {
    /* Markets: the five markets on the page, on one stretch of ground */
    markets: { box: '0 0 1200 400', draw: function () {
      var shuttle = cut(P('M0 -92 C24 -66 30 -28 26 34 H-26 C-30 -28 -24 -66 0 -92 Z', PAPER) + P('M-26 0 L-50 44 L-24 38 Z M26 0 L50 44 L24 38 Z', RUST)) + P('M0 -92 C12 -79 19 -63 23 -46 H-23 C-19 -63 -12 -79 0 -92 Z', NAVY) + C(0, -20, 11, NAVY) + C(0, -20, 7, PALE) + R(-26.6, 16, 53.2, 7, 0, GOLD);
      var tower = S('M0 0 V-150 M34 0 V-150 M0 0 L34 -38 L0 -76 L34 -114 L0 -150 M34 0 L0 -38 L34 -76 L0 -114 L34 -150', NAVY, 3.5) + R(-7, -158, 48, 9, 2, NAVY) + R(-32, -104, 34, 6, 0, NAVY);
      var plane = cut(P('M-104 6 L-120 -36 L-97 -33 L-72 -8 H58 C88 -8 112 2 115 11 C110 20 84 22 58 22 H-72 Z', PAPER) + P('M8 10 L-44 62 H-18 L48 10 Z', PALE)) + S('M-52 4 H40', BLUE, 4) + P('M72 -3 H88 L99 6 H77 Z', NAVY);
      var ward = cut(R(-98, -92, 196, 92, 3, PAPER) + R(-44, -146, 88, 146, 3, PAPER)) + C(0, -112, 21, RUST) + R(-3.5, -124, 7, 24, 1, PAPER) + R(-12, -115.5, 24, 7, 1, PAPER);
      for (var i = 0; i < 4; i++) ward += R([-84, -64, 52, 72][i] - 2, -74, 13, 18, 2, BLUE) + R([-84, -64, 52, 72][i] - 2, -42, 13, 18, 2, PALE);
      ward += R(-28, -76, 14, 18, 2, PALE) + R(-7, -76, 14, 18, 2, BLUE) + R(14, -76, 14, 18, 2, PALE) + R(-16, -38, 32, 38, 2, NAVY) + R(-1, -38, 2, 38, 0, PAPER);
      var car = cut(P('M-78 26 V0 Q-78 -8 -67 -10 L-46 -15 L-24 -44 H27 L54 -15 L70 -10 Q81 -7 81 2 V26 Z', BLUE)) + P('M-33 -16 L-17 -36 H0 V-16 Z M7 -36 H23 L41 -16 H7 Z', PALE) + C(-43, 27, 16, NAVY) + C(46, 27, 16, NAVY) + C(-43, 27, 6.5, PAPER) + C(46, 27, 6.5, PAPER) + R(74, -2, 7, 8, 2, SUN);
      var works = cut(R(74, -174, 20, 120, 0, RUST) + R(40, -150, 20, 100, 0, RUST) + P('M-100 0 V-104 L-52 -68 V-104 L-4 -68 V-104 L44 -68 V-104 L100 -62 V0 Z', PAPER)) + R(74, -160, 20, 8, 0, PAPER) + R(40, -136, 20, 8, 0, PAPER);
      for (i = 0; i < 4; i++) works += R(-84 + i * 32, -46, 20, 20, 2, i % 2 ? PALE : BLUE);
      works += R(52, -44, 32, 44, 2, NAVY);
      return sky('ph-m', 1200, 400, '#5E9FDB', '#8EC2EC', '#CBE5F6') +
        mv('pp-drift', puff(262, 74, 0.9) + puff(930, 62, 0.8)) + mv('pp-drift pp-drift-b', puff(716, 108, 0.6) + puff(1120, 110, 0.62)) +
        P('M0 292 C 220 262 420 306 660 286 S 1040 262 1200 288 V400 H0 Z', '#E9DFC8') +
        at(158, 306, tower) + at(118, 270, mv('ph-hover', shuttle)) +
        at(418, 126, mv('ph-fly', at(0, 0, plane, 1, -8))) +
        at(570, 306, ward) + at(1052, 306, mv('pp-drift', at(84, -196, puff(0, 0, 0.42))) + works) +
        P('M0 302 H1200 V400 H0 Z', '#F1EADB') + P('M0 326 H1200 V372 H0 Z', '#8C99A8') +
        '<path d="M14 349 H1200" stroke="#FBFAF6" stroke-width="4" stroke-dasharray="34 26" fill="none"/>' +
        at(810, 318, mv('ph-drive', car));
    } },
    /* Measured evidence: an engine on the bench, and its trace coming off the recorder */
    evidence: { box: '0 0 560 520', draw: function () {
      var blades = ''; for (var i = 0; i < 16; i++) blades += '<g transform="rotate(' + i * 22.5 + ')">' + P('M0 0 C12 -34 31 -62 23 -92 L-3 -95 C6 -58 -5 -34 0 0 Z', PALE) + '</g>';
      var engine = cut(C(0, 0, 118, PAPER)) + C(0, 0, 101, NAVY) + mv('ph-spin', blades + C(0, 0, 27, PAPER) + S('M-11 0 A11 11 0 1 1 0 11', GOLD, 6));
      var trace = 'M0 0 L26 5 L48 -3 L74 8 L98 4 L124 17 L148 14 L174 32 L200 38 L226 62 L250 84 L276 118';
      var sheet = cut(P('M-30 -64 H312 L300 -53 L312 -42 L300 -31 L312 -20 L300 -9 L312 2 L300 13 L312 24 L300 35 L312 46 L300 57 L312 68 L300 79 L312 90 L300 101 L312 112 L300 123 L312 134 H-30 Z', PAPER));
      for (i = 0; i < 6; i++) sheet += R(-16, -46 + i * 33, 306, 1.6, 0, '#E5DFD0');
      for (i = 0; i < 9; i++) sheet += R(-8 + i * 36, -56, 1.6, 184, 0, '#E5DFD0');
      sheet += '<path d="M-14 86 H290" stroke="' + GOLD + '" stroke-width="4" stroke-dasharray="10 9" fill="none"/><path class="ph-trace" pathLength="100" d="' + trace + '" fill="none" stroke="' + RUST + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' + cut(C(252, 86, 11, SUN));
      return sky('ph-e', 560, 520, '#1F3E7C', '#3F6BB0', '#93B4DF') +
        P('M0 432 H560 V520 H0 Z', WOOD) + P('M0 432 H560 V446 H0 Z', '#C39B6B') +
        S('M150 252 L96 430 M242 252 L296 430 M112 376 H280', NAVY, 11) + at(196, 176, engine) +
        S('M306 226 C352 236 326 292 268 300', NAVY, 5) +
        at(218, 334, sheet) + cut(R(150, 246, 66, 236, 9, NAVY)) + C(183, 278, 15, PAPER) + S('M183 278 L191 269', RUST, 3.5) + R(168, 306, 30, 6, 3, SUN) + R(168, 320, 30, 6, 3, PALE) + R(168, 334, 30, 6, 3, PALE);
    } },
    /* Impartiality: the evidence outweighs the fee */
    impartiality: { box: '0 0 640 330', draw: function () {
      var coin = function (x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="27" ry="9" fill="' + GOLD + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="27" ry="9" fill="' + SUN + '"/>'; };
      var pan = function (m) { return S('M0 0 L-66 104 M0 0 L66 104', NAVY, 2.5) + m + cut(P('M-78 104 H78 A78 30 0 0 1 -78 104 Z', BLUE)) + C(0, 0, 6, GOLD); };
      var coins = coin(-24, 95) + coin(-24, 83) + coin(-24, 71) + coin(24, 95) + coin(24, 83) + coin(2, 60);
      var page = function (x, y, r) { return at(x, y, cut(R(-34, -44, 68, 88, 4, PAPER) + S('M-34 -44 H34 V44 H-34 Z', '#E5DFD0', 1.5)) + R(-24, -32, 30, 6, 3, NAVY) + lines(-24, -16, 48, 5, 10) + C(18, 32, 6, GOLD), 1, r); };
      var docs = page(-22, 58, -9) + page(20, 56, 7);
      return '<ellipse cx="320" cy="312" rx="190" ry="11" fill="#EFE8D8"/>' +
        cut(P('M232 310 C240 286 290 282 306 276 H334 C350 282 400 286 408 310 Z', NAVY) + R(313, 54, 14, 226, 3, NAVY)) +
        mv('ph-beam', cut(P('M108 47 Q320 25 532 47 V55 Q320 43 108 55 Z', NAVY))) +
        at(118, 51, mv('ph-pan-l', pan(coins))) + at(522, 51, mv('ph-pan-r', pan(docs))) +
        cut(C(320, 42, 15, SUN)) + C(320, 42, 6, NAVY);
    } },
    /* Contact: a conversation across a table */
    contact: { box: '0 0 560 520', draw: function () {
      var who = function (shirt, hair, skin) { return cut(P('M-62 150 V74 C-62 34 -36 18 0 18 C36 18 62 34 62 74 V150 Z', shirt) + R(-13, -8, 26, 40, 10, skin) + C(0, -34, 36, skin)) + P('M-38 -34 C-40 -66 -22 -80 2 -80 C28 -80 42 -62 37 -36 C30 -48 12 -54 -6 -54 C-20 -54 -32 -48 -38 -34 Z', hair); };
      return sky('ph-c', 560, 520, '#7FAFDB', '#EFCFAE', '#F8E6CF') + mv('pp-drift', puff(430, 60, 0.7)) +
        P('M0 402 C 160 380 330 396 560 382 V520 H0 Z', '#DCCBA8') +
        at(150, 296, who(BLUE, NAVY, '#D9A27C')) + at(410, 296, '<g transform="scale(-1 1)">' + who(RUST, '#5A3A28', '#8A5A3C') + '</g>') +
        mv('ph-say-a', at(190, 142, bubble(PAPER, lines(-52, -26, 104, 3, 16, NAVY)))) +
        mv('ph-say-b', at(378, 150, '<g transform="scale(-1 1)">' + bubble(SUN, '') + '</g>' + lines(-52, -20, 104, 2, 18, NAVY))) +
        cut(R(40, 430, 480, 22, 6, WOOD) + R(76, 450, 18, 80, 0, '#8A5A3C') + R(466, 450, 18, 80, 0, '#8A5A3C')) +
        cut(P('M212 426 L238 392 H332 L318 426 Z', PAPER)) + S('M248 402 H314 M242 411 H298', LINE, 4) +
        cut(R(108, 398, 30, 32, 5, NAVY)) + S('M138 406 A9 9 0 0 1 138 422', NAVY, 5) + cut(R(420, 398, 30, 32, 5, PAPER)) + S('M420 406 A9 9 0 0 0 420 422', PAPER, 5);
    } },
    /* Accreditation: the steps up to a public body */
    accreditation: { box: '0 0 1200 400', draw: function () {
      var steps = '', hall = P('M-170 -146 L0 -226 L170 -146 Z', PAPER) + R(-156, -142, 312, 20, 0, CREAM) + R(-170, -16, 340, 16, 0, PAPER);
      for (var i = 0; i < 9; i++) steps += R(250 + i * 60, 352 - i * 22, 1000, 70, 0, i % 2 ? '#E9DFC8' : PAPER) + R(250 + i * 60, 352 - i * 22, 1000, 3, 0, '#D3C8AE');
      for (i = 0; i < 6; i++) hall += R(-146 + i * 52.8, -122, 28, 106, 0, PAPER);
      var climber = cut(P('M-9 0 L-4 -36 H8 L20 -14 L14 -10 L4 -24 L0 0 Z', NAVY) + P('M-10 -34 C-12 -62 -4 -70 4 -70 C14 -70 16 -60 14 -34 Z', BLUE) + C(5, -83, 11, '#8A5A3C') + R(12, -52, 22, 17, 2, RUST));
      return sky('ph-a', 1200, 400, '#5BA3B4', '#94CBD0', '#D6EDEA') +
        mv('pp-drift', puff(180, 92, 1) + puff(640, 60, 0.7)) + mv('pp-drift pp-drift-b', puff(330, 214, 0.55) + puff(1130, 60, 0.55)) +
        P('M0 330 C 200 300 420 340 700 310 V400 H0 Z', '#E9DFC8') + cut(steps) +
        at(958, 176, R(-140, -124, 280, 110, 0, '#7FA9B4') + cut(hall) + R(-26, -96, 52, 80, 0, NAVY) + C(0, -174, 17, SUN) + C(0, -174, 8, NAVY), 0.68) +
        at(462, 286, mv('ph-hover', climber)) + P('M0 366 H250 V400 H0 Z', '#F1EADB');
    } },
    /* Expertise: a flight control room */
    expertise: { box: '0 0 1200 400', draw: function () {
      var wall = function (x, w, m) { return cut(R(x, 44, w, 190, 8, '#12305C')) + R(x + 8, 52, w - 16, 174, 5, '#0C2242') + m; }, desk = '';
      var grid = ''; for (var i = 1; i < 8; i++) grid += R(372 + i * 57, 52, 1, 174, 0, '#1F3E6E'); for (i = 1; i < 4; i++) grid += R(380, 52 + i * 43, 440, 1, 0, '#1F3E6E');
      var land = P('M420 92 C450 76 500 84 508 104 C500 122 478 118 474 142 C462 146 440 120 420 116 Z M500 156 C522 150 534 168 526 188 C518 208 506 206 504 184 Z M592 84 C630 70 676 80 668 100 C646 112 640 128 648 148 C640 182 622 182 614 150 C600 132 588 104 592 84 Z M690 90 C730 78 784 90 776 112 C760 128 720 128 700 116 Z M744 164 C764 156 784 166 776 180 C760 188 744 180 744 164 Z', '#2E5C94');
      var orbit = 'M380 160 C 450 60 530 60 600 139 S 750 218 820 118';
      var bars = ''; for (i = 0; i < 7; i++) bars += R(172 + i * 24, 196 - [40, 62, 54, 88, 74, 104, 96][i], 14, [40, 62, 54, 88, 74, 104, 96][i], 2, i === 5 ? SUN : '#8EC2EC');
      [[230, BLUE, '#5A3A28'], [470, RUST, '#111C2E'], [730, GOLD, '#3A2A20'], [970, '#3F7F8C', '#6B4A32']].forEach(function (d, n) {
        desk += at(d[0], 0, cut(R(-62, 252, 52, 40, 4, '#3C5A86') + R(10, 252, 52, 40, 4, '#3C5A86')) + R(-57, 257, 42, 30, 2, n % 2 ? '#8EC2EC' : '#94CBD0') + R(15, 257, 42, 30, 2, n % 2 ? '#94CBD0' : '#8EC2EC') +
          cut(P('M-46 400 V346 C-46 318 -26 310 0 310 C26 310 46 318 46 346 V400 Z', d[1]) + C(0, 282, 25, d[2])) + S('M-25 284 A25 25 0 0 1 25 284', PAPER, 5) + R(-31, 276, 11, 19, 5, PAPER) + S('M-26 294 Q-24 306 -12 306', PAPER, 3));
      });
      return sky('ph-x', 1200, 400, '#0A1B38', '#17355F', '#2A4F85') +
        wall(150, 200, bars) + wall(372, 456, grid + land + S(orbit, SUN, 3) + '<g class="ph-orbit" style="offset-path:path(\'' + orbit + '\')">' + C(0, 0, 8, PAPER) + R(-22, -3, 12, 6, 1, PAPER) + R(10, -3, 12, 6, 1, PAPER) + '</g>') +
        wall(850, 200, S('M866 150 H902 L914 104 L930 190 L944 150 H980 L990 128 L1002 150 H1034', '#8EC2EC', 4) + tick(884, 84, 1.3, SUN) + R(904, 80, 90, 6, 3, '#3C68A3')) +
        P('M0 292 H1200 V400 H0 Z', '#0F2850') + R(0, 292, 1200, 8, 0, '#3C5A86') + desk;
    } },
    /* What SCL issues: the four phase documents in order, and the short certificate */
    deliverables: { box: '0 0 640 330', draw: function () {
      var names = [['Applicability', 'Determination', 'Record'], ['Evidence', 'Review', 'Report'], ['Technical', 'Assessment', 'Report'], ['Certification', 'Determination', 'Document']], o = floor(320, 306, 290);
      names.forEach(function (n, i) {
        var last = i === 3, c = last ? PAPER : NAVY;
        o += at(88 + i * 134, 160 - i * 8, sheet(124, 176 + i * 16, last ? NAVY : i % 2 ? CREAM : PAPER) + at(0, -i * 8, T(-38, -58, '0' + (i + 1), 19, last ? SUN : GOLD) + n.map(function (w, k) { return '<text x="-49" y="' + (-28 + k * 17) + '" font-size="14.5" font-weight="700" fill="' + c + '">' + w + '</text>'; }).join('')) + lines(-49, 28 - i * 4, 96, 4 + (i > 1), 12, last ? '#4A6890' : LINE), 1, [-3, 1.5, -1.5, 2][i]);
      });
      return o + at(560, 258, mv('ph-hover', sheet(128, 88) + '<rect x="-57" y="-37" width="114" height="74" rx="2" fill="none" stroke="' + GOLD + '" stroke-width="1.5"/>' + T(0, -12, 'Certificate', 15) + lines(-40, 0, 80, 1, 9) + C(0, 21, 10, SUN) + C(0, 21, 5, NAVY)));
    } },
    /* The mark: the seal, just pressed */
    mark: { box: '0 0 640 330', draw: function () {
      return floor(320, 312, 250) + at(262, 168, sheet(286, 268), 1, -3) +
        '<svg x="142" y="42" width="240" height="240" viewBox="49.5 213.5 704 704"><image href="img/SCL_Logo_watermark_cert.png" width="800" height="1200"/></svg>' + T(368, 82, '\u2122', 17) +
        at(508, 176, mv('ph-press', cut(C(0, -118, 31, WOOD) + P('M-14 -100 H14 C10 -56 18 -26 38 -8 H-38 C-18 -26 -10 -56 -14 -100 Z', WOOD) + R(-66, -10, 132, 32, 8, NAVY) + R(-58, 22, 116, 13, 2, GOLD)) + S('M-12 -132 A20 20 0 0 1 4 -139', '#D0AA7C', 5))) +
        cut(R(424, 270, 168, 34, 8, NAVY)) + R(436, 264, 144, 12, 4, BLUE);
    } },
    /* Verify: a certificate under the glass */
    verify: { box: '0 0 300 300', draw: function () {
      return floor(142, 288, 118) + at(128, 146, sheet(196, 252) + '<rect x="-87" y="-115" width="174" height="230" rx="3" fill="none" stroke="' + GOLD + '" stroke-width="2"/>' + T(0, -78, 'Certificate', 21) + T(0, -58, 'of Conformance', 13, NAVY, 500) + lines(-64, -38, 128, 4, 14) + R(-64, 30, 78, 7, 3, NAVY) + C(46, 82, 17, SUN) + C(46, 82, 8, NAVY) + T(-22, 88, 'SPECIMEN', 11, '#8C99A8'), 1, -4) +
        mv('ph-look', S('M222 218 L262 262', NAVY, 17) + cut(C(180, 176, 60, NAVY)) + C(180, 176, 48, '#E4F1FA') + R(150, 150, 60, 8, 4, NAVY) + tick(176, 188, 4.4) + S('M146 160 A38 38 0 0 1 164 142', PAPER, 5));
    } },
    /* Complaints and appeals: a decision taken out and looked at again */
    complaints: { box: '0 0 300 300', draw: function () {
      return floor(150, 284, 128) + cut(P('M36 104 H112 L128 122 H258 V270 H36 Z', GOLD)) +
        mv('ph-lift', at(148, 128, sheet(158, 190) + R(-58, -76, 74, 8, 4, NAVY) + lines(-58, -56, 116, 4, 14), 1, 4)) +
        cut(P('M20 154 H282 L262 274 H36 Z', SUN)) + R(112, 196, 78, 28, 4, PAPER) + R(124, 207, 54, 6, 3, NAVY) +
        at(234, 76, cut(C(0, 0, 40, BLUE)) + mv('ph-back', S('M-17 -8 A19 19 0 1 1 -18 9', PAPER, 7) + P('M-31 -13 L-9 -21 L-10 3 Z', PAPER)));
    } },
    /* Questions: one asked, one answered */
    questions: { box: '0 0 300 300', draw: function () {
      return mv('ph-say-a', at(118, 92, bubble(BLUE, T(0, 20, '?', 66, PAPER)), 1.25)) + mv('ph-say-b', at(188, 206, '<g transform="scale(-1 1)">' + bubble(SUN, '') + '</g>' + lines(-52, -24, 104, 3, 17, NAVY), 1.2));
    } },
    /* Documents: the standards on the shelf, by the numbers this page lists */
    documents: { box: '0 0 1200 400', draw: function () {
      var row = function (x, y, set) {
        var b = '', m = '';
        set.forEach(function (k) {
          var w = k[1], h = k[2], dark = k[3] !== PAPER && k[3] !== CREAM && k[3] !== SUN && k[3] !== PALE;
          b += R(x, y - h, w, h, 3, k[3]);
          m += R(x + 6, y - h + 12, w - 12, 4, 2, dark ? SUN : NAVY) + R(x + 6, y - 18, w - 12, 4, 2, dark ? SUN : NAVY) + '<text transform="translate(' + (x + w / 2 + 6) + ' ' + (y - h / 2) + ') rotate(-90)" text-anchor="middle" font-size="17" font-weight="700" fill="' + (dark ? PAPER : NAVY) + '">' + k[0] + '</text>';
          x += w + 4;
        });
        return cut(b) + m;
      };
      var plank = function (y) { return cut(R(0, y, 1200, 16, 0, WOOD)) + R(0, y, 1200, 4, 0, '#C39B6B'); };
      return R(0, 0, 1200, 400, 0, '#D5E6E4') + R(0, 0, 1200, 26, 0, '#C2D8D6') +
        row(70, 196, [['ISO 22989', 40, 140, NAVY], ['ISO 5338', 34, 128, PAPER], ['IEEE 1012', 46, 146, RUST], ['NPR 7150.2D', 38, 152, BLUE], ['STD-8739.8', 42, 154, CREAM], ['ISO 23053', 36, 142, '#3F7F8C']]) +
        at(420, 196, cut(P('M-46 0 L-36 -34 H36 L46 0 Z', RUST) + P('M0 -30 C-34 -60 -44 -84 -30 -108 C-8 -92 0 -70 0 -30 C2 -78 14 -106 40 -118 C46 -86 30 -52 0 -30 Z', GREEN))) +
        row(520, 196, [['AI RMF 1.0', 48, 150, GOLD], ['AI 600-1', 34, 132, PAPER], ['GDPR', 40, 140, NAVY], ['HIPAA', 36, 126, PALE], ['SP 800-122', 38, 146, RUST]]) +
        at(860, 196, cut(C(0, -58, 50, BLUE) + R(-34, -7, 68, 7, 3, NAVY) + S('M0 -4 V-10', NAVY, 8)) + P('M-32 -84 C-14 -98 4 -92 2 -76 C-6 -64 -18 -58 -16 -42 C-30 -46 -44 -66 -32 -84 Z M12 -54 C28 -62 40 -54 36 -40 C28 -24 14 -22 14 -36 Z', '#B9C487')) +
        row(950, 196, [['ISO 27701', 40, 142, CREAM], ['ISO 29100', 36, 134, '#5B6FA8'], ['AI Act', 48, 150, BLUE], ['UL 4600', 36, 128, SUN]]) + plank(196) +
        row(70, 372, [['DO-178C', 48, 138, BLUE], ['DO-326A', 38, 126, PAPER], ['DO-330', 36, 134, GOLD], ['DO-355', 34, 120, NAVY], ['DO-356A', 42, 138, '#3F7F8C']]) +
        at(330, 336, lay(row(0, 0, [['ISO 26262', 36, 150, RUST]])) ) + at(336, 298, lay(row(0, 0, [['AI Roadmap', 34, 152, PAPER]]))) +
        row(520, 372, [['HE75', 38, 130, CREAM], ['ARP6983', 44, 140, NAVY], ['CCPA', 36, 124, GREEN]]) +
        mv('ph-pull', row(666, 372, [['TR 24027', 42, 132, SUN]])) + plank(372) +
        at(800, 372, cut(R(0, -58, 150, 58, 4, '#C39B6B')) + R(48, -40, 54, 20, 3, PAPER) + R(56, -32, 38, 4, 2, NAVY));
    } },
    /* Glossary: index cards, with terms from the page */
    glossary: { box: '0 0 640 330', draw: function () {
      var card = function (t, tab, f, x, right) { return cut(P('M-120 -70 H' + (x - 34) + ' V-92 H' + (x + 34) + ' V-70 H120 V80 H-120 Z', f)) + '<path d="M-120 -70 H' + (x - 34) + ' V-92 H' + (x + 34) + ' V-70 H120 V80 H-120 Z" fill="none" stroke="#E5DFD0" stroke-width="1.5"/>' + T(x, -73, tab, 15) + '<text x="' + (right ? 98 : -98) + '" y="-34" text-anchor="' + (right ? 'end' : 'start') + '" font-size="23" font-weight="700" fill="' + NAVY + '">' + t + '</text>' + S('M-98 -20 H98', RUST, 2) + lines(-98, -2, 196, 5, 15); };
      return floor(320, 310, 250) + at(158, 176, card('Bias', 'B', SUN, -74), 1, -11) + at(484, 176, card('Label', 'L', PALE, 74, true), 1, 10) + mv('ph-hover', at(320, 178, card('Concept Drift', 'C', PAPER, 0), 1.12, -1.5));
    } },
    /* Requirements: the framework, open, with a tab for each of its thirteen areas */
    requirements: { box: '0 0 760 330', draw: function () {
      var tabs = '', body = '', tone = [BLUE, RUST, GOLD, '#3F7F8C', NAVY];
      for (var i = 0; i < 7; i++) tabs += R(92, 58 + i * 33, 60, 27, 4, tone[i % 5]) + T(108, 77 + i * 33, 'AI-' + (i + 1), 12, PAPER);
      for (i = 7; i < 13; i++) tabs += R(608, 58 + (i - 7) * 33, 60, 27, 4, tone[i % 5]) + T(651, 77 + (i - 7) * 33, 'AI-' + (i + 1), 12, PAPER);
      for (i = 0; i < 3; i++) { var y = 72 + i * 72; body += R(158, y, 74, 8, 4, NAVY) + lines(158, y + 18, 190, 3, 12) + tick(414, y + 6, 1.4) + R(434, y, 80, 8, 4, NAVY) + lines(408, y + 18, 190, 3, 12); }
      return sky('ph-r', 760, 330, '#7FAFDB', '#EFCFAE', '#F8E6CF') + mv('pp-drift', puff(60, 40, 0.7)) + mv('pp-drift pp-drift-b', puff(684, 34, 0.6)) + P('M0 262 C 200 244 460 274 760 254 V330 H0 Z', '#DCCBA8') +
        tabs + cut(P('M126 34 C210 24 320 26 380 46 C440 26 550 24 634 34 V300 C550 288 440 290 380 310 C320 290 210 288 126 300 Z', NAVY)) + P('M136 40 C220 30 320 32 380 52 C440 32 540 30 624 40 V290 C540 280 440 282 380 300 C320 282 220 280 136 290 Z', PAPER) + P('M380 52 C366 47 352 44 338 42 V288 C354 291 368 295 380 300 Z', '#EFE9DA') + S('M380 52 V300', LINE, 2) + body;
    } },
    /* Updates: the running log, newest first */
    updates: { box: '0 0 560 520', draw: function () {
      var rows = '', hue = [BLUE, GOLD, RUST, GREEN, BLUE]; for (var i = 0; i < 5; i++) rows += C(-108, -118 + i * 62, 11, hue[i]) + R(-78, -128 + i * 62, [116, 92, 128, 84, 110][i], 9, 4, NAVY) + lines(-78, -110 + i * 62, 190, 2, 12);
      var rings = ''; for (i = 0; i < 9; i++) rings += C(-140, -170 + i * 42, 5.5, '#3F7F8C') + S('M-140 ' + (-170 + i * 42) + ' H-166', PAPER, 6);
      return sky('ph-u', 560, 520, '#5BA3B4', '#94CBD0', '#D6EDEA') + mv('pp-drift', puff(96, 74, 0.8)) + P('M0 440 H560 V520 H0 Z', WOOD) + P('M0 440 H560 V452 H0 Z', '#C39B6B') +
        at(284, 252, cut(R(-160, -200, 312, 400, 10, NAVY)) + sheet(288, 380, CREAM) + at(6, 4, sheet(284, 376)) + '<path d="M-108 -104 V118" stroke="' + LINE + '" stroke-width="3"/>' + mv('ph-new', C(-108, -118, 11, SUN)) + rows.replace(C(-108, -118, 11, BLUE), '') + rings, 1, -4) +
        mv('ph-write', at(446, 176, cut(P('M0 0 L18 -40 L104 -190 L132 -174 L46 -24 Z', RUST)) + P('M0 0 L18 -40 L46 -24 Z', CREAM) + P('M0 0 L7 -15 L16 -10 Z', NAVY) + P('M94 -172 L104 -190 L132 -174 L122 -156 Z', SUN), 1, 0));
    } },
    /* Position: a person keeps a hand on the switch */
    position: { box: '0 0 760 330', draw: function () {
      var robot = cut(R(-3, -128, 6, 24, 2, NAVY) + C(0, -132, 8, SUN) + R(-48, -106, 96, 68, 17, PAPER) + R(-40, -32, 80, 72, 14, BLUE) + R(-60, -26, 16, 52, 8, PAPER) + R(44, -26, 16, 52, 8, PAPER) + R(-28, 40, 18, 26, 4, NAVY) + R(10, 40, 18, 26, 4, NAVY)) + R(-35, -90, 70, 34, 15, NAVY) + mv('ph-eyes', C(-15, -73, 7, SUN) + C(15, -73, 7, SUN)) + S('M-14 4 H14', PALE, 5);
      var man = cut(R(-22, 52, 18, 70, 4, NAVY) + R(6, 52, 18, 70, 4, NAVY) + P('M-34 60 V-8 C-34 -32 -18 -40 0 -40 C18 -40 34 -32 34 -8 V60 Z', RUST) + C(0, -68, 26, '#8A5A3C')) + P('M-27 -68 C-28 -92 -12 -100 2 -100 C18 -100 30 -88 26 -68 C18 -78 -14 -82 -27 -68 Z', '#111C2E');
      return sky('ph-p', 760, 330, '#1F3E7C', '#3F6BB0', '#93B4DF') + mv('pp-drift', puff(120, 60, 0.7) + puff(640, 48, 0.6)) + P('M0 262 C 200 240 460 276 760 250 V330 H0 Z', '#D8D2C6') + P('M0 288 C 240 276 520 298 760 282 V330 H0 Z', '#E9E3D6') +
        S('M408 282 C 450 312 494 306 530 270', NAVY, 6) + at(566, 220, robot) + at(236, 172, man) +
        cut(R(324, 122, 92, 170, 9, PAPER)) + R(336, 134, 68, 84, 5, NAVY) + S('M350 144 V208 M390 144 V208', PALE, 4) + mv('ph-lever', S('M350 184 H390', SUN, 10) + S('M370 184 V160', SUN, 9)) + C(370, 246, 10, GREEN) + R(346, 268, 48, 6, 3, LINE) +
        cut(P('M258 142 C284 156 306 160 340 154 L344 172 C306 182 272 178 246 164 Z', RUST) + C(350, 162, 12, '#8A5A3C'));
    } }
  };
  var scene = SCENES[hero.getAttribute('data-scene')];

  var svg;
  if (scene) {
    svg = '<svg viewBox="' + scene.box + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + scene.draw() + '</svg>';
  } else {
  var seed = 0, key = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  for (var i = 0; i < key.length; i++) seed = (seed * 31 + key.charCodeAt(i)) >>> 0;
  function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }

  function cloud(x, y, s) {
    var parts = function (dx, dy, fill) {
      return '<g fill="' + fill + '">' +
        '<circle cx="' + (x + dx - 30 * s) + '" cy="' + (y + dy + 3 * s) + '" r="' + 17 * s + '"/>' +
        '<circle cx="' + (x + dx - 4 * s) + '" cy="' + (y + dy) + '" r="' + 25 * s + '"/>' +
        '<circle cx="' + (x + dx + 21 * s) + '" cy="' + (y + dy) + '" r="' + 25 * s + '"/>' +
        '<circle cx="' + (x + dx + 44 * s) + '" cy="' + (y + dy + 3 * s) + '" r="' + 17 * s + '"/>' +
        '<rect x="' + (x + dx - 40 * s) + '" y="' + (y + dy + 6 * s) + '" width="' + 96 * s + '" height="' + 14 * s + '" rx="' + 7 * s + '"/></g>';
    };
    return parts(4 * s, 5 * s, 'rgba(30,70,130,.16)') + parts(0, 0, '#FBFAF6');
  }

  var clouds = "", n = 6;
  for (var c = 0; c < n; c++) {
    var x = 60 + (c + rnd() * 0.7) * (1100 / n), y = 40 + rnd() * 110, s = 0.8 + rnd() * 0.7;
    clouds += '<g class="pp-drift' + (c % 2 ? ' pp-drift-b' : '') + '">' + cloud(x, y, s) + '</g>';
  }

  /* An original SCL rocket: cream body, navy nose and fins, a gold band, a porthole of sky. It rises slowly
     from behind the dunes, leaves a few puffs of cloud, and climbs out of the top of the band; then the sky is
     empty for a while before the next one. Pause stops it where it is; reduced motion shows it resting. */
  var rocket = '';
  {
    var rx = 250 + Math.round(rnd() * 120);
    var body = 'M0 -40 C 14 -28 15 -4 12 22 L -12 22 C -15 -4 -14 -28 0 -40 Z';
    var finL = 'M-11.5 4 C -21 10 -24 22 -23 33 L -11 23 Z', finR = 'M11.5 4 C 21 10 24 22 23 33 L 11 23 Z';
    var puffs = '';
    for (var k = 0; k < 5; k++) puffs += '<circle class="pp-rk-puff" style="animation-delay:' + (-k * 0.64) + 's" cx="0" cy="40" r="8" fill="#FBFAF6"/>';
    rocket = '<g transform="translate(' + rx + ' 0)"><g class="pp-rk">' +
      '<g transform="scale(1.3)"><g class="pp-rk-in">' + puffs +
      '<g class="pp-rk-flame"><path d="M-6.5 26 C -6 37 -1.5 44 0 52 C 1.5 44 6 37 6.5 26 Z" fill="#DCB34B"/><path d="M-3.5 26 C -3 33 -1 37 0 42 C 1 37 3 33 3.5 26 Z" fill="#F2D68C"/></g>' +
      '<g transform="translate(4 5)" fill="rgba(30,70,130,.16)"><path d="' + body + '"/><path d="' + finL + '"/><path d="' + finR + '"/></g>' +
      '<path d="' + finL + '" fill="#0C2242"/><path d="' + finR + '" fill="#0C2242"/>' +
      '<rect x="-7.5" y="21" width="15" height="6" rx="1.5" fill="#33475F"/>' +
      '<path d="' + body + '" fill="#FBFAF6"/>' +
      '<path d="M0 -40 C 7.5 -33.5 10.6 -26 12 -19 L -12 -19 C -10.6 -26 -7.5 -33.5 0 -40 Z" fill="#0C2242"/>' +
      '<path d="M-13.2 9 H 13.2 L 13 13.5 H -13 Z" fill="#DCB34B"/>' +
      '<rect x="-1.2" y="12" width="2.4" height="21" rx="1.2" fill="#0C2242"/>' +
      '<circle cx="0" cy="-5" r="6" fill="#0C2242"/><circle cx="0" cy="-5" r="4" fill="#8EC2EC"/><circle cx="-1.4" cy="-6.6" r="1.2" fill="#FBFAF6"/>' +
      '</g></g></g></g>';
  }
  var d1 = 190 + rnd() * 20, d2 = 205 + rnd() * 20;
  svg = '<svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="pp-sky-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E9FDB"/><stop offset=".65" stop-color="#8EC2EC"/><stop offset="1" stop-color="#CBE5F6"/></linearGradient></defs>' +
    '<rect width="1200" height="260" fill="url(#pp-sky-g)"/>' + clouds + rocket +
    '<path d="M0 ' + d1 + ' C 260 ' + (d1 - 22) + ' 520 ' + (d1 + 18) + ' 780 ' + (d1 - 6) + ' S 1100 ' + (d1 - 20) + ' 1200 ' + (d1 - 4) + ' V260 H0 Z" fill="#E9DFC8"/>' +
    '<path d="M0 ' + d2 + ' C 300 ' + (d2 + 14) + ' 560 ' + (d2 - 16) + ' 860 ' + (d2 + 6) + ' S 1120 ' + (d2 + 10) + ' 1200 ' + (d2 - 2) + ' V260 H0 Z" fill="#F1EADB"/>' +
    '</svg>';
  }

  var fig = document.createElement('figure');
  fig.className = 'pp-sky';
  if (scene) { var box = scene.box.split(' '); fig.style.aspectRatio = box[2] + ' / ' + box[3]; }
  fig.innerHTML = svg +
    '<button class="pp-sky-pause" type="button" aria-label="Pause the animation">' +
    '<svg class="i-pause" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2.5" width="2.6" height="9" rx="0.8" fill="currentColor"/><rect x="8.4" y="2.5" width="2.6" height="9" rx="0.8" fill="currentColor"/></svg>' +
    '<svg class="i-play" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L4.9 2.1a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>' +
    '</button>';
  var btn = fig.querySelector('.pp-sky-pause');
  btn.addEventListener('click', function () {
    var p = fig.classList.toggle('is-paused');
    btn.setAttribute('aria-label', p ? 'Play the animation' : 'Pause the animation');
  });
  hero.appendChild(fig);
})();
