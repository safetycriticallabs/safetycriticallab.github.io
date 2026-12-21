#!/usr/bin/env python3
"""The site header and the site footer, each written once.

Every page carries the header as real markup, so that it is there without
scripts and at first paint (the home page's journey into the framework page
names the bar as it leaves). This file holds that markup once and writes it
into every page that has a header. The footer is held and written the same
way: a page that has the header has the footer, and the footer is the same
on every page.

    python3 stamp_shell.py            write the header and the footer into every page
    python3 stamp_shell.py --check    change nothing; exit 1 if a page differs

Either command stops with an error, and writes nothing, if a page's header is
one it cannot recognize (its opening tag written another way; its own closing
tag missing, written another way, or not standing right after the header's
last </div>; a comment, a script, a style or a template written inside it);
if a page holds more than one header, holds markup of the header outside its
header, or holds its header where a browser will not show it (after a comment,
a template, a script, a style, a noscript or the like that is opened and not
closed); if, outside its header, a page's <nav> and </nav> do not pair (one
written in a comment or a script counts); if a page with a header is saved
with CRLF line ends; if a page is not UTF-8, or a page that is to be written
cannot be written; or if a link in the header or the footer that begins with /
leads to no page or file beside this file. The footer is held to the same: a
page with a header must hold one footer, opened <footer class="site-footer" and
closed </footer> right after its last </div>, where a browser will show it,
with no comment, script, style or template written inside it and none of its
markup standing outside it; and a page without a header must hold no footer.
Anything else on the command line prints these lines and writes nothing.

To change a door, a label or a link: change it HERE, run the first command and
read the diff. Never edit the header or the footer inside a page: the next run
writes over it.

The footer's lists follow the header's doors: each list takes its heading and
its first links from DOORS, so a label changed there changes in both places.
What only the footer carries (the scheme documents, the list for Ask SCL, the
legal links, our accounts, the line under the mark, the copyright's year) is
in the block THE FOOTER below. The year is written by hand: change YEAR at the
new year and run the first command.

The three generated pages (questions, requirements, glossary) take their header
from nav_html() and their footer from footer_html() below, so a regeneration
agrees with what this file writes.

What this file marks on its own, from the page's file name:
  - the link of the page being read: class="active" and aria-current="page"
  - the door that holds that link: class has-active on its button
  - on /search, the Ask SCL button
A page that is in no menu (the home page, the legal pages) marks nothing.

A door's button carries no aria-expanded here. nav.js writes it as it starts:
without that script no door can report whether its menu is showing.

Styles are in styles.css (THE BAR, THE FOOTER) and behavior is in nav.js and,
for the privacy choices, footer.js, which finds its link by class footer-choices.
"""
import html
import os
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent

# The four doors, in order, and the links under each. A link is (address, label).
# The labels are the names these pages carry on the site today.
DOORS = [
    ("Standards", [
        ("/architecture", "Architecture"),
        ("/requirements", "Requirements"),
        ("/glossary", "Glossary"),
        ("/documents", "Documents"),
        ("/evidence", "Evidence"),
    ]),
    ("Certification", [
        ("/process", "Process"),
        ("/assess", "Assess"),
        ("/verify", "Verify"),
        ("/deliverables", "What SCL issues"),
        ("/mark", "The SCL mark"),
    ]),
    ("Company", [
        ("/position", "Position"),
        ("/expertise", "Expertise"),
        ("/markets", "Markets"),
        ("/contact", "Contact"),
    ]),
    ("News", [
        ("/news", "News"),
        ("/updates", "Updates"),
        ("/subscribe", "Subscribe"),
    ]),
]

ASK = ("/search", "Ask SCL")
CTA = ("/contact", "Get Certified")

NAV_RE = re.compile(r'<nav class="global-nav".*?</nav>', re.S)
# A header written any other way (its attributes in another order, other quotes,
# a class added, its tag in capitals). This file cannot rewrite one, and must
# not pass over it.
LOOSE_RE = re.compile(r'<nav\b[^>]*\bglobal-nav\b', re.I)
# Markup that belongs to the header alone, in the letters this file writes it.
# Found outside the header, the page holds the rest of an older header: a stray
# </nav> inside the header (in a comment, say) ends the match early and the
# remainder would be left standing in the page.
HEADER_ONLY = ('class="gn-links"', 'class="gn-hamburger"', 'class="gn-dropdown-menu"', 'class="gn-wordmark"',
               'class="gn-search"', 'class="gn-search active"', 'class="gn-search-icon"', 'class="gn-search-text"')
