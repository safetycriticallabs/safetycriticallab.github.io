#!/usr/bin/env python3
"""The site header, written once.

Every page carries the header as real markup, so that it is there without
scripts and at first paint (the home page's journey into the framework page
names the bar as it leaves). This file holds that markup once and writes it
into every page that has a header.

    python3 stamp_shell.py            write the header into every page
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
cannot be written; or if a link in the header that begins with / leads to no
page or file beside this file. Anything else on the command line prints these
lines and writes nothing.

To change a door, a label or a link: change it HERE, run the first command and
read the diff. Never edit the header inside a page: the next run writes over it.

The three generated pages (questions, requirements, glossary) take their header
from nav_html() below, so a regeneration agrees with what this file writes.

What this file marks on its own, from the page's file name:
  - the link of the page being read: class="active" and aria-current="page"
  - the door that holds that link: class has-active on its button
  - on /search, the Ask SCL button
A page that is in no menu (the home page, the legal pages) marks nothing.

A door's button carries no aria-expanded here. nav.js writes it as it starts:
without that script no door can report whether its menu is showing.

Styles are in styles.css (THE BAR) and behavior is in nav.js.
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
        ("/framework", "Framework"),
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
    """The addresses in the header that lead to no page or file beside this file.

    Only an address on this site is looked at: one that begins with a single /.
    It is read as GitHub Pages reads it. /name is the file of that name, or
    name.html, or name/index.html; /name/ is name/index.html; / is index.html;
    and what follows a ? or a # is no part of the name. Spaces around the
    address are dropped, as a browser drops them. Otherwise the address is taken
    letter for letter: a ./, a ../ or a percent sign in it is not worked out,
    and an address written with one is called dead.
    """
    hrefs = ["/"] + [href for _, links in DOORS for href, _ in links] + [ASK[0], CTA[0]]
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
        opens, closes = len(re.findall(r"<nav[\s>]", rest, re.I)), len(re.findall(r"</nav\s*>", rest, re.I))
        if opens != closes:
            sys.exit(f"stamp_shell.py: outside its header {path.name} holds {opens} <nav and {closes} </nav>, and "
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
        found.append((path, text))
    if not found:
        sys.exit("stamp_shell.py: no page with a header was found beside this file")
    return found


def main(argv):
    if argv not in ([], ["--check"]):
        print(__doc__.strip())
        return 2
    dead = dead_links()
    if dead:
        sys.exit(f"stamp_shell.py: the header links to {', '.join(dead)}, and no such page or file is beside this file")
    check = argv == ["--check"]
    differ, same = [], 0
    for path, text in pages():
        new = NAV_RE.sub(lambda _m: nav_html(path.stem), text, count=1)
        if new == text:
            same += 1
        else:
            differ.append((path, new))
    names = ", ".join(path.name for path, _ in differ)
    total = same + len(differ)
    if check:
        if differ:
            print(f"stamp_shell.py: {len(differ)} of {total} pages differ from the header written here: {names}")
            return 1
        print(f"stamp_shell.py: all {total} pages carry the header written here")
        return 0
    # Every page is looked at before the first is written: one that cannot be
    # written stops the run while the others are still as they were.
    locked = [path.name for path, _ in differ if not os.access(path, os.W_OK)]
    if locked:
        sys.exit(f"stamp_shell.py: {', '.join(locked)} cannot be written (read-only?); nothing was written")
    for path, new in differ:
        path.write_bytes(new.encode("utf-8"))
    print(f"stamp_shell.py: wrote the header into {len(differ)} of {total} pages ({same} already matched)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
