// PDF export for Principia Architectonica — dependency-free, offline.
// Builds a real PDF file (not a print dialog) with an embedded outline
// (bookmarks) so reader apps show a navigable Contents. Base-14 fonts only;
// non-WinAnsi glyphs are transliterated (see GLYPH_MAP).
// Called lazily from index.html; never runs at page load.
import { architectonicHTML } from "./epub.js";

var PAGE_W = 595;
var PAGE_H = 842;
var ML = 72;
var MR = 72;
var TOP = 78;
var BOTTOM = 72;
var CW = PAGE_W - ML - MR;

// Characters outside WinAnsi (CP1252) cannot be set in base-14 fonts.
var GLYPH_MAP = {
  "\u03A8": "Psi", "\u03A9": "Omega", "\u03A3": "Sigma", "\u03A6": "Phi",
  "\u0393": "Gamma", "\u0394": "Delta", "\u039B": "Lambda", "\u03A0": "Pi",
  "\u03BA": "kappa", "\u03BD": "nu", "\u03BB": "lambda", "\u03BC": "mu",
  "\u03C3": "sigma", "\u03B3": "gamma", "\u03C1": "rho", "\u03C6": "phi",
  "\u03C9": "omega", "\u03C4": "tau", "\u03B1": "alpha", "\u03B2": "beta",
  "\u03B4": "delta", "\u03B8": "theta", "\u03B5": "epsilon", "\u03C0": "pi",
  "\u2192": "->", "\u2227": "&", "\u227B": ">", "\u2260": "!=",
  "\u22A2": "|-", "\u22A5": "_|_", "\u21D2": "=>", "\u21D4": "<=>",
  "\u2228": "v", "\u2190": "<-", "\u2194": "<->", "\u21C4": "<->",
  "\u21A6": "|->", "\u2200": "A", "\u2203": "E", "\u22A8": "|=",
  "\u2016": "||", "\u2212": "-", "\u2207": "nabla", "\u222B": "int",
  "\u2202": "d", "\u2208": "in", "\u2205": "{}", "\u2229": "&",
  "\u222A": "U", "\u22C3": "U", "\u2286": "<=", "\u2282": "<",
  "\u2265": ">=", "\u221E": "inf", "\u211D": "R", "\u2297": "x",
  "\u2295": "(+)", "\u2218": "o", "\u2245": "~=", "\u25A1": "[]",
  "\u27E8": "<", "\u27E9": ">", "\u2032": "'", "\u22EF": "...",
  "\u25BC": "v", "\u2216": "\\", "\u2074": "^4", "\u207F": "^n", "\u0307": "",
  "\u2081": "_1", "\u2082": "_2", "\u2099": "_n", "\u1D62": "_i", "\u207A": "+",
  "\u2014": "\x97", "\u2013": "\x96", "\u2019": "\x92", "\u201C": "\x93",
  "\u201D": "\x94", "\u2026": "\x85", "\xB7": "\xB7", "\xE9": "\xE9",
  "\u2011": "-", "\u0151": "o", "\u0144": "n"
};

function ascii(s) {
  // Bytes 0x00-0xFF pass through untouched (already valid WinAnsi bytes,
  // including mapped output from an earlier pass — this keeps ascii idempotent).
  // Only characters above 0xFF are transliterated.
  return String(s).replace(/[^\x00-\xFF]/g, function (ch) {
    return Object.prototype.hasOwnProperty.call(GLYPH_MAP, ch) ? GLYPH_MAP[ch] : "?";
  });
}

// PDF literal string, ASCII-only (bytes >= 127 as octal escapes).
function pdfStr(s) {
  s = ascii(s);
  var out = "";
  for (var i = 0; i < s.length; i++) {
    var c = s.charCodeAt(i);
    if (c === 40 || c === 41 || c === 92) out += "\\" + s[i];
    else if (c < 32 || c > 126) {
      var o = c.toString(8);
      while (o.length < 3) o = "0" + o;
      out += "\\" + o;
    } else out += s[i];
  }
  return "(" + out + ")";
}

function textOf(el) {
  return (el.textContent || "").replace(/\s+/g, " ").trim();
}