# What no header holds. Found inside the match, either the header's own closing
# tag is missing or written another way (</NAV>, </nav >) and the match has run
# on to a </nav> further down the page, where to write it would be to take out
# the page between the two; or something was written into the header by hand.
# A comment, a script, a style and a template count because the </nav> the match
# ends on may stand inside one.
PAST_RE = re.compile(r'<nav[\s>]|</nav|<main[\s>]|<footer[\s>]|</body|<script|<style|<template|<!--', re.I)
# How every header written here ends. A match that ends another way has run on
# to a </nav> that is not the header's own: one in an attribute's value, in a
# textarea, in the page's text.
END_RE = re.compile(r'</div>\s*</nav>\Z')
# What can stand open before a header and keep a browser from showing it as the
# page's header: inside one of these it is text, or nothing at all.
HIDERS = ("template", "noscript", "script", "style", "textarea", "xmp", "title", "iframe", "noembed", "noframes")
# A whole comment, or a whole element whose content is text and not markup. A
# <!-- written inside one of these opens nothing.
WHOLE_RE = re.compile(r'<!--(?:-?>|.*?--!?>)|<(script|style|textarea|title)\b.*?</\1\s*>', re.S | re.I)

# ── THE FOOTER ──────────────────────────────────────────────────────────────
# The mark, and the line under it that says who and what we are, in the words
# of our seal.
MARK = "SCL"
NAME = "Safety Critical Labs"
WHAT = "AI Safety Research and Certification Authority"
# The copyright's year. Change it here at the new year and run this file.
YEAR = "2026"
# The lists are the header's four doors, each under its own name with its own
# links, in the header's order. These are the links that only the footer adds,
# after a door's own. A name here that is no door stops the run.
FOOT_MORE = {
    "Certification": [
        ("/certificate-template", "Certificate template"),
        ("/impartiality", "Impartiality"),
        ("/accreditation", "Accreditation"),
        ("/complaints", "Complaints and appeals"),
    ],
}
# Ask SCL is a button in the header and a list here: its own link, then these.
# The list stands after the door named in ASK_AFTER.
ASK_MORE = [("/questions", "All questions answered")]
ASK_AFTER = "Certification"
# The row at the foot: the legal links, then the privacy choices, which
# footer.js opens as a dialog (it is a plain link to its address without).
LEGAL = [("/terms", "Terms"), ("/privacy", "Privacy"), ("/disclaimer", "Disclaimer")]
CHOICES = ("/privacy", "Your privacy choices")
# Our accounts: (address, name, the path of its icon on a 24 by 24 field).
ACCOUNTS = [
    ("https://www.linkedin.com/company/safety-critical-labs/", "LinkedIn",
     "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05"
     "c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 "
     "0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45"
     "c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z"),
    ("https://github.com/safetycriticallabs", "GitHub",
     "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 "
     "1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2"
     "-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 "
     "1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"),
]

FOOT_RE = re.compile(r'<footer class="site-footer".*?</footer>', re.S)
# A footer written any other way. This file cannot rewrite one, and must not
# pass over it.
FOOT_LOOSE_RE = re.compile(r'<footer\b[^>]*\bsite-footer\b', re.I)
# Markup of the footer: every class this file writes inside it begins footer-.
# Found outside the footer, the page holds the rest of an older footer (a stray
# </footer> inside it ends the match early), or a second one. The word must
# begin footer-: a class that only holds it, cert-footer-note say, is the
# page's own and is let be.
FOOT_ONLY_RE = re.compile(r'class="(?:[^"]*\s)?footer-[\w-]*')
# What no footer holds. Found inside the match, the footer's own closing tag is
# missing or written another way and the match has run on down the page, or
# something was written into the footer by hand.
FOOT_PAST_RE = re.compile(r'<footer[\s>]|</footer|<main[\s>]|</main|<header[\s>]|</body|<script|<style|<template|<!--', re.I)
# How every footer written here ends.
FOOT_END_RE = re.compile(r'</div>\s*</footer>\Z')


