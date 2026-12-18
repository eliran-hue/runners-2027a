/* באנר הודעה בסרגל העליון (מתחת לשורת הלוגו), שהמנהל מגדיר בעמוד הניהול (לשונית "הודעות ובאנר").
   nav.js טוען את הקובץ למשתמשים מחוברים ומאושרים. ההגדרה מגיעה מ-/api/banner.php, ונשמרת גם ב-localStorage (runners.bn),
   כדי שהבאנר יופיע מיד בטעינת העמוד, בלי קפיצה.
   עד שני באנרים (מ-18/12/2026): באנר אחד לשני הקורסים (aud=all), או באנר נפרד לכל קורס (aud=branch / science).
   בכל עמוד מוצג לכל היותר באנר אחד: זה שמתאים לעמוד (here()).
   באנר שאפשר לסגור: הסגירה נשמרת לפי ה-id שלו (runners.bn.x, רשימה), ובאנר חדש (טקסט או קישור אחרים) מקבל id חדש ומופיע שוב.
   הטקסט בשורה אחת, והקישור וכפתור הסגירה בסוף השורה. טקסט שלא נכנס גולל כמו marquee (fit()).
   window.runnersBanner = {html(b), show(b | [b] | null), fit(root)}: עמוד הניהול משתמש בהם לתצוגה המקדימה ולעדכון מיד אחרי שמירה. */
