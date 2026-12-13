// EPUB export for Principia Architectonica — builds valid EPUB 3 files (with an
// EPUB 2 NCX fallback) entirely offline: no dependencies, ZIP entries stored
// uncompressed. Called lazily from index.html; never runs at page load.
var EPUB_NS = "http://www.w3.org/1999/xhtml";

var KEEP_TAGS = {
  header: 1, h1: 1, h2: 1, h3: 1, h4: 1, p: 1, div: 1, strong: 1, em: 1,
  hr: 1, ul: 1, ol: 1, li: 1, blockquote: 1, span: 1, a: 1, code: 1, pre: 1
};
var VOID_TAGS = { hr: 1 };

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function serializeNode(node) {
  var out = "";
  var kids = node.childNodes;
  for (var i = 0; i < kids.length; i++) {
    var k = kids[i];
    if (k.nodeType === 3) {
      out += esc(k.nodeValue);
    } else if (k.nodeType === 1) {
      var tag = k.tagName.toLowerCase();
      if (!KEEP_TAGS[tag]) {
        out += serializeNode(k); // unwrap unknown elements, keep their text
        continue;
      }
      out += "<" + tag;
      if (k.id) out += ' id="' + esc(k.id) + '"';
      if (k.className) out += ' class="' + esc(k.className) + '"';
      if (tag === "a" && k.getAttribute("href")) out += ' href="' + esc(k.getAttribute("href")) + '"';
      if (VOID_TAGS[tag]) {
        out += "/>";
      } else {
        out += ">" + serializeNode(k) + "</" + tag + ">";
      }
    }
  }
  return out;
}

// Headings in document order, same shape as the print TOC builder.
function tocEntries(html) {
  var out = [];
  var re = /<h([234])\s[^>]*?id="([^"]*)"[^>]*>([\s\S]*?)<\/h[234]>/g;
  var m;
  while ((m = re.exec(html))) {
    var text = m[3].replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    text = text.replace(/^\u25BC\s*/, ""); // strip disclosure marker
    if (text) out.push({ level: m[1], id: m[2], text: text });
  }
  return out;
}

function nest(entries) {
  var root = [];
  var stack = [{ n: 1, children: root }];
  entries.forEach(function (e) {
    var n = parseInt(e.level, 10);
    var node = { level: n, id: e.id, text: e.text, children: [] };
    while (stack[stack.length - 1].n >= n) stack.pop();
    stack[stack.length - 1].children.push(node);
    stack.push({ n: n, children: node.children });
  });
  return root;
}

function contentFile(key, title, bodyInner) {
  return '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
    + '<html xmlns="' + EPUB_NS + '" xml:lang="en" lang="en">\n<head><title>'
    + esc(title) + '</title><link rel="stylesheet" type="text/css" href="style.css"/></head>\n<body>\n'
    + bodyInner + '\n</body>\n</html>\n';
}

var CSS = "body{font-family:Georgia,'Palatino Linotype','Book Antiqua','Times New Roman',serif;line-height:1.6;margin:0 4%;text-align:left;}\n"
  + "h1{font-size:1.6em;line-height:1.15;margin:1.2em 0 0.3em;letter-spacing:-0.01em;}\n"
  + "h2{font-size:1.25em;margin:1.4em 0 0.5em;}\n"
  + "h3{font-size:1.08em;margin:1.1em 0 0.4em;}\n"
  + "h4{font-size:1em;margin:1em 0 0.3em;}\n"
  + "p{margin:0 0 1em;}\n"
  + ".doc-subtitle{font-style:italic;opacity:0.8;}\n"
  + ".doc-author{opacity:0.65;font-size:0.9em;margin-bottom:1.5em;}\n"
  + ".formula{text-align:center;font-family:ui-monospace,Menlo,Consolas,monospace;border:1px solid #999;border-radius:0.6em;padding:0.7em;margin:1em 0;}\n"
  + ".formal{border-left:3px solid #888;padding:0.4em 0 0.4em 0.8em;margin:1em 0;}\n"
  + ".bullet{padding-left:1.4em;}\n"
  + ".table-row{padding-left:1.1em;border-left:2px solid #999;}\n"
  + ".kbox{border:1px solid #999;border-radius:10px;margin:12px 0;padding:2px 14px 12px;}\n"
  + ".ksum{font-weight:bold;font-size:1.05em;margin:0.6em 0;}\n"
  + "pre{white-space:pre-wrap;word-wrap:break-word;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:0.85em;line-height:1.55;margin:0 0 1em;}\n"
  + ".title-page{text-align:center;padding-top:22%;}\n"
  + ".title-page h1{font-size:2em;letter-spacing:0.04em;}\n"
  + ".title-page .sub{font-style:italic;font-size:1.1em;margin:0.8em 0 1.6em;}\n"
  + ".title-page .by{letter-spacing:0.18em;text-transform:uppercase;font-size:0.85em;}\n"
  + ".toc-doc{font-weight:bold;margin:1.2em 0 0.4em;}\n"
  + ".toc ol{margin:0.2em 0 0.2em 1.2em;padding:0;}\n"
  + ".toc li{margin:0.25em 0;}\n"
  + "a{color:inherit;text-decoration:none;}\n";