def nav_html(page):
    """The header for one page. `page` is the file name without .html."""
    here = "/" if page == "index" else "/" + page
    out = [
        '<nav class="global-nav" aria-label="Site">',
        '  <div class="global-nav-inner">',
        '    <a href="/" class="gn-wordmark" aria-label="Safety Critical Labs">',
        '      <span class="gn-text gn-text-full"><em>Safety Critical</em> Labs</span>'
        '<span class="gn-text gn-text-abbr" aria-hidden="true">SCL</span>',
        '    </a>',
        '    <button class="gn-hamburger" aria-label="Menu" aria-expanded="false">',
        '      <span></span><span></span><span></span>',
        '    </button>',
        '    <ul class="gn-links">',
    ]
    for door, links in DOORS:
        held = any(href == here for href, _ in links)
        name = html.escape(door, quote=True)
        out += [
            '      <li class="gn-dropdown">',
            # A plain button that shows and hides a list of links. It claims no menu
            # (no aria-haspopup): a screen reader would then promise arrow keys.
            # The label is written twice, once to be read and once as data-label,
            # from which styles.css reserves the width of the label in the heavier
            # weight: the door of the page being read is set heavier, and without
            # the reserve every door would move sideways from page to page.
            f'        <button class="gn-dropdown-toggle{" has-active" if held else ""}" type="button">'
            f'<span class="gn-lbl" data-label="{name}">{name}</span> '
            '<span class="gn-dropdown-arrow" aria-hidden="true"></span></button>',
            '        <ul class="gn-dropdown-menu">',
        ]
        for href, label in links:
            mark = ' class="active" aria-current="page"' if href == here else ""
            out.append(f'          <li><a href="{html.escape(href, quote=True)}"{mark}>{html.escape(label)}</a></li>')
        out += ['        </ul>', '      </li>']
    asking = here == ASK[0]
    current = ' aria-current="page"' if asking else ""
    ask_href, ask = html.escape(ASK[0], quote=True), html.escape(ASK[1], quote=True)
    cta_href, cta = html.escape(CTA[0], quote=True), html.escape(CTA[1], quote=True)
    out += [
        '    </ul>',
        f'    <a href="{ask_href}" class="gn-search{" active" if asking else ""}" aria-label="{ask}" '
        f'title="{ask}"{current}>',
        '      <svg class="gn-search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">',
        '        <circle cx="11" cy="11" r="7"/>',
        '        <line x1="21" y1="21" x2="16.65" y2="16.65"/>',
        '      </svg>',
        f'      <span class="gn-search-text">{ask}</span>',
        '    </a>',
        f'    <a href="{cta_href}" class="gn-cta">{cta}</a>',
        '  </div>',
        '</nav>',
    ]
    return "\n".join(out)


def _doors_fit():
    """Stop the run if the footer is hung on a door the header does not have:
    its links would be left out of the footer without a word. Asked wherever
    the footer is written, so a page generator is stopped as this file is."""
    doors = [door for door, _ in DOORS]
    lost = list(dict.fromkeys(name for name in list(FOOT_MORE) + [ASK_AFTER] if name not in doors))
    if lost:
        sys.exit(f"stamp_shell.py: the footer adds links to, or stands Ask SCL after, {', '.join(lost)}, and the "
                 f"header has no door of that name (its doors are {', '.join(doors)}). Change FOOT_MORE or ASK_AFTER")


def foot_lists():
    """The footer's lists, in order: (heading, links). The header's doors, with
    what the footer adds to each, and the list for Ask SCL after its door."""
    _doors_fit()
    lists = []
    for door, links in DOORS:
        lists.append((door, list(links) + FOOT_MORE.get(door, [])))
        if door == ASK_AFTER:
            lists.append((ASK[1], [ASK] + ASK_MORE))
    return lists


