/* ─────────────────────────────────────────────────────────────
   Shared site-nav behavior: the mobile menu, the menus under the
   four doors, and the wordmark scroll-collapse (full "SAFETY CRITICAL
   LABS" to "SCL" past 40px). Loaded on every page so the header
   behaves identically everywhere. Pair with the shared shell CSS in
   styles.css (THE BAR). The header's markup is written by
   stamp_shell.py. Pages must NOT also bind these inline (that would
   double-fire the toggles).
   ───────────────────────────────────────────────────────────── */
(function () {
  /* Mobile hamburger menu */
  var ham = document.querySelector('.gn-hamburger');
  var links = document.querySelector('.gn-links');
  /* One open/close path. While open, the skip link, main and footer are
     inert so Tab stays in the menu (the skip link leads into main, which
     cannot be reached then). */
  function setMenu(open) {
    ham.classList.toggle('open', open);
    links.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    document.querySelectorAll('.skip-link, main, footer').forEach(function (el) {
      if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
    /* Closing the menu also closes any section left open inside it, so it
       is not found expanded when the menu is opened again. */
    if (!open) closeDropdowns();
  }
  function menuOpen() { return !!(ham && ham.classList.contains('open')); }
  if (ham && links) {
    ham.addEventListener('click', function () {
      setMenu(!menuOpen());
    });
    /* A followed link closes the menu (also matters on back/forward cache). */
    links.addEventListener('click', function (e) {
      if (menuOpen() && e.target.closest('a')) setMenu(false);
    });
    /* Resizing to laptop width closes it. */
    var wide = window.matchMedia('(min-width: 881px)');
    var onWide = function () { if (wide.matches && menuOpen()) setMenu(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* Mobile menu CTA: the bar's "Get Certified" pill is hidden at phone
     widths, so clone it in as the menu's last item. Cloned here (one
     shared file) instead of editing every page's nav markup; CSS shows
     .gn-menu-cta-item only inside the ≤880.98px menu. */
  var cta = document.querySelector('.global-nav .gn-cta');
  if (cta && links && !links.querySelector('.gn-cta')) {
    var ctaItem = document.createElement('li');
    ctaItem.className = 'gn-menu-cta-item';
    ctaItem.appendChild(cta.cloneNode(true));
    links.appendChild(ctaItem);
  }

  /* The menus under the four doors. One is open at a time. The open state is
     the class `open` on the door's <li>, and styles.css does the showing: a
     fade on a laptop, a section that opens in place on a phone. aria-expanded
     follows it so a screen reader hears it.

     A menu opens three ways:
       - the pointer rests on a door (a mouse only, laptop widths only);
       - a click or a tap on a door;
       - Enter or Space on a door, which is that same click.
     It closes when the pointer leaves, on a click elsewhere, on Escape, when
     Tab leaves it, and when another door opens. */
  var dds = Array.prototype.slice.call(document.querySelectorAll('.gn-dropdown'));
  var REST = 90;       /* ms the pointer rests on a door before its menu opens */
  var GRACE = 160;     /* ms the pointer may be off a door and its menu before it closes */
  var openTimer = 0, closeTimer = 0, cutTimer = 0;
  var hoverOpened = null;   /* the door the pointer opened, until it is clicked */
  var kbOpened = null;      /* the door whose menu the keyboard holds, until it closes */
  var closedAt = 0;         /* when a menu last closed: it is still fading for a moment after */
  var inertTimers = [];     /* one for each door: the wait until its closed menu is hidden */
  var away = null;          /* what held the focus when the window lost it */
  var pressing = false;     /* a press of the pointer is being delivered */
  /* The state of one door. A closed menu fades for a moment before the
     stylesheet hides it, so it is put out of reach at once (inert): Tab cannot
     land on a link of a menu that has just closed. The attribute comes off
     again once the menu is hidden, and after a second whether it is or not:
     a closed menu that can still be seen by then is seen because the
     stylesheet is off or never arrived, and its links are a plain list that
     has to work. */
  function mark(dd, open) {
    dd.classList.toggle('open', open);
    var t = dd.querySelector('.gn-dropdown-toggle');
    if (t) t.setAttribute('aria-expanded', open ? 'true' : 'false');
    var m = dd.querySelector('.gn-dropdown-menu');
    if (!m) return;
    var i = dds.indexOf(dd), looks = 0;
    clearTimeout(inertTimers[i]);
    if (open) { m.removeAttribute('inert'); return; }
    m.setAttribute('inert', '');
    var letGo = function () {
      var hidden = !m.getClientRects().length || window.getComputedStyle(m).visibility !== 'visible';
      if (hidden || ++looks > 4) m.removeAttribute('inert');
      else inertTimers[i] = setTimeout(letGo, 200);
    };
    inertTimers[i] = setTimeout(letGo, 200);
  }
  function setOpen(dd, open) {
    mark(dd, open);
    if (open) return;
    if (hoverOpened === dd) hoverOpened = null;
    if (kbOpened === dd) kbOpened = null;
    closedAt = Date.now();
  }
  function fading() { return Date.now() - closedAt < 200; }
  function closeDropdowns(except) {
    dds.forEach(function (d) {
      if (d !== except && d.classList.contains('open')) setOpen(d, false);
    });
  }
  /* Going from one open door to the next, the two menus change places at
     once: two panels fading across each other read as a fault. */
  function cut() {
    var nav = document.querySelector('.global-nav');
    if (!nav) return;
    nav.classList.add('gn-cut');
    clearTimeout(cutTimer);
    cutTimer = setTimeout(function () { nav.classList.remove('gn-cut'); }, 80);
  }
  function anyOpen() {
    return dds.some(function (d) { return d.classList.contains('open'); });
  }
  /* True while the keyboard holds this door's menu and its focus is in it.
     The keyboard holds a menu it opened (Enter or Space on the door, in the
     click handler) and a menu its focus came into (the focusin listener
     further down); a focus that a press of the pointer brings into the menu
     ends the hold. Whose focus it is is settled as the focus arrives, by
     whether a press of the pointer is bringing it, and the browser is not
     asked afterwards (:focus-visible). Chrome focuses what the pointer
     presses, a door or a link, and shows that focus as the keyboard's once
     a key is pressed (a letter, an arrow or Shift does it; Control, Option
     or Command, alone or held with another key, as a rule does not): asked
     afterwards, a menu would stay open behind the pointer for good. And
     Safari does not show as the keyboard's a focus that was set without a
     key, as a screen reader may set one, though such a focus is to be held
     like the keyboard's. */
  function keyboardInside(dd) {
    var el = document.activeElement;
    return !!el && dd.contains(el) && kbOpened === dd;
  }
  var desktop = window.matchMedia('(min-width: 881px)');
  /* Until this point styles.css opened a menu on its own, under the pointer
     or where the keyboard's focus was (the :not(.gn-js) rules). Take over
     from it: keep open the one menu the visitor is in, write each door's
     state (the markup claims none, since without this script no door can
     report one), then mark the bar so those rules stand down. */
  var bar = document.querySelector('.global-nav');
  if (bar) {
    var first = null;
    if (desktop.matches) {
      var held = document.activeElement, byKey = false;
      try { byKey = !!held && held.matches(':focus-visible'); } catch (err) {}
      dds.forEach(function (dd) {
        if (first || !byKey || !dd.contains(held)) return;
        first = dd;
        /* This script was not there when that focus arrived, and the
           browser's own word for it (:focus-visible, just asked) may have
           been changed by a key pressed since (see keyboardInside). So the
           menu is held for the keyboard only where the focus would otherwise
           be lost: on a link in the menu, wherever the pointer is. A door
           keeps its focus whatever becomes of its menu. */
        if (!held.classList.contains('gn-dropdown-toggle')) kbOpened = dd;
      });
      dds.forEach(function (dd) {
        try { if (!first && dd.matches(':hover')) { first = dd; hoverOpened = dd; } } catch (err) {}
      });
    }
    dds.forEach(function (dd) { mark(dd, dd === first); });
    bar.classList.add('gn-js');
  }
  dds.forEach(function (dd) {
    var btn = dd.querySelector('.gn-dropdown-toggle');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      clearTimeout(openTimer); clearTimeout(closeTimer);
      var isOpen = dd.classList.contains('open');
      /* The pointer opened it a moment ago and now clicks the door: the
         visitor means "open", so it stays open. The next click closes it.
         Enter and Space arrive as a click that counts no press (detail 0),
         and are taken at their word: they close an open menu. The click is
         the pointer's, so a hold the keyboard has on this menu from this
         door ends with it (its focus came into the menu and went back to
         the door, where a press brings no new focus to end the hold). A
         hold whose focus is on a link of the menu stands. */
      if (isOpen && hoverOpened === dd && e.detail > 0) {
        hoverOpened = null;
        if (kbOpened === dd && document.activeElement === btn) kbOpened = null;
        return;
      }
      /* Another menu is open, or closed a moment ago and is still fading (a
         tap, or Tab then Enter, closes it first): the two change places. */
      if (!isOpen && desktop.matches && (anyOpen() || fading())) cut();
      /* A click that closes this menu while the focus is on one of its links
         (Tab pressed while the button was held down on the door) would leave
         the focus in a menu that is gone: it goes to the door, as at Escape. */
      var lost = isOpen && dd.contains(document.activeElement) && document.activeElement !== btn;
      closeDropdowns(dd);
      setOpen(dd, !isOpen);
      if (lost) btn.focus();
      if (!isOpen && e.detail === 0) kbOpened = dd;
    });
    /* Under the pointer. Touch and pen are left to the click above: a tap
       fires pointerenter too, and opening there would let the click that
       follows close the menu again. */
    dd.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || !desktop.matches) return;
      clearTimeout(closeTimer);
      clearTimeout(openTimer);
      if (dd.classList.contains('open')) return;
      /* The keyboard is inside another open menu: a pointer passing over this
         door does not take that menu away, which would drop the focus. */
      if (dds.some(function (d) { return d !== dd && d.classList.contains('open') && keyboardInside(d); })) return;
      var swap = anyOpen();
      openTimer = setTimeout(function () {
        if (swap) cut();
        closeDropdowns(dd);
        setOpen(dd, true);
        hoverOpened = dd;
      }, swap ? 0 : REST);
    });
    dd.addEventListener('pointerleave', function (e) {
      if (e.pointerType !== 'mouse' || !desktop.matches) return;
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () {
        if (keyboardInside(dd)) return;
        if (dd.classList.contains('open')) setOpen(dd, false);
      }, GRACE);
    });
    /* Laptop: tabbing out of an open menu closes it. */
    dd.addEventListener('focusout', function (e) {
      if (!desktop.matches || !dd.classList.contains('open')) return;
      if (!e.relatedTarget || dd.contains(e.relatedTarget)) return;
      setOpen(dd, false);
    });
  });
  /* Whose focus it is, settled as it arrives (see keyboardInside). A press
     of the pointer moves the focus while the press itself is being delivered
     (a mouse at its pointerdown and mousedown, a finger at the mousedown the
     browser makes of the tap), so a focus that arrives then is the pointer's,
     and one that arrives at any other time is the keyboard's or a screen
     reader's. In an open menu, the keyboard's focus arriving on a link takes
     the hold; the pointer's, on a link or on the door, ends it. A window
     that comes back with the focus where it was has brought nothing. The
     press is over at the next turn of the page's work, and sooner at any
     key: Chrome lets a key that is waiting go ahead of that turn, and the
     focus the key then moves is the keyboard's. */
  var press = function () { pressing = true; setTimeout(function () { pressing = false; }, 0); };
  document.addEventListener('pointerdown', press, true);
  document.addEventListener('mousedown', press, true);
  document.addEventListener('keydown', function () { pressing = false; }, true);
  window.addEventListener('blur', function () { away = document.activeElement; });
  document.addEventListener('focusin', function (e) {
    var back = away;
    away = null;
    if (e.target === back || !desktop.matches) return;
    var dd = e.target.closest ? e.target.closest('.gn-dropdown') : null;
    if (!dd || !dd.classList.contains('open')) return;
    if (pressing) { if (kbOpened === dd) kbOpened = null; }
    else if (!e.target.classList.contains('gn-dropdown-toggle')) kbOpened = dd;
  });
  document.addEventListener('click', function (e) {
    /* A page chosen from a menu: the menu goes at once, so it is not carried,
       half faded, into the journey to that page. */
    var t = e.target;
    if (t && t.closest && t.closest('.gn-dropdown-menu a')) cut();
    closeDropdowns();
  });
  /* A tap on the page beside an open menu closes it. Safari on a tablet
     sends no click for a tap on plain text, so the press itself is heard. */
  document.addEventListener('pointerdown', function (e) {
    if (!desktop.matches || !anyOpen()) return;
    if (bar && e.target && bar.contains(e.target)) return;
    closeDropdowns();
  });
  /* Leaving for another page: nothing of a menu, open or still fading, is
     carried into the picture the browser takes of this page for the journey
     to the next, and no menu the pointer was about to open is left waiting
     to open when the visitor comes back to this page. */
  var leaving = function () { clearTimeout(openTimer); clearTimeout(closeTimer); cut(); closeDropdowns(); };
  window.addEventListener('pageswap', leaving);
  window.addEventListener('pagehide', leaving);
  /* Crossing between the laptop bar and the phone sheet (a window resized, a
     tablet turned) starts clean: no menu is carried open into the other. */
  var onLayout = function () { clearTimeout(openTimer); clearTimeout(closeTimer); closeDropdowns(); };
  if (desktop.addEventListener) desktop.addEventListener('change', onLayout);
  else if (desktop.addListener) desktop.addListener(onLayout);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (menuOpen()) {
      setMenu(false);
      ham.focus();
      return;
    }
    var open = document.querySelector('.gn-dropdown.open');
    if (!open) return;
    /* Focus goes back to the door only if it was inside the menu: a visitor
       using the pointer should not be handed a focus ring. */
    var inside = open.contains(document.activeElement);
    var t = open.querySelector('.gn-dropdown-toggle');
    clearTimeout(openTimer); clearTimeout(closeTimer);
    closeDropdowns();
    if (inside && t) t.focus();
  });

  /* The Ask SCL button names itself in a tooltip only where it is a magnifier
     alone. Where its name is written on it (1000px and wider, styles.css) a
     tooltip would only say it twice. */
  var ask = document.querySelector('.global-nav-inner > .gn-search');
  if (ask && window.matchMedia) {
    var words = window.matchMedia('(min-width: 1000px)');
    var askName = ask.getAttribute('title') || ask.getAttribute('aria-label') || '';
    var nameAsk = function () {
      if (words.matches) ask.removeAttribute('title'); else ask.setAttribute('title', askName);
    };
    nameAsk();
    if (words.addEventListener) words.addEventListener('change', nameAsk);
    else if (words.addListener) words.addListener(nameAsk);
  }

  /* Wordmark scroll-collapse: full name at top, "SCL" past 40px */
  var nav = document.querySelector('.global-nav');
  if (nav) {
    var THRESHOLD = 40, compact = false;
    var update = function () {
      var should = window.scrollY > THRESHOLD;
      if (should !== compact) { compact = should; nav.classList.toggle('gn-compact', compact); }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
})();
