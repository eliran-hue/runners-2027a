/* משוב מהלומדים (כרגע בעמודי הקורס המדעי).
   כרטיס "רוצה לתת פידבק (או סתם להחמיא)? לחצ.י כאן" לפני הכותרת התחתונה של כל עמוד, ופריט בתפריט (nav.js קורא ל-window.runnersFeedback.open()).
   החלון: בחירה בין "משוב כללי" ל"העמוד הנוכחי" (עם שם העמוד והפרק הפתוח), וטקסט חופשי.
   נשלח ל-/api/feedback.php, שמוסיף את השם והמייל של המשתמש המחובר ושולח מייל למנהל. */
(function(){
  "use strict";
  if (window.runnersFeedback || window.runnersMessage) return;
  /* <script src="/feedback.js" data-cta="0">: no card and no menu item (the home page); only window.runnersMessage.open()
     for a message to the admin, e.g. asking for access from a locked course card: open({kind:"access", course:"branch"}). */
  var CTA = !(document.currentScript && document.currentScript.getAttribute("data-cta") === "0");
  var MAX = 2000, draft = "", kind = "general", drafts = {};
  var CNAME = {branch: "קורס הענפי", science: "קורס המדעי"};   /* after ל / ב: "לקורס הענפי" */

  var css = ""
    + ".fb-cta{max-width:var(--wrap,1100px);margin:18px auto 10px;padding:0 16px;box-sizing:border-box}"
    + ".fb-cta-box{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:var(--paper,#fff);border:1px solid var(--line,#D3DCE3);border-radius:18px;padding:14px 18px;box-shadow:var(--shadow-1,none)}"
    + ".fb-cta-ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:22px;flex:none;background:color-mix(in srgb,var(--accent,#1F5FD6) 14%,transparent)}"
    + ".fb-cta-t{flex:1;min-width:200px}.fb-cta-t b{display:block;font-size:17px;color:var(--ink,#1A2530)}.fb-cta-t span{color:var(--muted,#5B6B78);font-size:15px;line-height:1.5}"
    + ".fb-btn{font:700 15.5px var(--body,inherit);font-family:inherit;border-radius:999px;padding:10px 22px;min-height:44px;cursor:pointer;border:1px solid var(--accent,#1F5FD6);background:var(--accent,#1F5FD6);color:#fff;flex:none}"
    + ".fb-btn:hover{filter:brightness(1.08)}.fb-btn:focus-visible{outline:3px solid var(--accent,#1F5FD6);outline-offset:2px}"
    + ".fb{border:0;padding:0;background:transparent;max-width:min(500px,calc(100vw - 24px));width:100%;color:var(--ink,#111);max-height:calc(100dvh - 24px)}"
    + ".fb::backdrop{background:rgba(6,10,24,.55);backdrop-filter:blur(3px)}"
    + ".fb form{background:var(--paper,#fff);border:1px solid var(--line,#ddd);border-radius:20px;padding:20px 20px 16px;box-shadow:0 24px 60px rgba(0,0,0,.35);direction:rtl;text-align:right;font-family:var(--body,'Assistant',system-ui,sans-serif)}"
    + ".fb[open] form{animation:rdIn .18s ease-out}"
    + ".fb-hd{display:flex;align-items:center;gap:12px;margin-bottom:4px}"
    + ".fb-hd .fb-cta-ic{width:40px;height:40px;font-size:20px}"
    + ".fb h3{margin:0;font:800 19px var(--body,inherit);font-family:inherit;flex:1}"
    + ".fb-x{width:36px;height:36px;border-radius:10px;border:1px solid var(--line,#ddd);background:none;color:inherit;font-size:20px;line-height:1;cursor:pointer;flex:none}"
    + ".fb-who{margin:4px 0 14px;color:var(--muted,#5B6B78);font-size:14px;line-height:1.5}.fb-who b{color:var(--ink,#1A2530)}"
    + ".fb-seg{display:flex;gap:0;border:1px solid var(--line,#D3DCE3);border-radius:999px;padding:3px;margin:0 0 6px;background:var(--bg,transparent)}"
    + ".fb-seg label{flex:1;position:relative;cursor:pointer}"
    + ".fb-seg input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}"
    + ".fb-seg span{display:block;text-align:center;padding:8px 10px;border-radius:999px;font-weight:700;font-size:15px;color:var(--muted,#5B6B78);transition:background .15s,color .15s}"
    + ".fb-seg input:checked+span{background:var(--accent,#1F5FD6);color:#fff}"
    + ".fb-seg input:focus-visible+span{outline:3px solid var(--accent,#1F5FD6);outline-offset:2px}"
    + ".fb-pg{font-size:13.5px;color:var(--muted,#5B6B78);margin:0 4px 12px;min-height:20px}.fb-pg b{color:var(--ink,#1A2530);font-weight:700}"
    + ".fb-lb{display:block;font-weight:700;font-size:15px;margin:0 0 6px}"
    + ".fb textarea{width:100%;box-sizing:border-box;min-height:130px;resize:vertical;font:500 16px/1.6 var(--body,inherit);font-family:inherit;color:inherit;background:var(--bg,transparent);border:1px solid var(--line,#D3DCE3);border-radius:14px;padding:10px 12px}"
    + ".fb textarea:focus{outline:none;border-color:var(--accent,#1F5FD6);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent,#1F5FD6) 25%,transparent)}"
    + ".fb-meta{display:flex;justify-content:space-between;gap:10px;font-size:13px;color:var(--muted,#5B6B78);margin-top:4px}"
    + ".fb-err{color:#E5484D;font-weight:700}"
    + ".fb-act{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}"
    + ".fb-act button{font:700 15.5px var(--body,inherit);font-family:inherit;border-radius:999px;padding:9px 22px;min-height:42px;cursor:pointer;border:1px solid var(--line,#ccc);background:transparent;color:var(--ink,#111)}"
    + ".fb-act button.ok{background:var(--accent,#1F5FD6);border-color:var(--accent,#1F5FD6);color:#fff}"
    + ".fb-act button:disabled{opacity:.6;cursor:default}"
    + ".fb-act button:focus-visible,.fb-x:focus-visible{outline:3px solid var(--accent,#1F5FD6);outline-offset:2px}"
    + ".fb-done{text-align:center;padding:10px 0 4px}.fb-done .big{font-size:44px;line-height:1}.fb-done h3{margin:10px 0 6px}.fb-done p{margin:0;color:var(--muted,#5B6B78);line-height:1.6}"
    + ".fb-done .fb-act{justify-content:center}"
    + "@media (max-width:560px){.fb form{padding:16px 14px 14px}.fb-cta-box{padding:14px}.fb-btn{width:100%}}"
    + "@media print{.fb-cta{display:none}}"
    + "@media (prefers-reduced-motion:reduce){.fb[open] form{animation:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(x){ return String(x == null ? "" : x).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
  function clean(s){ return String(s || "").replace(/\s+/g, " ").trim(); }

  /* העמוד הנוכחי: הכותרת הראשית, והפרק הפתוח (#c=<id>) אם יש. */
  function pageInfo(){
    var h1 = document.querySelector("h1");
    var title = clean(h1 ? h1.textContent : document.title.split("·")[0]);
    var m = location.hash.match(/^#c=([\w-]+)$/), chapter = "";
    if (m) {
      var tab = document.querySelector('#rail [data-id="' + m[1] + '"]');
      if (tab) { var t = tab.cloneNode(true); [].forEach.call(t.querySelectorAll(".done,[class*=tag],[class*=rib]"), function(x){ x.remove(); }); chapter = clean(t.textContent); }
    }
    return {page: location.pathname + (m ? "#c=" + m[1] : ""), title: title, chapter: chapter};
  }

  function open(o){
    if (document.querySelector("dialog.fb")) return;
    o = (o && o.kind === "access" && CNAME[o.course]) ? o : null;   /* a message asking for access to a course */
    var a = window.runnersAuth || {}, info = pageInfo();
    var d = document.createElement("dialog");
    if (!d.showModal) { location.href = "mailto:eliranh84@gmail.com?subject=" + encodeURIComponent("משוב על האתר"); return; }
    d.className = "fb"; d.setAttribute("aria-labelledby", "fbT");
    var who = a.email ? 'נשלח בשם: <b>' + esc(a.name || a.email) + '</b>' + (a.name ? ' · ' + esc(a.email) : "") : "";
    var where = info.title + (info.chapter ? " · " + info.chapter : "");
    d.innerHTML = '<form method="dialog" novalidate>'
      + '<div class="fb-hd"><div class="fb-cta-ic" aria-hidden="true">' + (o ? "✉️" : "💬") + '</div><h3 id="fbT">' + (o ? "הודעה למנהל האתר" : "משוב על האתר") + '</h3><button type="button" class="fb-x" aria-label="סגירה">×</button></div>'
      + '<p class="fb-who">' + (who || "המשוב מגיע ישירות לאלירן, שבנה את האתר.") + '</p>'
      + (o ? '<p class="fb-pg">בנושא: <b>בקשת גישה ל' + CNAME[o.course] + '</b></p>'
           : '<div class="fb-seg" role="radiogroup" aria-label="על מה המשוב?">'
      + '<label><input type="radio" name="fbk" value="general"' + (kind === "general" ? " checked" : "") + '><span>משוב כללי</span></label>'
      + '<label><input type="radio" name="fbk" value="page"' + (kind === "page" ? " checked" : "") + '><span>העמוד הנוכחי</span></label></div>'
      + '<p class="fb-pg" aria-live="polite"></p>')
      + '<label class="fb-lb" for="fbText">' + (o ? "ההודעה שלך" : "מה תרצו לספר?") + '</label>'
      + '<textarea id="fbText" maxlength="' + MAX + '" placeholder="' + (o ? "כתבו כאן את ההודעה לאלירן" : "משהו לא ברור, טעות שמצאתם, מה עזר לכם, רעיון לשיפור…") + '"></textarea>'
      + '<div class="fb-meta"><span class="fb-err" role="alert"></span><span class="fb-cnt"></span></div>'
      + '<div class="fb-act"><button type="submit" class="ok">שליחה</button><button type="button" class="fb-cancel">ביטול</button></div>'
      + '</form>';
    document.body.appendChild(d);
    var f = d.querySelector("form"), ta = d.querySelector("textarea"), pg = d.querySelector(".fb-pg"),
        err = d.querySelector(".fb-err"), cnt = d.querySelector(".fb-cnt"), send = d.querySelector("button.ok");
    var dk = o ? "access:" + o.course : "";
    ta.value = o ? (drafts[dk] != null ? drafts[dk] : "היי אלירן, אני משתתף/ת ב" + CNAME[o.course] + " ואשמח לקבל גישה לחומרים שלו באתר. תודה!") : draft;
    function paintPg(){
      if (o) return;
      kind = f.querySelector("input[name=fbk]:checked").value;
      pg.innerHTML = kind === "page" ? 'על העמוד: <b>' + esc(where) + '</b>' : "הערה, רעיון או שאלה על האתר כולו";
    }
    function paintCnt(){ var n = ta.value.length; cnt.textContent = n > MAX - 300 ? n + "/" + MAX : ""; }
    paintPg(); paintCnt();
    [].forEach.call(f.querySelectorAll("input[name=fbk]"), function(r){ r.onchange = paintPg; });
    ta.oninput = function(){ if (o) drafts[dk] = ta.value; else draft = ta.value; err.textContent = ""; paintCnt(); };
    function shut(){ d.close(); }
    d.querySelector(".fb-x").onclick = shut;
    d.querySelector(".fb-cancel").onclick = shut;
    d.addEventListener("click", function(e){ if (e.target === d) shut(); });
    d.addEventListener("close", function(){ d.remove(); });
    f.onsubmit = function(e){
      e.preventDefault();
      var text = ta.value.trim();
      if (text.length < 2) { err.textContent = "כתבו כמה מילים לפני השליחה."; ta.focus(); return; }
      send.disabled = true; send.textContent = "שולח…"; err.textContent = "";
      var body = o ? {kind: "access", course: o.course, text: text} : {kind: kind, text: text, page: info.page, title: info.title, chapter: info.chapter};
      fetch("/api/feedback.php", {method: "POST", credentials: "same-origin", cache: "no-store", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)})
        .then(function(r){ return r.json().catch(function(){ return {ok: false, error: "server"}; }); })
        .then(function(j){
          if (!j || !j.ok) throw new Error((j && j.error) || "server");
          if (o) delete drafts[dk]; else draft = "";
          document.dispatchEvent(new CustomEvent("runners:feedback-sent", {detail: {id: j.id}}));
          f.innerHTML = '<div class="fb-done"><div class="big" aria-hidden="true">🙏</div><h3 id="fbT">' + (o ? "ההודעה נשלחה" : "תודה! המשוב נשלח") + '</h3>'
            + '<p>הוא הגיע ישירות לאלירן. כשהוא יענה, התשובה תקפוץ לכם כאן באתר, והיא תחכה גם במעטפה ✉️ שבסרגל העליון.</p>'
            + '<div class="fb-act"><button type="button" class="ok">סגירה</button></div></div>';
          var ok = f.querySelector("button.ok"); ok.onclick = shut; ok.focus();
        })
        .catch(function(e){
          var c = e && e.message;
          err.textContent = c === "rate_limited" ? "נשלחו כמה משובים ברצף. אפשר לנסות שוב בעוד כמה דקות."
            : c === "not_authenticated" ? "פג תוקף הכניסה. רעננו את העמוד והתחברו מחדש (הטקסט נשמר עד אז)."
            : c === "too_long" ? "הטקסט ארוך מדי (עד " + MAX + " תווים)."
            : "השליחה לא הצליחה. בדקו את החיבור ונסו שוב.";
          send.disabled = false; send.textContent = "שליחה";
        });
    };
    d.showModal();
    ta.focus();
  }

  function mount(){
    if (document.querySelector(".fb-cta")) return;
    var w = document.createElement("section");
    w.className = "fb-cta"; w.setAttribute("aria-label", "משוב");
    w.innerHTML = '<div class="fb-cta-box"><div class="fb-cta-ic" aria-hidden="true">💬</div>'
      + '<div class="fb-cta-t"><b>רוצה לתת פידבק (או סתם להחמיא)?</b><span>משהו לא ברור, טעות שמצאת, רעיון לשיפור או ממש עפת על משהו שראית?<br>אשמח לשמוע.</span></div>'
      + '<button type="button" class="fb-btn">לחצ.י כאן</button></div>';
    w.querySelector("button").onclick = open;
    var foot = document.querySelector("body > footer, footer.wrap");
    if (foot && foot.parentNode) foot.parentNode.insertBefore(w, foot); else document.body.appendChild(w);
  }

  window.runnersMessage = {open: open};
  if (!CTA) return;
  window.runnersFeedback = {open: open};
  document.dispatchEvent(new CustomEvent("runners:feedback"));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