// Flatten one document's HTML into layout blocks.
function blocksFromHtml(html) {
  var dom = new DOMParser().parseFromString(html, "text/html");
  var blocks = [];
  var head = dom.querySelector(".doc-header");
  if (head) {
    var sub = head.querySelector(".doc-subtitle");
    if (sub) blocks.push({ t: "docsub", text: textOf(sub) });
  }
  var body = dom.querySelector(".doc-body");
  if (!body) return blocks;
  var boxDepth = 0;
  function walk(el) {
    var kids = el.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k.nodeType !== 1) continue;
      var tag = k.tagName.toLowerCase();
      var cls = k.className || "";
      if (tag === "nav") continue;
      // Architectonic boxes: bordered overlay-style sections with a header
      // line and monospace content flowing back to back.
      if (tag === "div" && cls.indexOf("kbox") >= 0) {
        blocks.push({ t: "boxstart", depth: boxDepth });
        boxDepth++;
        walk(k);
        boxDepth--;
        blocks.push({ t: "boxend" });
        continue;
      }
      if (tag === "p" && cls.indexOf("ksum") >= 0 || (tag === "h2" || tag === "h3" || tag === "h4") && cls.indexOf("ksum") >= 0) {
        // Static export: nothing collapses, so drop the disclosure marker.
        var st = textOf(k).replace(/^\u25BC\s*/, "");
        if (st) blocks.push({ t: "boxhead", text: st, depth: boxDepth, id: k.id || "",
          level: tag === "h2" ? 2 : tag === "h3" ? 3 : tag === "h4" ? 4 : (boxDepth > 1 ? 3 : 2) });
        continue;
      }
      if (tag === "pre") {
        var pt = (k.textContent || "").replace(/^\s+|\s+$/g, "");
        if (pt) blocks.push({ t: "pre", text: pt });
        continue;
      }
      if (tag === "h2" || tag === "h3" || tag === "h4") {
        var lvl = tag === "h2" ? 2 : tag === "h3" ? 3 : 4;
        var tx = textOf(k);
        if (tx) blocks.push({ t: "h" + lvl, text: tx, id: k.id || "" });
      } else if (tag === "hr") {
        blocks.push({ t: "hr" });
      } else if (tag === "div" && cls.indexOf("formal") >= 0) {
        var ps = k.querySelectorAll("p");
        if (ps.length) {
          for (var j = 0; j < ps.length; j++) {
            var ft = textOf(ps[j]);
            if (ft) blocks.push({ t: "formal", text: ft });
          }
        } else {
          var dt = textOf(k);
          if (dt) blocks.push({ t: "formal", text: dt });
        }
      } else if (tag === "p" || tag === "div") {
        var ppt = textOf(k);
        if (!ppt) continue;
        if (cls.indexOf("formula") >= 0) blocks.push({ t: "formula", text: ppt });
        else if (cls.indexOf("bullet") >= 0) blocks.push({ t: "bullet", text: ppt });
        else if (cls.indexOf("table-row") >= 0) blocks.push({ t: "row", text: ppt });
        else blocks.push({ t: "p", text: ppt });
      } else {
        var ot = textOf(k);
        if (ot) blocks.push({ t: "p", text: ot });
      }
    }
  }
  walk(body);
  return blocks;
}

var STYLES = {
  h1:      { pdf: "F2", size: 22, leading: 27, before: 0,  after: 6,  canvas: "bold", indent: 0 },
  docsub:  { pdf: "F3", size: 12, leading: 16, before: 0,  after: 18, canvas: "italic", indent: 0 },
  h2:      { pdf: "F2", size: 15, leading: 19, before: 20, after: 8,  canvas: "bold", indent: 0 },
  h3:      { pdf: "F2", size: 12.5, leading: 16, before: 14, after: 6, canvas: "bold", indent: 0 },
  h4:      { pdf: "F2", size: 11.5, leading: 15, before: 12, after: 5, canvas: "bold", indent: 0 },
  p:       { pdf: "F1", size: 11, leading: 15, before: 0,  after: 5,  canvas: "", indent: 0 },
  bullet:  { pdf: "F1", size: 11, leading: 15, before: 0,  after: 5,  canvas: "", indent: 18 },
  row:     { pdf: "F1", size: 10.5, leading: 14.5, before: 0, after: 5, canvas: "", indent: 18 },
  formula: { pdf: "F4", size: 10, leading: 14, before: 8,  after: 8,  canvas: "mono", indent: 0 },
  formal:  { pdf: "F4", size: 10, leading: 14, before: 4,  after: 4,  canvas: "mono", indent: 16 },
  boxhead: { pdf: "F2", size: 13, leading: 17, before: 10, after: 6,  canvas: "bold", indent: 0 },
  boxhead2:{ pdf: "F2", size: 11.5, leading: 15, before: 8,  after: 5,  canvas: "bold", indent: 0 },
  pre:     { pdf: "F4", size: 9.5, leading: 13.5, before: 0,  after: 0,  canvas: "mono", indent: 0 },
  tocDoc:  { pdf: "F2", size: 12, leading: 16, before: 12, after: 4,  canvas: "bold", indent: 0 },
  tocTitle:{ pdf: "F2", size: 20, leading: 24, before: 0,  after: 10, canvas: "bold", indent: 0 },
  cover1:  { pdf: "F2", size: 30, leading: 36, before: 0,  after: 10, canvas: "bold", indent: 0 },
  cover1s: { pdf: "F2", size: 22, leading: 27, before: 0,  after: 8,  canvas: "bold", indent: 0 },
  cover2:  { pdf: "F3", size: 14, leading: 18, before: 0,  after: 22, canvas: "italic", indent: 0 },
  cover3:  { pdf: "F1", size: 11, leading: 15, before: 0,  after: 0,  canvas: "", indent: 0 }
};

