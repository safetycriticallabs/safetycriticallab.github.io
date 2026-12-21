/* PAGE SKY. The short paper sky under the opening of every page but the homepage: the homepage picture's sky,
   clouds and sand, without its papers. Placed after .inner-hero-inner; the clouds drift slowly, a near-invisible
   button at the lower right pauses them, and reduced motion holds them still (paper.css). The cloud layout is
   seeded by the page's address, so each page has its own sky and keeps it on every visit. Decoration only:
   hidden from assistive technology, and nothing is lost without scripts. */
(function () {
  var hero = document.querySelector('.inner-hero, [data-pp-sky]');
  if (!hero || hero.querySelector(".pp-sky") || document.body.hasAttribute("data-pp-nosky")) return;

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
  var svg = '<svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="pp-sky-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E9FDB"/><stop offset=".65" stop-color="#8EC2EC"/><stop offset="1" stop-color="#CBE5F6"/></linearGradient></defs>' +
    '<rect width="1200" height="260" fill="url(#pp-sky-g)"/>' + clouds + rocket +
    '<path d="M0 ' + d1 + ' C 260 ' + (d1 - 22) + ' 520 ' + (d1 + 18) + ' 780 ' + (d1 - 6) + ' S 1100 ' + (d1 - 20) + ' 1200 ' + (d1 - 4) + ' V260 H0 Z" fill="#E9DFC8"/>' +
    '<path d="M0 ' + d2 + ' C 300 ' + (d2 + 14) + ' 560 ' + (d2 - 16) + ' 860 ' + (d2 + 6) + ' S 1120 ' + (d2 + 10) + ' 1200 ' + (d2 - 2) + ' V260 H0 Z" fill="#F1EADB"/>' +
    '</svg>';

  var fig = document.createElement('figure');
  fig.className = 'pp-sky';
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