(function(){
  if (window.runnersBanner) return;
  var TONE = {info: "📢", warn: "⚠️", ok: "✅", alert: "🚨"};
  var css = ""
    + ".bn{--bn:#1F5FD6;border-top:1px solid color-mix(in srgb,var(--bn) 30%,transparent);background:color-mix(in srgb,var(--bn) 13%,var(--paper,#fff));color:var(--ink,#1A2530)}"
    + ".bn.bn-warn{--bn:#D97706}.bn.bn-ok{--bn:#1F9D5B}.bn.bn-alert{--bn:#E5484D}.topbar.has-bn{padding-bottom:0}"
    + ":root[data-theme=dark] .bn{background:color-mix(in srgb,var(--bn) 22%,var(--paper,#111827))}"
    + "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .bn{background:color-mix(in srgb,var(--bn) 22%,var(--paper,#111827))}}"
    + ".bn-in{max-width:1100px;margin:0 auto;display:flex;align-items:center;gap:8px 12px;padding:8px max(16px,env(safe-area-inset-right,0px)) 8px max(16px,env(safe-area-inset-left,0px));font-size:15.5px;line-height:1.45}"
    + ".bn-ic{flex:none;font-size:17px}"
    /* the text stays on one line, with the link and the × at its end. Text that doesn't fit scrolls as a marquee (fit()) */
    + ".bn-t{flex:1 1 auto;font-weight:600;min-width:0;overflow:hidden;white-space:nowrap}.bn-trk{display:inline-flex}.bn-tx{white-space:nowrap}"
    + ".bn-t.mq{-webkit-mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent);mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent)}"
    + ".bn-t.mq .bn-tx{padding-inline-end:3em}.bn-t.mq .bn-trk{animation:bnMq var(--bn-d,12s) linear 1.2s infinite;will-change:transform}"
    + ".bn-t.mq:hover .bn-trk{animation-play-state:paused}"
    + "@keyframes bnMq{to{transform:translateX(var(--bn-to,0))}}"
    + "@media (prefers-reduced-motion:reduce){.bn-t{white-space:normal;overflow-wrap:anywhere}.bn-tx{white-space:normal}}"
    + ".bn-a{flex:none;font-weight:800;color:var(--bn);text-decoration:none;white-space:nowrap;border:1px solid color-mix(in srgb,var(--bn) 45%,transparent);border-radius:999px;padding:3px 12px;background:var(--paper,#fff)}"
    + ".bn-a:hover{background:color-mix(in srgb,var(--bn) 10%,var(--paper,#fff))}"
    + ":root[data-theme=dark] .bn-a{color:color-mix(in srgb,var(--bn) 55%,#fff)}"
    + "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .bn-a{color:color-mix(in srgb,var(--bn) 55%,#fff)}}"
    + ".bn-x{flex:none;width:30px;height:30px;border-radius:50%;border:0;background:transparent;color:var(--muted,#5B6B78);font-size:20px;line-height:1;cursor:pointer;display:grid;place-items:center}"
    + ".bn-x:hover{background:color-mix(in srgb,var(--bn) 15%,transparent);color:var(--ink,#1A2530)}"
    + ".bn-a:focus-visible,.bn-x:focus-visible{outline:3px solid var(--bn);outline-offset:2px}"
    + "@media (max-width:560px){.bn-in{gap:8px;font-size:14.5px;padding-top:6px;padding-bottom:6px}.bn-a{padding:2px 10px;font-size:14px}.bn-x{width:28px;height:28px;margin-inline-end:-6px}}"
    + "@media print{.bn{display:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]; }); }
  function html(b){
    var ext = /^https:/.test(b.link || "");
    return '<div class="bn-in"><span class="bn-ic" aria-hidden="true">' + (TONE[b.tone] || TONE.info) + '</span>'
      + '<span class="bn-t" dir="auto"><span class="bn-trk"><span class="bn-tx">' + esc(b.text) + '</span></span></span>'
      + (b.link ? '<a class="bn-a" href="' + esc(b.link) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(b.label || "לפרטים") + ' ←</a>' : "")
      + (b.close ? '<button type="button" class="bn-x" aria-label="סגירת ההודעה" title="סגירה">×</button>' : "")
      + '</div>';
  }
  /* Marquee: when the text is wider than its place in the line, a second copy is added after it and the pair scrolls
     in a loop (towards the reading direction's end: right in Hebrew). Paused on hover. With reduced motion the text wraps instead. */
  var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function fit(root){
    (root || document).querySelectorAll(".bn-t").forEach(function(t){
      var trk = t.querySelector(".bn-trk"); if (!trk) return;
      var cp = trk.querySelectorAll(".bn-tx"); for (var i = 1; i < cp.length; i++) cp[i].remove();
      t.classList.remove("mq");
      if (still || !t.clientWidth || trk.scrollWidth <= t.clientWidth + 1) return;
      t.classList.add("mq");
      var tx = trk.querySelector(".bn-tx"), c = tx.cloneNode(true); c.setAttribute("aria-hidden", "true"); trk.appendChild(c);
      var w = tx.getBoundingClientRect().width, rtl = getComputedStyle(t).direction === "rtl";
      t.style.setProperty("--bn-to", (rtl ? w : -w) + "px");
      t.style.setProperty("--bn-d", Math.max(6, w / 45).toFixed(1) + "s");
    });
  }
  var fitT = 0, lastW = window.innerWidth;
  window.addEventListener("resize", function(){ if (window.innerWidth === lastW) return; lastW = window.innerWidth; clearTimeout(fitT); fitT = setTimeout(function(){ fit(); }, 150); });
  function get(k){ try { return localStorage.getItem(k); } catch(e) { return null; } }
  function put(k, v){ try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch(e) {} }
  /* הבאנרים שנסגרו: רשימת id (בגרסה הקודמת: id יחיד כמחרוזת) */
  function shut(){ var v = get("runners.bn.x"); if (!v) return []; if (v.charAt(0) !== "[") return [v]; try { var a = JSON.parse(v); return Array.isArray(a) ? a : []; } catch(e) { return []; } }
  function closed(b){ return b.close && shut().indexOf(b.id) >= 0; }
  function shutAdd(id){ var a = shut().filter(function(x){ return x !== id; }); a.push(id); put("runners.bn.x", JSON.stringify(a.slice(-10))); }
  /* באנר לקורס אחד (aud) מוצג רק בעמודים של אותו קורס: לא בקורס השני, ולא בדף הבית או בשאר העמודים שמחוץ לקורסים. */
  function here(b){
    var a = b.aud || "all", m = location.pathname.match(/^\/(branch|science)(?:[\/_.]|$)/);
    return a === "all" || (!!m && m[1] === a);
  }
  function pick(x){
    var l = Array.isArray(x) ? x : (x ? [x] : []);
    for (var i = 0; i < l.length; i++) { var b = l[i]; if (b && b.text && !closed(b) && here(b)) return b; }
    return null;
  }
  function show(x){
    var bar = document.getElementById("topbar"); if (!bar) return;
    var el = document.getElementById("siteBanner"), b = pick(x);
    if (!b) { if (el) el.remove(); bar.classList.remove("has-bn"); return; }
    if (!el) { el = document.createElement("div"); el.id = "siteBanner"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "הודעה מהאתר"); bar.appendChild(el); }
    el.className = "bn bn-" + (TONE[b.tone] ? b.tone : "info");
    bar.classList.add("has-bn");
    el.innerHTML = html(b);
    fit(el);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ fit(el); });
    var xb = el.querySelector(".bn-x");
    if (xb) xb.onclick = function(){ shutAdd(b.id); el.remove(); bar.classList.remove("has-bn"); };
  }
  var cached = null;
  try { cached = JSON.parse(get("runners.bn") || "null"); } catch(e) {}
  if (cached) show(cached);
  function load(){
    fetch("/api/banner.php", {credentials: "same-origin", cache: "no-store"})
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(j){ if (!j || !j.ok) return; var l = j.banners || (j.banner ? [j.banner] : []); put("runners.bn", l.length ? JSON.stringify(l) : null); show(l); })
      .catch(function(){});
  }
  load();
  /* באנר חדש מגיע גם בלי לרענן: בדיקה כשחוזרים ללשונית, ולכל היותר פעם ב-5 דקות */
  var last = Date.now();
  document.addEventListener("visibilitychange", function(){ if (document.visibilityState === "visible" && Date.now() - last > 300000) { last = Date.now(); load(); } });
  window.runnersBanner = {html: html, show: show, fit: fit};
})();