def footer_html():
    """The footer. It is the same on every page, so it takes no page."""
    esc = lambda text: html.escape(text, quote=True)
    out = [
        '<footer class="site-footer">',
        '  <div class="footer-inner">',
        '    <div class="footer-top">',
        '      <div class="footer-brand">',
        # The mark is a picture of the name: the line under it is what is read.
        f'        <div class="footer-logo" aria-hidden="true">{esc(MARK)}</div>',
        # Two paragraphs: on one line the name and what we are read as one
        # name, to a screen reader and wherever no stylesheet is read.
        '        <div class="footer-line">',
        f'          <p class="footer-name">{esc(NAME)}</p>',
        f'          <p class="footer-what">{esc(WHAT)}</p>',
        '        </div>',
        '      </div>',
        '      <nav class="footer-cols" aria-label="Footer">',
    ]
    for heading, links in foot_lists():
        # A list is named by the words above it. They are a paragraph and not a
        # heading: a heading here would be written into the outline of every page.
        mark = "footer-" + re.sub(r"[^a-z0-9]+", "-", heading.lower()).strip("-")
        out += [
            '        <div class="footer-col">',
            f'          <p class="footer-col-label" id="{mark}">{esc(heading)}</p>',
            f'          <ul class="footer-col-group" aria-labelledby="{mark}">',
        ]
        out += [f'            <li><a href="{esc(href)}">{esc(label)}</a></li>' for href, label in links]
        out += ['          </ul>', '        </div>']
    out += [
        '      </nav>',
        '    </div>',
        '    <div class="footer-foot">',
        f'      <p class="footer-copyright">&copy; {esc(YEAR)} {esc(NAME)}</p>',
        '      <ul class="footer-legal">',
    ]
    out += [f'        <li><a href="{esc(href)}">{esc(label)}</a></li>' for href, label in LEGAL]
    out += [
        f'        <li><a class="footer-choices" href="{esc(CHOICES[0])}">{esc(CHOICES[1])}</a></li>',
        '      </ul>',
        '      <ul class="footer-social">',
    ]
    for href, name, path in ACCOUNTS:
        out += [
            f'        <li><a href="{esc(href)}" target="_blank" rel="noopener" aria-label="{esc(NAME)} on {esc(name)}">',
            '          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'
            f'<path d="{esc(path)}"/></svg>',
            '        </a></li>',
        ]
    out += [
        '      </ul>',
        '    </div>',
        '  </div>',
        '</footer>',
    ]
    return "\n".join(out)


def _beside(parts):
    """True if this file stands beside this script, in exactly these letters.

    A Mac's disk takes Evidence.html for evidence.html. GitHub Pages does not.
    A symbolic link does not count either: GitHub Pages builds the site with
    Jekyll in safe mode, which is documented to leave symbolic links out.
    """
    at = HERE
    for part in parts:
        if not at.is_dir() or part not in {entry.name for entry in at.iterdir()}:
            return False
        at = at / part
        if at.is_symlink():
            return False
    return at.is_file()


def dead_links():
    """The addresses in the header and the footer that lead to no page or file beside this file.

    Only an address on this site is looked at: one that begins with a single /.
    It is read as GitHub Pages reads it. /name is the file of that name, or
    name.html, or name/index.html; /name/ is name/index.html; / is index.html;
    and what follows a ? or a # is no part of the name. Spaces around the
    address are dropped, as a browser drops them. Otherwise the address is taken
    letter for letter: a ./, a ../ or a percent sign in it is not worked out,
    and an address written with one is called dead.
    """
    hrefs = ["/"] + [href for _, links in DOORS for href, _ in links] + [ASK[0], CTA[0]]
    hrefs += [href for _, links in foot_lists() for href, _ in links] + [href for href, _ in LEGAL] + [CHOICES[0]]
    dead = set()
    for href in hrefs:
        href = href.strip()
        if not href.startswith("/") or href.startswith("//"):
            continue
        path = re.split(r"[?#]", href, maxsplit=1)[0]
        parts = [part for part in path.split("/") if part]
        if path.endswith("/"):
            alive = _beside(parts + ["index.html"])
        elif path.endswith(".html"):
            alive = _beside(parts)
        else:
            alive = (_beside(parts) or _beside(parts[:-1] + [parts[-1] + ".html"])
                     or _beside(parts + ["index.html"]))
        if not alive:
            dead.add(href)
    return sorted(dead)


