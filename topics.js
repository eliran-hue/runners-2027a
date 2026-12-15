/* Sub-topics inside chapters: "✨ העשרה · לא למבחן" and "🎯 דגש של המרצה".
   A sub-topic is a section of a chapter that opens with a sub-heading (h3): a block whose first child is an h3,
   or a top-level h2/h3 and everything after it up to the next heading. Warning boxes ("שימו לב"), practice boxes
   and the flashcards heading are not topics. (Unit 5's muscle cards are topics too; unit5.html.php handles those.)
   A topic's id is "<chapter id>~<hash of its heading>", so it survives reordering but not renaming the heading.
   The admin marks topics in "פרקים בכיתה" (api/notyet.php: xtopics / etopics, {url: [ids]}); nav.js caches them in
   localStorage as "runners.xt" / "runners.et" and fires "runners:xt".
   Loaded in <head>, before the page script, on every chapter page:
   - RT.quiz(c): the chapter quiz without questions on enrichment topics. A question lists its topics as a 5th
     element: ["question",[options],answer,"explanation",["zones~1a2b3c"]] (scripts/build_topics.js lists the ids).
   - RT.emQ(q): a 🎯 tag for a question on an emphasised topic.
   - frames, tags and a note at the top of the chapter for marked topics; the page is redrawn when the marks change.
   scripts/build_topics.js uses RT.sections() to list every topic for the admin page (api/_topics.php). */