function navOl(nodes, fileOf) {
  if (!nodes.length) return "";
  var s = "<ol>";
  nodes.forEach(function (n) {
    s += "<li><a href=\"" + n.file + (n.id ? "#" + n.id : "") + "\">" + esc(n.text) + "</a>" + navOl(n.children, fileOf) + "</li>";
  });
  return s + "</ol>";
}

function navDoc(file, title, entries) {
  return "<li><a href=\"" + file + "\">" + esc(title) + "</a>" + navOl(withFile(nest(entries), file)) + "</li>";
}

function withFile(nodes, file) {
  nodes.forEach(function (n) { n.file = file; withFile(n.children, file); });
  return nodes;
}

function ncxPoints(nodes, counters) {
  var s = "";
  nodes.forEach(function (n) {
    counters.i++;
    s += "<navPoint id=\"np" + counters.i + "\" playOrder=\"" + counters.i + "\"><navLabel><text>"
      + esc(n.text) + "</text></navLabel><content src=\"" + n.file + (n.id ? "#" + n.id : "") + "\"/>"
      + ncxPoints(n.children, counters) + "</navPoint>";
  });
  return s;
}

function ncxDoc(file, title, entries, counters) {
  counters.i++;
  var my = counters.i;
  return "<navPoint id=\"np" + my + "\" playOrder=\"" + my + "\"><navLabel><text>"
    + esc(title) + "</text></navLabel><content src=\"" + file + "\"/>"
    + ncxPoints(withFile(nest(entries), file), counters) + "</navPoint>";
}