def pages():
    """Every page at the root that carries the header."""
    found = []
    for path in sorted(entry for entry in HERE.glob("*.html") if entry.is_file()):
        raw = path.read_bytes()
        try:
            text = raw.decode("utf-8")
        except UnicodeDecodeError:
            sys.exit(f"stamp_shell.py: {path.name} is not UTF-8; pages are read and written as UTF-8")
        count = len(NAV_RE.findall(text))
        loose = len(LOOSE_RE.findall(text))
        if count > 1 or loose > 1:
            sys.exit(f"stamp_shell.py: {path.name} holds {max(count, loose)} headers; it must hold one")
        if loose == 1 and count == 0:
            sys.exit(f"stamp_shell.py: {path.name} has a header this file cannot rewrite. "
                     'Its opening tag must begin <nav class="global-nav" and it must end </nav>')
        if count == 0:
            # No header to write. But the pieces of one with no opening tag are
            # a header that lost its first line, not a page without a header.
            orphan = [mark for mark in HEADER_ONLY if mark in text]
            if orphan:
                sys.exit(f"stamp_shell.py: {path.name} holds markup of the header ({', '.join(orphan)}) "
                         'and no opening tag <nav class="global-nav". Mend the page by hand')
            if FOOT_LOOSE_RE.search(text) or FOOT_ONLY_RE.search(text):
                sys.exit(f"stamp_shell.py: {path.name} holds the footer, or markup of it, and no header. "
                         "A page carries both or neither. Mend the page by hand")
            continue
        match = NAV_RE.search(text)
        # Is the header where a browser will show it? What stands before it is
        # read with every whole comment, script, style, textarea and title
        # taken out; an opening then left without its closing holds the header.
        before = WHOLE_RE.sub("", text[:match.start()])
        inside = ["<!--"] if "<!--" in before else []
        inside += [f"<{tag}>" for tag in HIDERS
                   if len(re.findall(rf"<{tag}[\s>/]", before, re.I)) > len(re.findall(rf"</{tag}\s*>", before, re.I))]
        if inside:
            sys.exit(f"stamp_shell.py: before the header in {path.name}, {' and '.join(inside)} is opened and not "
                     "closed, so the header stands inside it and a browser does not show it as the page's header. "
                     "(If the page does show its header, that opening stands where it opens nothing, in an "
                     "attribute's value, say: write it another way.) Mend the page by hand")
        if b"\r\n" in raw:
            sys.exit(f"stamp_shell.py: {path.name} is saved with CRLF line ends; convert it to LF first "
                     "(the header is written with LF, and the page would be left with mixed line ends)")
        rest = text[:match.start()] + text[match.end():]
        stray = [mark for mark in HEADER_ONLY if mark in rest]
        if stray:
            sys.exit(f"stamp_shell.py: {path.name} holds markup of the header outside its header ({', '.join(stray)}). "
                     "A stray </nav> inside the header leaves the rest of the header standing like this; so does a "
                     "second header, or the header's markup quoted in the page's text. Mend the page by hand")
        # Wherever a stray </nav> stood, the header's own </nav> is left over.
        navs = lambda part: (len(re.findall(r"<nav[\s>]", part, re.I)), len(re.findall(r"</nav\s*>", part, re.I)))
        opens, closes = navs(rest)
        unpaired, apart = opens != closes, ""
        if unpaired:
            # The footer's list of links is a <nav> too, so the navs are
            # counted again with every footer this file can rewrite set aside.
            # Where they pair then, the fault is inside the footer. Where
            # markup of the footer is left standing outside it, a stray
            # </footer> has cut the footer short and left its </nav> over.
            # Both are the footer's own check's to name, further down, or a
            # write's to mend.
            outside = FOOT_RE.sub("", rest)
            apart = " and its footer" if outside != rest else ""
            opens, closes = navs(outside)
            unpaired = opens != closes and not FOOT_ONLY_RE.search(outside)
        if unpaired:
            sys.exit(f"stamp_shell.py: outside its header{apart} {path.name} holds {opens} <nav and {closes} </nav>, and "
                     "they must pair. A stray </nav> inside the header leaves the header's own </nav> over like this; "
                     "so does a <nav> or a </nav> written in a comment or a script elsewhere in the page. "
                     "Mend the page by hand")
        # Last, so that a header cut short by a stray </nav> is named as that, above.
        past = PAST_RE.search(match.group(0)[4:-6])
        if past:
            sys.exit(f"stamp_shell.py: the header in {path.name} holds {past.group(0)!r}, which the header written here "
                     "never does. Either its own closing tag is missing or written another way (it must be </nav>) and "
                     "it runs on to a </nav> further down the page, or something was written into it by hand. "
                     "Mend the page by hand")
        if not END_RE.search(match.group(0)):
            sys.exit(f"stamp_shell.py: the header in {path.name} does not end </div> and then </nav>, as the header "
                     "written here does. Its own closing tag is missing or written another way and it runs on to a "
                     "</nav> further down the page, or its end was changed by hand. Mend the page by hand")
        _footer_fit(path, text)
        found.append((path, text))
    if not found:
        sys.exit("stamp_shell.py: no page with a header was found beside this file")
    return found