(function(){
  "use strict";
  var URL = location.pathname.replace(/index\.html$/, "");
  var CLEAN = function(s){ return String(s || "").replace(/[‎‏‪-‮⁦-⁩]/g, "").replace(/\s+/g, " ").trim(); };
  /* FNV-1a, 32 bit, base 36 */
  function hash(s){ var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
  function load(key){ try { var m = JSON.parse(localStorage.getItem(key) || "{}"); return new Set((m && m[URL]) || []); } catch(e) { return new Set(); } }
  var XT = load("runners.xt"), EM = load("runners.et");
  var isXt = function(id){ return XT.has(id); }, isEm = function(id){ return EM.has(id) && !XT.has(id); };

  /* The sections of a rendered chapter: [{id, title, h, els}] */
  function sections(stack, ch){
    var out = [], seen = {}, cur = null;
    function add(h, els){
      var title = CLEAN(h.textContent);
      if (!title || /^כרטיסיות/.test(title)) return null;
      var id = ch + "~" + hash(title);
      seen[id] = (seen[id] || 0) + 1; if (seen[id] > 1) id += "~" + seen[id];
      var s = {id: id, title: title, h: h, els: els}; out.push(s); return s;
    }
    Array.prototype.forEach.call(stack ? stack.children : [], function(el){
      if (el.classList.contains("tp-tag") || el.classList.contains("tp-note")) return;
      if (/^H[23]$/.test(el.tagName)) { cur = add(el, [el]); return; }
      var f = el.firstElementChild;
      if (f && f.tagName === "H3") {
        cur = null;
        if (el.classList.contains("warn") || el.classList.contains("tryit")) return;
        add(f, [el]); return;
      }
      if (cur) cur.els.push(el);
    });
    return out;
  }
  function chapterId(){
    var t = document.querySelector('#rail [aria-selected="true"]');
    if (t) return t.getAttribute("data-id");
    var m = location.hash.match(/^#c=([\w-]+)/); return m ? m[1] : "";
  }

  var css = ""
    + ".tp-xt{outline:2px dashed #8B5CF6;outline-offset:6px;border-radius:10px}"
    + ".tp-em{outline:2px solid #F59E0B;outline-offset:6px;border-radius:10px;background:color-mix(in srgb,#F59E0B 6%,transparent)}"
    + "h2.tp-xt,h3.tp-xt,h2.tp-em,h3.tp-em{outline:0;background:none}"
    + ".tp-tag{display:inline-block;vertical-align:middle;margin-inline-start:8px;font:800 12px var(--body,'Assistant',sans-serif);border-radius:999px;padding:2px 10px;white-space:nowrap;line-height:1.5}"
    + ".tp-tag.xt{background:#8B5CF6;color:#fff}.tp-tag.em{background:#F59E0B;color:#1b1400}"
    + ".tp-note{display:flex;gap:10px;align-items:flex-start;border-radius:12px;padding:10px 14px;margin:14px 0 0;line-height:1.6;font-size:16px}"
    + ".tp-note.xt{border:1px solid color-mix(in srgb,#8B5CF6 55%,transparent);background:color-mix(in srgb,#8B5CF6 9%,var(--paper,#fff))}"
    + ".tp-note.em{border:1px solid color-mix(in srgb,#F59E0B 65%,transparent);background:color-mix(in srgb,#F59E0B 11%,var(--paper,#fff))}"
    + ".tp-note .i{font-size:19px;line-height:1.4}.tp-note a{color:inherit;font-weight:700}"
    + ".tp-q{display:inline-block;vertical-align:middle;margin-inline-start:8px;font:800 12px var(--body,'Assistant',sans-serif);color:#1b1400;background:#F59E0B;border-radius:999px;padding:1px 9px;white-space:nowrap}"
    + ".tp-cut{color:var(--muted,#5B6B78);margin:-4px 0 8px}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* frames, tags and the note at the top of the chapter */
  var busy = false;
  function decorate(){
    var main = document.getElementById("main"); if (!main || busy) return;
    var stack = main.querySelector(".stack"), ch = chapterId(); if (!stack || !ch) return;
    busy = true;
    try {
      stack.querySelectorAll(".tp-tag").forEach(function(x){ x.remove(); });
      stack.querySelectorAll(".tp-xt,.tp-em").forEach(function(x){ x.classList.remove("tp-xt", "tp-em"); });
      main.querySelectorAll(".tp-note").forEach(function(x){ x.remove(); });
      var xs = [], es = [];
      sections(stack, ch).forEach(function(s){
        var k = isXt(s.id) ? "xt" : isEm(s.id) ? "em" : null; if (!k) return;
        s.els.forEach(function(e){ e.classList.add("tp-" + k); });
        s.h.insertAdjacentHTML("beforeend", k === "xt" ? '<span class="tp-tag xt">✨ העשרה · לא למבחן</span>' : '<span class="tp-tag em">🎯 דגש של המרצה · צפוי במבחן</span>');
        if (!s.h.id) s.h.id = "tp-" + s.id.replace(/[^\w-]/g, "_");
        (k === "xt" ? xs : es).push(s);
      });
      var head = main.querySelector(".chap-head");
      if (head && (xs.length || es.length)) {
        var link = function(s){ return '<a href="#' + s.h.id + '" data-tp="' + s.h.id + '">' + esc(s.title.replace(/(✨|🎯).*$/, "").trim()) + '</a>'; };
        var html = "";
        if (es.length) html += '<div class="tp-note em"><span class="i" aria-hidden="true">🎯</span><div><b>המרצה שמה דגש גדול על ' + (es.length === 1 ? "נושא" : es.length + " נושאים") + ' בפרק הזה, ולכן יש סיכוי גבוה ' + (es.length === 1 ? "שיופיע" : "שיופיעו") + ' במבחן:</b> ' + es.map(link).join(", ") + '. ' + (es.length === 1 ? "הוא מסומן" : "הם מסומנים") + ' במסגרת כתומה.</div></div>';
        if (xs.length) html += '<div class="tp-note xt"><span class="i" aria-hidden="true">✨</span><div><b>' + (xs.length === 1 ? "נושא אחד בפרק הזה הוא העשרה ולא יופיע" : xs.length + " נושאים בפרק הזה הם העשרה ולא יופיעו") + ' במבחן:</b> ' + xs.map(link).join(", ") + '. ' + (xs.length === 1 ? "הוא מסומן" : "הם מסומנים") + ' במסגרת סגולה, ולא נשאלים בבוחן.</div></div>';
        head.insertAdjacentHTML("beforeend", html);
        head.querySelectorAll("[data-tp]").forEach(function(a){ a.onclick = function(e){ e.preventDefault(); var t = document.getElementById(a.getAttribute("data-tp")); if (t) t.scrollIntoView({behavior: "smooth", block: "start"}); }; });
      }
    } finally { busy = false; }
  }
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }

  var tagged = function(q){ return Array.isArray(q) && Array.isArray(q[4]) ? q[4] : []; };
  window.RT = {
    url: URL, hash: hash, clean: CLEAN, sections: sections, isXt: isXt, isEm: isEm,
    /* the chapter quiz without questions on enrichment topics */
    quiz: function(c){ return (c.quiz || []).filter(function(q){ return !tagged(q).some(isXt); }); },
    /* how many questions were taken out, as a line for the top of the quiz */
    cut: function(c){ var n = (c.quiz || []).length - window.RT.quiz(c).length; return n ? '<p class="tp-cut">' + (n === 1 ? "שאלה אחת על נושא העשרה הוסרה" : n + " שאלות על נושאי העשרה הוסרו") + ' מהבוחן.</p>' : ""; },
    emQ: function(q){ return tagged(q).some(isEm) ? '<span class="tp-q">🎯 דגש של המרצה</span>' : ""; },
    decorate: decorate
  };

  function start(){
    var main = document.getElementById("main"); if (!main) return;
    decorate();
    new MutationObserver(function(){ if (!busy) decorate(); }).observe(main, {childList: true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
  /* the marks arrive from the server after the page loads: if they changed, redraw the chapter (its quiz too) */
  document.addEventListener("runners:xt", function(){
    var x = load("runners.xt"), e = load("runners.et"), k = function(s){ return Array.from(s).sort().join(); };
    if (k(x) === k(XT) && k(e) === k(EM)) return;
    XT = x; EM = e;
    if (typeof window.render === "function") window.render(); else decorate();
  });
})();