// Minimal stored (uncompressed) ZIP writer — the EPUB mimetype entry must be
// stored, so everything is stored; the whole book is ~300KB.
var CRC_TABLE = null;
function crcTable() {
  if (CRC_TABLE) return CRC_TABLE;
  CRC_TABLE = new Int32Array(256);
  for (var n = 0; n < 256; n++) {
    var c = n;
    for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    CRC_TABLE[n] = c;
  }
  return CRC_TABLE;
}
function crc32(bytes) {
  var t = crcTable(), c = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) c = t[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(files) {
  var enc = new TextEncoder();
  var chunks = [];
  var central = [];
  var offset = 0;
  function u16(v, arr) { arr.push(v & 0xFF, (v >> 8) & 0xFF); }
  function u32(v, arr) { arr.push(v & 0xFF, (v >> 8) & 0xFF, (v >> 16) & 0xFF, (v >> 24) & 0xFF); }
  files.forEach(function (f) {
    var name = enc.encode(f.name);
    var crc = crc32(f.data);
    var lh = [];
    u32(0x04034b50, lh); u16(20, lh); u16(0x0800, lh); u16(0, lh);
    u16(0, lh); u16(0, lh); u32(crc, lh); u32(f.data.length, lh); u32(f.data.length, lh);
    u16(name.length, lh); u16(0, lh);
    chunks.push(new Uint8Array(lh), name, f.data);
    central.push({ name: name, crc: crc, len: f.data.length, offset: offset });
    offset += lh.length + name.length + f.data.length;
  });
  var centralStart = offset;
  var centralBytes = [];
  central.forEach(function (c) {
    var ch = [];
    u32(0x02014b50, ch); u16(20, ch); u16(20, ch); u16(0x0800, ch); u16(0, ch);
    u16(0, ch); u16(0, ch); u32(c.crc, ch); u32(c.len, ch); u32(c.len, ch);
    u16(c.name.length, ch);
    u16(0, ch); u16(0, ch); u16(0, ch); u16(0, ch); u32(0, ch); u32(c.offset, ch);
    centralBytes.push(new Uint8Array(ch), c.name);
  });
  var centralSize = centralBytes.reduce(function (a, b) { return a + b.length; }, 0);
  var end = [];
  u32(0x06054b50, end);
  u16(0, end); u16(0, end); u16(central.length, end); u16(central.length, end);
  u32(centralSize, end); u32(centralStart, end); u16(0, end);
  var total = offset + centralSize + end.length;
  var out = new Uint8Array(total);
  var p = 0;
  chunks.concat(centralBytes, [new Uint8Array(end)]).forEach(function (b) { out.set(b, p); p += b.length; });
  return out;
}

export async function buildEpub(book) {
  // book: {title, subtitle, author, identifier, docs:[{key, doctitle, html}]}
  var enc = new TextEncoder();
  var files = [];
  function add(name, str) { files.push({ name: name, data: enc.encode(str) }); }

  var parsed = book.docs.map(function (d) {
    var dom = new DOMParser().parseFromString(d.html, "text/html");
    var head = dom.querySelector(".doc-header");
    var body = dom.querySelector(".doc-body");
    var inner = "";
    if (head) inner += serializeNode(head);
    if (body) {
      var kids = body.childNodes;
      for (var i = 0; i < kids.length; i++) {
        var k = kids[i];
        if (k.nodeType === 1 && k.tagName.toLowerCase() === "nav") continue; // empty toc placeholder
        var tmp = dom.createElement("div");
        tmp.appendChild(k.cloneNode(true));
        inner += serializeNode(tmp);
      }
    }
    return { key: d.key, doctitle: d.doctitle, title: d.title, inner: inner, entries: tocEntries(d.html) };
  });

  var modified = new Date().toISOString().replace(/\.\d+Z$/, "Z");

  // Title page + visible Contents page (the TOC inside the file itself).
  var titleInner = '<div class="title-page"><h1>' + esc(book.title) + '</h1>'
    + '<p class="sub">' + esc(book.subtitle) + '</p>'
    + '<p class="by">' + esc(book.author) + '</p></div>';
  var tocInner = '<div class="toc"><h1>Contents</h1>' + parsed.map(function (p) {
    var s = '<div class="toc-doc"><a href="' + p.key + '.xhtml">' + esc(p.doctitle) + '</a></div>';
    return s + navOl(withFile(nest(p.entries), p.key + ".xhtml"));
  }).join("") + '</div>';

  parsed.forEach(function (p) {
    add("OEBPS/" + p.key + ".xhtml", contentFile(p.key, p.doctitle, p.inner));
  });
  add("OEBPS/title.xhtml", contentFile("title", book.title, titleInner));
  add("OEBPS/contents.xhtml", contentFile("contents", "Contents", tocInner));
  add("OEBPS/style.css", CSS);

  var navItems = parsed.map(function (p) {
    return { file: p.key + ".xhtml", text: p.doctitle, children: withFile(nest(p.entries), p.key + ".xhtml") };
  });
  var navHtml = '<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
    + '<html xmlns="' + EPUB_NS + '" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en" lang="en">\n'
    + '<head><title>Contents</title></head>\n<body>\n<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>'
    + navItems.map(function (n) {
      return "<li><a href=\"" + n.file + "\">" + esc(n.text) + "</a>" + navOl(n.children) + "</li>";
    }).join("")
    + '</ol></nav>\n</body>\n</html>\n';
  add("OEBPS/nav.xhtml", navHtml);

  var counters = { i: 0 };
  var ncx = '<?xml version="1.0" encoding="utf-8"?>\n'
    + '<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">\n<head>'
    + '<meta name="dtb:uid" content="' + esc(book.identifier) + '"/>'
    + '<meta name="dtb:depth" content="3"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/>'
    + '</head>\n<docTitle><text>' + esc(book.title) + '</text></docTitle>\n<navMap>'
    + parsed.map(function (p) { return ncxDoc(p.key + ".xhtml", p.doctitle, p.entries, counters); }).join("")
    + '</navMap>\n</ncx>\n';
  add("OEBPS/toc.ncx", ncx);

  var manifest = ["<item id=\"nav\" href=\"nav.xhtml\" media-type=\"application/xhtml+xml\" properties=\"nav\"/>",
    "<item id=\"ncx\" href=\"toc.ncx\" media-type=\"application/x-dtbncx+xml\"/>",
    "<item id=\"css\" href=\"style.css\" media-type=\"text/css\"/>",
    "<item id=\"title\" href=\"title.xhtml\" media-type=\"application/xhtml+xml\"/>",
    "<item id=\"contents\" href=\"contents.xhtml\" media-type=\"application/xhtml+xml\"/>"]
    .concat(parsed.map(function (p) {
      return "<item id=\"" + p.key + "\" href=\"" + p.key + ".xhtml\" media-type=\"application/xhtml+xml\"/>";
    })).join("\n    ");
  var spine = ["<itemref idref=\"title\"/>", "<itemref idref=\"contents\"/>"]
    .concat(parsed.map(function (p) { return "<itemref idref=\"" + p.key + "\"/>"; })).join("\n    ");
  var opf = '<?xml version="1.0" encoding="utf-8"?>\n'
    + '<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid">\n<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">\n'
    + '<dc:identifier id="uid">' + esc(book.identifier) + '</dc:identifier>\n'
    + '<dc:title>' + esc(book.title) + '</dc:title>\n'
    + '<dc:creator>' + esc(book.author) + '</dc:creator>\n'
    + '<dc:language>en</dc:language>\n'
    + '<meta property="dcterms:modified">' + modified + '</meta>\n'
    + '</metadata>\n<manifest>\n    ' + manifest + '\n</manifest>\n<spine toc="ncx">\n    '
    + spine + '\n</spine>\n<guide><reference type="cover" title="Title" href="title.xhtml"/>'
    + '<reference type="toc" title="Contents" href="contents.xhtml"/></guide>\n</package>\n';
  add("OEBPS/content.opf", opf);
  add("META-INF/container.xml", '<?xml version="1.0" encoding="utf-8"?>\n'
    + '<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">\n'
    + '<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles>\n</container>\n');

  // The mimetype entry must come first.
  files.sort(function (a, b) {
    if (a.name === "mimetype") return -1;
    if (b.name === "mimetype") return 1;
    return 0;
  });
  var ordered = [{ name: "mimetype", data: enc.encode("application/epub+zip") }].concat(files);
  return new Blob([zipStore(ordered)], { type: "application/epub+zip" });
}

// ---- Canonical architectonic edition ----
// Built from the source files (structure + branch modules fetched fresh,
// primitives/chain as static text) and laid out like the overlay itself:
// bordered boxes with headers, monospace content flowing back to back.
// Box titles are real h2/h3 headings (outer boxes h2, inner boxes h3) so the
// EPUB nav/NCX and the PDF contents page + outline list them; the ksum
// class keeps their boxed-header look. Never scraped from live DOM.
// src: {primPre, chainFormula, structure, branches:[{name, text}...]}
function boxSlug(title) {
  return String(title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "box";
}

export function architectonicBox(title, inner, outer) {
  var tag = outer ? "h2" : "h3";
  return '<div class="kbox"><' + tag + ' class="ksum" id="' + esc(boxSlug(title)) + '">'
    + esc(title) + "</" + tag + ">" + inner + "</div>";
}

export function architectonicPre(preText) {
  return '<pre class="kcode">' + esc(String(preText).replace(/^\s+|\s+$/g, "")) + "</pre>";
}

export function architectonicFileBoxes(text) {
  var out = "";
  var re = /<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<pre[^>]*>([\s\S]*?)<\/pre>/g;
  var m;
  while ((m = re.exec(text))) {
    out += architectonicBox(m[1].replace(/<[^>]+>/g, "").trim(), architectonicPre(m[2]));
  }
  return out;
}

export function architectonicHTML(src) {
  var html = '<div class="doc-body">';
  html += architectonicBox("00 \u00B7 PRIMITIVES", src.primPre ? architectonicPre(src.primPre) : "", true);
  html += '<div class="kbox"><h2 class="ksum" id="' + esc(boxSlug("01 \u00B7 STRUCTURE")) + '">'
    + esc("01 \u00B7 STRUCTURE") + "</h2>" + architectonicFileBoxes(src.structure || "") + "</div>";
  var branches = '<div class="kbox"><h2 class="ksum" id="' + esc(boxSlug("02 \u00B7 BRANCHES")) + '">'
    + esc("02 \u00B7 BRANCHES") + "</h2>";
  (src.branches || []).forEach(function (b) { branches += architectonicFileBoxes(b.text); });
  html += branches + "</div>";
  if (src.chainFormula) html += architectonicBox("03 \u00B7 CHAIN", '<p class="formula">' + esc(String(src.chainFormula).trim()) + "</p>", true);
  html += "</div>";
  return html;
}

export async function buildArchitectonicEpub(src) {
  return buildEpub({
    title: "Principia Architectonica",
    subtitle: "First Principles of Architectonics",
    author: "Moein Abbasi",
    identifier: "principia-architectonica-architectonic",
    docs: [{ key: "architectonic", doctitle: "Architectonic", title: "Architectonic", html: architectonicHTML(src) }]
  });
}