var measureCtx = null;
function measurer() {
  if (!measureCtx) measureCtx = document.createElement("canvas").getContext("2d");
  return measureCtx;
}

function canvasFont(style, size) {
  if (style.canvas === "mono") return size + "pt 'Courier New', monospace";
  if (style.canvas === "bold") return "bold " + size + "pt Georgia, 'Times New Roman', serif";
  if (style.canvas === "italic") return "italic " + size + "pt Georgia, serif";
  return size + "pt Georgia, 'Times New Roman', serif";
}

function measure(text, style) {
  var ctx = measurer();
  ctx.font = canvasFont(style, style.size);
  return ctx.measureText(ascii(text)).width;
}

// Greedy wrap; splits overlong tokens by characters.
function wrap(text, style, maxW) {
  var words = ascii(text).split(/\s+/).filter(Boolean);
  var lines = [];
  var cur = "";
  var ctx = measurer();
  ctx.font = canvasFont(style, style.size);
  function w(s) { return ctx.measureText(s).width; }
  for (var i = 0; i < words.length; i++) {
    var wd = words[i];
    if (w(wd) > maxW) {
      if (cur) { lines.push(cur); cur = ""; }
      var part = "";
      for (var c = 0; c < wd.length; c++) {
        if (w(part + wd[c]) > maxW) { lines.push(part); part = wd[c]; }
        else part += wd[c];
      }
      cur = part;
      continue;
    }
    var trial = cur ? cur + " " + wd : wd;
    if (w(trial) > maxW) { lines.push(cur); cur = wd; }
    else cur = trial;
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [""];
}

function newPage(pages) {
  var pg = { lines: [], rects: [], bars: [], hrs: [], annots: [], headings: [] };
  pages.push(pg);
  return pg;
}

// Layout blocks into pages. Returns {pages, headings:[...], boxes:[...]}.
// boxes: {p0, y0, p1, y1, depth} page spans (layout-local page indices)
// for bordered architectonic sections, drawn by contentFor.
function layout(blocks, pageOffset) {
  var pages = [];
  var headings = [];
  var boxes = [];
  var boxStack = [];
  var pg = newPage(pages);
  var y = TOP;

  function need(h) {
    if (y + h > PAGE_H - BOTTOM) { pg = newPage(pages); y = TOP; }
  }

  function addLines(text, style, opts) {
    opts = opts || {};
    var indent = (opts.indent != null) ? opts.indent : style.indent;
    var maxW = CW - indent - (opts.rightReserve || 0);
    var ls = wrap(text, style, maxW);
    // keep-with-next for headings: heading + at least one following line
    if (opts.keepNext && y + style.before + ls.length * style.leading + 15 > PAGE_H - BOTTOM && y > TOP) {
      pg = newPage(pages); y = TOP;
    }
    y += style.before;
    need(ls.length * style.leading + style.after);
    var top = y;
    for (var i = 0; i < ls.length; i++) {
      var lx = ML + indent;
      if (opts.centered) {
        var lw = measure(ls[i], style);
        lx = ML + (CW - lw) / 2;
      }
      pg.lines.push({ f: style.pdf, s: style.size, x: lx, y: y, text: ls[i] });
      y += style.leading;
    }
    y += style.after;
    return top;
  }

  blocks.forEach(function (b, bi) {
    if (b.t === "boxstart") {
      // Gap before a box so its top edge never touches previous text.
      // Stacked boxes (end immediately followed by start) get a clean lane.
      if (y > TOP + 1) {
        y += 4;
        if (y > PAGE_H - BOTTOM - 20 && bi < blocks.length - 1) { pg = newPage(pages); y = TOP; }
      }
      boxStack.push({ page: pages.length - 1, y: y, depth: b.depth });
      return;
    }
    if (b.t === "boxend") {
      var sp = boxStack.pop();
      if (sp) boxes.push({ p0: sp.page, y0: sp.y, p1: pages.length - 1, y1: y, depth: sp.depth });
      // Gap after a box so the next box top never lands on this bottom.
      y += 4;
      if (y > PAGE_H - BOTTOM) { pg = newPage(pages); y = TOP; }
      return;
    }
    if (b.t === "boxhead") {
      var hs = b.depth > 0 ? STYLES.boxhead2 : STYLES.boxhead;
      // Sit headers inside their enclosing box with real clearance instead
      // of on the border: outer headers (depth 1) align near the outer box
      // edge, inner headers (depth 2) step in with their box.
      var hind = b.depth > 0 ? -2 + (b.depth - 1) * 12 : 0;
      var htop = addLines(b.text, hs, { keepNext: true, indent: hind, rightReserve: 8 });
      // Box titles are headings too (outer h2, inner h3): the contents page,
      // the PDF outline and the EPUB nav all list them.
      var hlvl = b.level || (b.depth > 1 ? 3 : 2);
      headings.push({ title: b.text, level: hlvl, page: pages.length - 1, y: htop });
      pg.headings.push({ title: b.text, level: hlvl, y: htop });
      return;
    }
    if (b.t === "pre") {
      var ms = STYLES.pre;
      var srcLines = String(b.text).split("\n");
      for (var li = 0; li < srcLines.length; li++) {
        var ln = srcLines[li].replace(/^\s+|\s+$/g, "");
        if (!ln) { y += 5; need(5); continue; }
        var wl = wrap(ln, ms, CW - 8);
        need(wl.length * ms.leading);
        for (var wi = 0; wi < wl.length; wi++) {
          pg.lines.push({ f: ms.pdf, s: ms.size, x: ML + 4, y: y, text: wl[wi] });
          y += ms.leading;
        }
      }
      y += 4;
      return;
    }
    if (b.t === "hr") {
      need(16);
      pg.hrs.push({ y: y + 6, x0: ML, x1: PAGE_W - MR });
      y += 16;
      return;
    }
    if (b.t === "h1" || b.t === "docsub") {
      var st = STYLES[b.t];
      addLines(b.text, st, { centered: b.t === "h1" ? false : false });
      return;
    }
    if (b.t === "h2" || b.t === "h3" || b.t === "h4") {
      var hs = STYLES[b.t];
      var lvl = b.t === "h2" ? 2 : b.t === "h3" ? 3 : 4;
      var htop = addLines(b.text, hs, { keepNext: true });
      headings.push({ title: b.text, level: lvl, page: pages.length - 1, y: htop });
      pg.headings.push({ title: b.text, level: lvl, y: htop });
      return;
    }
    if (b.t === "formula") {
      var fs = STYLES.formula;
      var fl = wrap(b.text, fs, CW - 16);
      y += fs.before;
      need(fl.length * fs.leading + 8 + fs.after);
      var ftop = y;
      for (var i = 0; i < fl.length; i++) {
        var centered = fl.length === 1;
        var lx = centered ? ML + (CW - measure(fl[i], fs)) / 2 : ML + 8;
        pg.lines.push({ f: fs.pdf, s: fs.size, x: lx, y: y, text: fl[i] });
        y += fs.leading;
      }
      var fbot = y + 4;
      pg.rects.push({ x: ML, yTop: ftop - 6, yBot: fbot });
      y = fbot + fs.after;
      return;
    }
    if (b.t === "formal") {
      var ms = STYLES.formal;
      var ml = wrap(b.text, ms, CW - ms.indent);
      y += ms.before;
      need(ml.length * ms.leading + ms.after);
      var mtop = y;
      for (var k = 0; k < ml.length; k++) {
        pg.lines.push({ f: ms.pdf, s: ms.size, x: ML + ms.indent, y: y, text: ml[k] });
        y += ms.leading;
      }
      pg.bars.push({ x: ML + 6, yTop: mtop - 2, yBot: y - 2 });
      y += ms.after;
      return;
    }
    // p, bullet, row
    var ps = STYLES[b.t] || STYLES.p;
    addLines(b.text, ps, {});
  });

  return { pages: pages, headings: headings, boxes: boxes };
}

function tocBlocks(docs, pageOf) {
  // docs: [{doctitle, entries:[{level,text}], startContent}] pageOf(cIdx) -> 1-based page
  var blocks = [{ t: "tocTitle", text: "Contents" }];
  docs.forEach(function (d, di) {
    blocks.push({ t: "tocDoc", text: d.doctitle, doc: di });
    d.entries.forEach(function (e) {
      blocks.push({ t: "tocEntry", text: e.text, level: parseInt(e.level, 10), doc: di, page: pageOf(e.cIdx), src: e });
    });
  });
  return blocks;
}

function layoutToc(blocks) {
  var pages = [];
  var annots = []; // {page, ...} filled by caller with dests
  var pg = newPage(pages);
  var y = TOP;
  function need(h) {
    if (y + h > PAGE_H - BOTTOM) { pg = newPage(pages); y = TOP; }
  }
  blocks.forEach(function (b) {
    if (b.t === "tocTitle") {
      var st = STYLES.tocTitle;
      y += st.before;
      need(st.leading + st.after);
      pg.lines.push({ f: st.pdf, s: st.size, x: ML, y: y, text: ascii(b.text) });
      y += st.leading + st.after;
      return;
    }
    if (b.t === "tocDoc") {
      var ds = STYLES.tocDoc;
      y += ds.before;
      need(ds.leading + ds.after);
      var dl = wrap(ascii(b.text), ds, CW);
      dl.forEach(function (ln) {
        need(ds.leading);
        pg.lines.push({ f: ds.pdf, s: ds.size, x: ML, y: y, text: ln });
        y += ds.leading;
      });
      y += ds.after;
      return;
    }
    // tocEntry with dot leaders + right-aligned page number
    var es = { pdf: "F1", size: 10.5, leading: 14.5, canvas: "" };
    var indent = b.level === 3 ? 18 : b.level === 4 ? 36 : 0;
    var numS = String(b.page);
    var numW = measure(numS, es) + 8;
    var maxW = CW - indent;
    var ls = wrap(ascii(b.text), es, maxW - numW - 14);
    if (!ls.length) ls = [""];
    var ctx = measurer();
    ctx.font = canvasFont(es, es.size);
    ls.forEach(function (ln, li) {
      need(es.leading);
      var last = li === ls.length - 1;
      pg.lines.push({ f: es.pdf, s: es.size, x: ML + indent, y: y, text: ln });
      if (last) {
        var lineW = ctx.measureText(ln).width;
        var dotW = ctx.measureText(". ").width;
        var gap = maxW - (ctx.measureText(ln).width) - numW;
        var dots = "";
        var dw = ctx.measureText(".").width;
        var n = Math.max(2, Math.floor(gap / (dw + 1)));
        for (var d = 0; d < n && d < 80; d++) dots += ".";
        if (dots) pg.lines.push({ f: es.pdf, s: es.size, x: ML + indent + lineW + 4, y: y, text: dots });
        pg.lines.push({ f: es.pdf, s: es.size, x: PAGE_W - MR - numW + 8, y: y, text: numS });
        // clickable across the row
        (pg.annots = pg.annots || []).push({
          x0: ML + indent, yTop: y - 2, x1: PAGE_W - MR, yBot: y + es.leading - 2,
          entry: b
        });
      }
      y += es.leading;
    });
  });
  return pages;
}

export async function buildPdf(book) {
  // book: {title, subtitle, author, docs:[{key, doctitle, title, html}]}
  var parsed = book.docs.map(function (d) {
    return { key: d.key, doctitle: d.doctitle, title: d.title, blocks: blocksFromHtml(d.html) };
  });

  // Heading entries per doc (same shape as the EPUB/print TOC).
  parsed.forEach(function (p) {
    p.entries = [];
    p.blocks.forEach(function (b) {
      if (b.t === "h2" || b.t === "h3" || b.t === "h4") {
        p.entries.push({ level: b.t === "h2" ? "2" : b.t === "h3" ? "3" : "4", text: b.text });
      } else if (b.t === "boxhead") {
        p.entries.push({ level: String(b.level || (b.depth > 1 ? 3 : 2)), text: b.text });
      }
    });
  });

  // Content blocks: each doc opens on a new page under its own title.
  var content = [];
  parsed.forEach(function (p, di) {
    if (di > 0) content.push({ t: "pagebreak" });
    content.push({ t: "h1", text: p.doctitle });
    var sub = null;
    p.blocks.forEach(function (b) { if (!sub && b.t === "docsub") sub = b.text; });
    if (sub) content.push({ t: "docsub", text: sub });
    p.blocks.forEach(function (b) {
      if (b.t === "docsub") return;
      content.push(b);
    });
  });

  // Split on pagebreaks, lay out, then rejoin (pagebreak = fresh page).
  var segs = [];
  var cur = [];
  content.forEach(function (b) {
    if (b.t === "pagebreak") { segs.push(cur); cur = []; }
    else cur.push(b);
  });
  segs.push(cur);

  var contentPages = [];
  var chead = []; // {title, level, page(content idx), y}
  var boxAbs = []; // {c0, c1, y0, y1, depth} in 0-based content page indices
  segs.forEach(function (seg) {
    var r = layout(seg, 0);
    var base = contentPages.length;
    // fresh page per segment
    if (contentPages.length && r.pages.length) { /* layout already starts fresh */ }
    r.pages.forEach(function (p) { contentPages.push(p); });
    r.headings.forEach(function (h) { chead.push({ title: h.title, level: h.level, page: base + h.page, y: h.y }); });
    r.boxes.forEach(function (b) { boxAbs.push({ c0: base + b.p0, c1: base + b.p1, y0: b.y0, y1: b.y1, depth: b.depth }); });
  });
  // entry -> content page: entries are in block order; headings likewise
  var ei = 0;
  parsed.forEach(function (p) {
    p.entries.forEach(function (e) {
      var h = chead[ei++];
      e.cIdx = h ? h.page : 0;
      e.y = h ? h.y : TOP;
    });
  });

  // TOC pass (page numbers depend on TOC length; iterate to fixpoint).
  var nToc = 1;
  var tocPages = [];
  for (var it = 0; it < 3; it++) {
    (function () {
      var pgOf = function (c) { return 1 + nToc + c + 1; };
      var tb = tocBlocks(parsed.map(function (p) {
        return { doctitle: p.doctitle, entries: p.entries };
      }), pgOf);
      tocPages = layoutToc(tb);
      if (tocPages.length === nToc) { it = 9; }
      nToc = tocPages.length;
    })();
  }

  // Cover: collect rows first (relative y), then shift the whole block to the
  // vertical center of the page. Every row is already horizontally centered.
  var coverPages = [newPage([])];
  var cover = coverPages[0];
  var crows = [];
  var cy = 0;
  function cline(text, style, centered) {
    var ls = wrap(text, style, CW - 40);
    ls.forEach(function (ln) {
      var lx = centered ? ML + (CW - measure(ln, style)) / 2 : ML;
      crows.push({ f: style.pdf, s: style.size, x: lx, y: cy, text: ln });
      cy += style.leading;
    });
    return ls.length;
  }
  function crow(text, style) {
    var lx = ML + (CW - measure(text, style)) / 2;
    crows.push({ f: style.pdf, s: style.size, x: lx, y: cy, text: text });
  }
  if (parsed.length > 1) {
    cline(book.title, STYLES.cover1, true);
    cy += 4;
    cline(book.subtitle, STYLES.cover2, true);
    cy += 18;
    var au = STYLES.cover3;
    crow(ascii(book.author).toUpperCase().split("").join(" "), au);
    cy += au.leading;
  } else {
    var small = STYLES.cover3;
    crow(ascii(book.title), small);
    cy += 30;
    cline(parsed[0].doctitle, STYLES.cover1s, true);
    cy += 2;
    var sub1 = book.subtitle || null;
    parsed[0].blocks.forEach(function (b) { if (!sub1 && b.t === "docsub") sub1 = b.text; });
    if (sub1) cline(sub1, STYLES.cover2, true);
    cy += 18;
    var au2 = STYLES.cover3;
    crow(ascii(book.author).toUpperCase().split("").join(" "), au2);
    cy += au2.leading;
  }
  var ctop = Math.max(TOP, (PAGE_H - cy) / 2);
  crows.forEach(function (r) {
    cover.lines.push({ f: r.f, s: r.s, x: r.x, y: ctop + r.y, text: r.text });
  });

  var all = coverPages.concat(tocPages, contentPages);
  var N = all.length;

  // Outline tree: doc nodes -> nested headings.
  function nest(entries) {
    var root = [];
    var stack = [{ n: 1, kids: root }];
    entries.forEach(function (e) {
      var n = parseInt(e.level, 10);
      var node = { title: e.text, page: 1 + nToc + e.cIdx, y: e.y, kids: [] };
      while (stack[stack.length - 1].n >= n) stack.pop();
      stack[stack.length - 1].kids.push(node);
      stack.push({ n: n, kids: node.kids });
    });
    return root;
  }
  var tops = parsed.length > 1 ? parsed.map(function (p) {
    return { title: p.doctitle, page: 1 + nToc + p.entries[0].cIdx, y: p.entries[0].y, kids: nest(p.entries) };
  }) : nest(parsed[0].entries);

  var flat = [];
  (function walk(nodes) {
    nodes.forEach(function (n) { flat.push(n); walk(n.kids); });
  })(tops);
  function count(n) {
    var c = n.kids.length;
    n.kids.forEach(function (k) { c += count(k); });
    return c;
  }
  tops.forEach(count);

  // ---- emit PDF ----
  var enc = new TextEncoder();
  var chunks = [];
  var offsets = {};
  var objN = 0;
  function beginObj() {
    objN++;
    offsets[objN] = 0; // filled at join time
    return objN;
  }

  var catalogN = beginObj();
  var pagesN = beginObj();
  var outlineRootN = beginObj();
  var outlineNs = flat.map(function () { return beginObj(); });
  flat.forEach(function (n, i) { n.obj = outlineNs[i]; });
  var fontNs = { F1: beginObj(), F2: beginObj(), F3: beginObj(), F4: beginObj() };
  var pageNs = all.map(function () { return beginObj(); });
  var streamNs = all.map(function () { return beginObj(); });
  var infoN = beginObj();

  var parts = [];
  function emitObj(n, body) {
    parts.push({ n: n, body: body });
  }

  // sibling links
  function linkSiblings(kids, parent) {
    kids.forEach(function (k, i) {
      k.parent = parent;
      k.prev = i > 0 ? kids[i - 1] : null;
      k.next = i < kids.length - 1 ? kids[i + 1] : null;
      linkSiblings(k.kids, k);
    });
  }
  linkSiblings(tops, null);

  var totalOut = flat.length;
  var firstTop = tops.length ? tops[0].obj : 0;
  var lastTop = tops.length ? tops[tops.length - 1].obj : 0;
  emitObj(catalogN, "<< /Type /Catalog /Pages " + pagesN + " 0 R /Outlines " + outlineRootN + " 0 R /PageMode /UseOutlines >>");
  emitObj(pagesN, "<< /Type /Pages /Kids [" + pageNs.map(function (n) { return n + " 0 R"; }).join(" ") + "] /Count " + N + " >>");
  if (totalOut) emitObj(outlineRootN, "<< /Type /Outlines /First " + firstTop + " 0 R /Last " + lastTop + " 0 R /Count " + totalOut + " >>");
  else emitObj(outlineRootN, "<< /Type /Outlines >>");

  var byObj = {};
  flat.forEach(function (n) { byObj[n.obj] = n; });
  flat.forEach(function (n) {
    var d = "<< /Title " + pdfStr(n.title);
    d += " /Parent " + (n.parent ? n.parent.obj : outlineRootN) + " 0 R";
    if (n.prev) d += " /Prev " + n.prev.obj + " 0 R";
    if (n.next) d += " /Next " + n.next.obj + " 0 R";
    if (n.kids.length) d += " /First " + n.kids[0].obj + " 0 R /Last " + n.kids[n.kids.length - 1].obj + " 0 R /Count " + count(n);
    d += " /Dest [" + pageNs[n.page] + " 0 R /XYZ null " + Math.round(PAGE_H - n.y) + " null] >>";
    emitObj(n.obj, d);
  });

  var baseFonts = { F1: "Times-Roman", F2: "Times-Bold", F3: "Times-Italic", F4: "Courier" };
  Object.keys(fontNs).forEach(function (k) {
    emitObj(fontNs[k], "<< /Type /Font /Subtype /Type1 /BaseFont /" + baseFonts[k] + " /Encoding /WinAnsiEncoding >>");
  });

  function contentFor(pg, idx) {
    var s = "";
    pg.rects.forEach(function (r) {
      var yb = Math.round((PAGE_H - r.yBot) * 100) / 100;
      var h = Math.round((r.yBot - r.yTop) * 100) / 100;
      s += "0.96 g " + ML + " " + yb + " " + CW + " " + h + " re f\n";
      s += "0.75 G 0.5 w " + ML + " " + yb + " " + CW + " " + h + " re S\n";
    });
    pg.bars.forEach(function (b) {
      var y1 = Math.round((PAGE_H - b.yTop) * 100) / 100;
      var y2 = Math.round((PAGE_H - b.yBot) * 100) / 100;
      s += "0.55 G 1.2 w " + b.x + " " + y1 + " m " + b.x + " " + y2 + " l S\n";
    });
    pg.hrs.forEach(function (h) {
      var yy = Math.round((PAGE_H - h.y) * 100) / 100;
      s += "0.6 G 0.6 w " + h.x0 + " " + yy + " m " + h.x1 + " " + yy + " l S\n";
    });
    // Bordered architectonic boxes (rounded rects, possibly spanning pages).
    // Spanning slices get square cuts at the page break and rounded corners
    // only at the true start/end — like CSS boxes broken across pages.
    function boxPath(x0, y0, x1, y1, r, roundTop, roundBottom) {
      var k = 0.5523 * r;
      function f(n) { return Math.round(n * 100) / 100; }
      var p = "";
      // start at bottom-left, go clockwise along the bottom edge
      if (roundBottom) {
        p += f(x0 + r) + " " + f(y0) + " m\n";
        p += f(x1 - r) + " " + f(y0) + " l\n";
        p += f(x1 - r + k) + " " + f(y0) + " " + f(x1) + " " + f(y0 + r - k) + " " + f(x1) + " " + f(y0 + r) + " c\n";
      } else {
        p += f(x0) + " " + f(y0) + " m\n";
        p += f(x1) + " " + f(y0) + " l\n";
      }
      // right edge up to the top
      if (roundTop) {
        p += f(x1) + " " + f(y1 - r) + " l\n";
        p += f(x1) + " " + f(y1 - r + k) + " " + f(x1 - r + k) + " " + f(y1) + " " + f(x1 - r) + " " + f(y1) + " c\n";
        p += f(x0 + r) + " " + f(y1) + " l\n";
        p += f(x0 + r - k) + " " + f(y1) + " " + f(x0) + " " + f(y1 - r + k) + " " + f(x0) + " " + f(y1 - r) + " c\n";
      } else {
        p += f(x1) + " " + f(y1) + " l\n";
        p += f(x0) + " " + f(y1) + " l\n";
      }
      // left edge back down to the start
      if (roundBottom) {
        p += f(x0) + " " + f(y0 + r) + " l\n";
        p += f(x0) + " " + f(y0 + r - k) + " " + f(x0 + r - k) + " " + f(y0) + " " + f(x0 + r) + " " + f(y0) + " c\n";
      } else {
        p += "h\n";
      }
      return p + "S\n";
    }
    boxAbs.forEach(function (bx) {
      var g0 = 1 + nToc + bx.c0, g1 = 1 + nToc + bx.c1;
      if (idx < g0 || idx > g1) return;
      var first = (idx === g0), last = (idx === g1);
      var top = first ? bx.y0 - 5 : TOP - 8;
      var bot = last ? bx.y1 + 5 : PAGE_H - BOTTOM + 8;
      if (bot - top < 20) return;
      var x0 = ML - 14 + bx.depth * 12, x1 = PAGE_W - MR + 14 - bx.depth * 12;
      s += "0.55 G 1 w " + boxPath(x0, PAGE_H - bot, x1, PAGE_H - top, 8, first, last);
    });
    pg.lines.forEach(function (ln) {
      var yy = Math.round((PAGE_H - ln.y - ln.s * 0.85) * 100) / 100;
      s += "0 g BT /" + ln.f + " " + ln.s + " Tf 1 0 0 1 " + (Math.round(ln.x * 100) / 100) + " " + yy + " Tm " + pdfStr(ln.text) + " Tj ET\n";
    });
    // running head + folio (skip cover)
    if (idx > 0) {
      var hy = PAGE_H - 46;
      s += "0 g BT /F1 8 Tf 1 0 0 1 " + ML + " " + hy + " Tm " + pdfStr(ascii(book.head || "Principia Architectonica").toUpperCase()) + " Tj ET\n";
      var folio = String(idx + 1);
      var fw = measure(folio, { pdf: "F1", size: 8, canvas: "" });
      s += "0 g BT /F1 8 Tf 1 0 0 1 " + Math.round((PAGE_W - fw) / 2 * 100) / 100 + " 36 Tm " + pdfStr(folio) + " Tj ET\n";
    }
    return s;
  }

  all.forEach(function (pg, idx) {
    var cs = contentFor(pg, idx);
    var cb = enc.encode(cs);
    emitObj(streamNs[idx], "<< /Length " + cb.length + " >>\nstream\n" + cs + "endstream");
    var annot = "";
    if (pg.annots && pg.annots.length) {
      // entry.src is the parsed heading entry: dest = content page + heading y
      var items = pg.annots.map(function (a) {
        if (!a.entry || !a.entry.src) return null;
        var src = a.entry.src;
        var dp = 1 + nToc + src.cIdx;
        var dy = Math.round(PAGE_H - src.y);
        var x0 = Math.round(a.x0 * 100) / 100;
        var yB = Math.round((PAGE_H - a.yBot) * 100) / 100;
        var x1 = Math.round(a.x1 * 100) / 100;
        var yT = Math.round((PAGE_H - a.yTop) * 100) / 100;
        return "<< /Type /Annot /Subtype /Link /Rect [" + x0 + " " + yB + " " + x1 + " " + yT + "] /Border [0 0 0] /Dest [" + pageNs[dp] + " 0 R /XYZ null " + dy + " null] >>";
      }).filter(Boolean);
      if (items.length) annot = " /Annots [" + items.join(" ") + "]";
    }
    emitObj(pageNs[idx], "<< /Type /Page /Parent " + pagesN + " 0 R /MediaBox [0 0 " + PAGE_W + " " + PAGE_H + "] /Resources << /Font << /F1 " + fontNs.F1 + " 0 R /F2 " + fontNs.F2 + " 0 R /F3 " + fontNs.F3 + " 0 R /F4 " + fontNs.F4 + " 0 R >> >> /Contents " + streamNs[idx] + " 0 R" + annot + " >>");
  });

  // attach src refs to toc entries before layout? (layoutToc ran already) — patch: entries
  // were matched by page number; redo annot dests by page+y lookup instead:
  // (annots already resolved above via src refs — but layoutToc entries lack src; fix by matching)
  emitObj(infoN, "<< /Title " + pdfStr(book.title) + " /Author " + pdfStr(book.author) + " /Creator (Principia export) >>");

  var byN = {};
  parts.forEach(function (p) { byN[p.n] = p.body; });

  var out = [];
  function pushBytes(b) { out.push(b); }
  var header = enc.encode("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  pushBytes(header);
  var pos = header.length;
  var xref = {};
  for (var n = 1; n <= objN; n++) {
    xref[n] = pos;
    var ob = enc.encode(n + " 0 obj\n" + byN[n] + "\nendobj\n");
    pushBytes(ob);
    pos += ob.length;
  }
  var xrefPos = pos;
  var trailer = "xref\n0 " + (objN + 1) + "\n0000000000 65535 f \n";
  for (var q = 1; q <= objN; q++) {
    var o = String(xref[q]);
    while (o.length < 10) o = "0" + o;
    trailer += o + " 00000 n \n";
  }
  trailer += "trailer\n<< /Size " + (objN + 1) + " /Root " + catalogN + " 0 R /Info " + infoN + " 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF";
  pushBytes(enc.encode(trailer));
  var total = 0;
  out.forEach(function (b) { total += b.length; });
  var pdf = new Uint8Array(total);
  var at = 0;
  out.forEach(function (b) { pdf.set(b, at); at += b.length; });
  return new Blob([pdf], { type: "application/pdf" });
}

// Canonical architectonic edition as a real PDF file: same boxed overlay
// layout as the EPUB (no per-statement headings, no outline spam — box
// headers are drawn, not navigable), built from caller-gathered source
// strings — never overlay DOM.
export async function buildArchitectonicPdf(src) {
  return buildPdf({
    title: "Principia Architectonica",
    subtitle: "First Principles of Architectonics",
    author: "Moein Abbasi",
    head: "Principia Architectonica",
    docs: [{ key: "architectonic", doctitle: "Architectonic", title: "Architectonic", html: architectonicHTML(src) }]
  });
}