def _footer_fit(path, text):
    """Stop the run unless this page, which has a header, holds one footer that
    this file can rewrite, standing where a browser will show it."""
    count = len(FOOT_RE.findall(text))
    loose = len(FOOT_LOOSE_RE.findall(text))
    if count > 1 or loose > 1:
        sys.exit(f"stamp_shell.py: {path.name} holds {max(count, loose)} footers; it must hold one")
    if loose == 1 and count == 0:
        sys.exit(f"stamp_shell.py: {path.name} has a footer this file cannot rewrite. "
                 'Its opening tag must begin <footer class="site-footer" and it must end </footer>')
    if count == 0:
        orphan = FOOT_ONLY_RE.search(text)
        if orphan:
            sys.exit(f"stamp_shell.py: {path.name} holds markup of the footer ({orphan.group(0)}\") "
                     'and no opening tag <footer class="site-footer". Mend the page by hand')
        sys.exit(f"stamp_shell.py: {path.name} has a header and no footer. A page carries both or neither: "
                 'write <footer class="site-footer"></div></footer> where the footer is to stand, after </main>, '
                 "and run this file")
    match = FOOT_RE.search(text)
    before = WHOLE_RE.sub("", text[:match.start()])
    inside = ["<!--"] if "<!--" in before else []
    inside += [f"<{tag}>" for tag in HIDERS
               if len(re.findall(rf"<{tag}[\s>/]", before, re.I)) > len(re.findall(rf"</{tag}\s*>", before, re.I))]
    if inside:
        sys.exit(f"stamp_shell.py: before the footer in {path.name}, {' and '.join(inside)} is opened and not "
                 "closed, so the footer stands inside it and a browser does not show it as the page's footer. "
                 "(If the page does show its footer, that opening stands where it opens nothing, in an "
                 "attribute's value or in a script's text, say: write it another way.) Mend the page by hand")
    rest = text[:match.start()] + text[match.end():]
    stray = FOOT_ONLY_RE.search(rest)
    if stray:
        sys.exit(f"stamp_shell.py: {path.name} holds markup of the footer outside its footer ({stray.group(0)}\"). "
                 "A stray </footer> inside the footer leaves the rest of the footer standing like this; so does a "
                 "second footer, or the footer's markup quoted in the page's text. Mend the page by hand")
    opens, closes = len(re.findall(r"<footer[\s>]", rest, re.I)), len(re.findall(r"</footer\s*>", rest, re.I))
    if opens != closes:
        sys.exit(f"stamp_shell.py: outside its footer {path.name} holds {opens} <footer and {closes} </footer>, and "
                 "they must pair. A stray </footer> inside the footer leaves the footer's own </footer> over like "
                 "this; so does a <footer> or a </footer> written in a comment or a script elsewhere in the page. "
                 "Mend the page by hand")
    past = FOOT_PAST_RE.search(match.group(0)[7:-9])
    if past:
        sys.exit(f"stamp_shell.py: the footer in {path.name} holds {past.group(0)!r}, which the footer written here "
                 "never does. Either its own closing tag is missing or written another way (it must be </footer>) and "
                 "it runs on to a </footer> further down the page, or something was written into it by hand. "
                 "Mend the page by hand")
    if not FOOT_END_RE.search(match.group(0)):
        sys.exit(f"stamp_shell.py: the footer in {path.name} does not end </div> and then </footer>, as the footer "
                 "written here does. Its own closing tag is missing or written another way and it runs on to a "
                 "</footer> further down the page, or its end was changed by hand. Mend the page by hand")


def main(argv):
    if argv not in ([], ["--check"]):
        print(__doc__.strip())
        return 2
    _doors_fit()
    dead = dead_links()
    if dead:
        sys.exit(f"stamp_shell.py: the header or the footer links to {', '.join(dead)}, and no such page or file "
                 "is beside this file")
    check = argv == ["--check"]
    differ, same = [], 0
    footer = footer_html()
    for path, text in pages():
        new = NAV_RE.sub(lambda _m: nav_html(path.stem), text, count=1)
        new = FOOT_RE.sub(lambda _m: footer, new, count=1)
        if new == text:
            same += 1
        else:
            differ.append((path, new))
    names = ", ".join(path.name for path, _ in differ)
    total = same + len(differ)
    if check:
        if differ:
            print(f"stamp_shell.py: {len(differ)} of {total} pages differ from the header and the footer written here: {names}")
            return 1
        print(f"stamp_shell.py: all {total} pages carry the header and the footer written here")
        return 0
    # Every page is looked at before the first is written: one that cannot be
    # written stops the run while the others are still as they were.
    locked = [path.name for path, _ in differ if not os.access(path, os.W_OK)]
    if locked:
        sys.exit(f"stamp_shell.py: {', '.join(locked)} cannot be written (read-only?); nothing was written")
    for path, new in differ:
        path.write_bytes(new.encode("utf-8"))
    print(f"stamp_shell.py: wrote the header and the footer into {len(differ)} of {total} pages ({same} already matched)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
