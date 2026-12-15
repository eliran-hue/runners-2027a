/* ההודעות שלי: מעטפה בסרגל העליון, חלון שיחות, וחלון שקופץ כשאלירן עונה על משוב.
   נטען מ-nav.js לכל משתמש מחובר ומאושר (בכל עמודי האתר). הנתונים מ-/api/inbox.php.
   - המעטפה מופיעה לכל משתמש מאושר, עם מספר התשובות שעוד לא נקראו. ממנה אפשר גם לכתוב לאלירן הודעה אישית (kind:"msg", לא משוב).
   - הודעת "ברוכים הבאים" בכניסה הראשונה אחרי האישור (welcome מ-inbox.php; בסגירה: action "welcome").
   - תשובה חדשה קופצת בטעינת עמוד, ובבדיקה חוזרת כל דקה בזמן שהעמוד פתוח (ורק אם יש שיחות).
   - למנהל: המעטפה מראה גם את המשובים שעוד לא פתח, וקישור ללשונית "משובים" בעמוד הניהול. */
(function(){
  "use strict";
  if (window.runnersInbox) return;
  var POLL = 60000, state = {threads: [], unread: 0, admin: 0, pending: 0}, btn = null, ubtn = null, popped = {}, timer = null, dlg = null, cur = null, drafts = {};
  var auth = function(){ return window.runnersAuth || {}; };

  var css = ""
    + ".ib-btn{position:relative;width:40px;height:40px;border-radius:12px;border:1px solid var(--line,#D3DCE3);background:var(--paper,#fff);color:var(--ink,#1A2530);cursor:pointer;display:grid;place-items:center;flex:none}"
    + ".ib-btn[hidden]{display:none}a.ib-btn{text-decoration:none}"
    + ".ib-btn:hover{border-color:var(--accent,#1F5FD6);color:var(--accent,#1F5FD6)}.ib-btn:focus-visible{outline:3px solid var(--accent,#1F5FD6);outline-offset:2px}"
    + ".ib-btn svg{width:21px;height:21px}"
    + ".ib-btn .ib-n{position:absolute;top:-6px;inset-inline-end:-6px;min-width:19px;height:19px;padding:0 5px;box-sizing:border-box;border-radius:999px;background:#E5484D;color:#fff;font:800 11.5px/19px 'Assistant',system-ui,sans-serif;text-align:center;box-shadow:0 0 0 2px var(--paper,#fff)}"
    + ".ib-btn.has svg{animation:ibWig 1.4s ease-in-out 2}@keyframes ibWig{0%,60%,100%{transform:none}10%,30%{transform:rotate(-12deg)}20%,40%{transform:rotate(12deg)}}"
    + ".ib{border:0;padding:0;background:transparent;width:min(560px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 32px);color:var(--ink,#111);overflow:visible}"
    + ".ib::backdrop{background:rgba(6,10,24,.55);backdrop-filter:blur(3px)}"
    + ".ib-box{background:var(--paper,#fff);border:1px solid var(--line,#ddd);border-radius:20px;box-shadow:0 24px 60px rgba(0,0,0,.35);direction:rtl;text-align:right;display:flex;flex-direction:column;max-height:calc(100dvh - 32px);overflow:hidden;font-family:var(--body,'Assistant',system-ui,sans-serif)}"
    + ".ib[open] .ib-box{animation:rdIn .18s ease-out}"
    + ".ib-hd{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line,#ddd)}"
    + ".ib-hd h3{margin:0;flex:1;font:800 18px var(--body,inherit);font-family:inherit;min-width:0}"
    + ".ib-ic{width:40px;height:40px;border-radius:13px;display:grid;place-items:center;font-size:20px;flex:none;background:color-mix(in srgb,var(--accent,#1F5FD6) 14%,transparent)}"
    + ".ib-x,.ib-back{height:36px;min-width:36px;border-radius:10px;border:1px solid var(--line,#ddd);background:none;color:inherit;font:700 15px inherit;font-family:inherit;line-height:1;cursor:pointer;flex:none;padding:0 10px}"
    + ".ib-x{font-size:20px;padding:0}"
    + ".ib-body{overflow:auto;padding:12px 14px 16px;overscroll-behavior:contain}"
    + ".ib-adm{display:flex;align-items:center;gap:8px;text-decoration:none;color:var(--accent,#1F5FD6);font-weight:700;padding:10px 12px;border:1px dashed var(--accent,#1F5FD6);border-radius:12px;margin-bottom:12px}"
    + ".ib-adm b{margin-inline-start:auto;background:#E5484D;color:#fff;border-radius:999px;padding:0 8px;font-size:13px}"
    + ".ib-t{display:block;width:100%;text-align:inherit;font:inherit;color:inherit;background:none;border:1px solid var(--line,#D3DCE3);border-radius:14px;padding:11px 13px;cursor:pointer;margin-bottom:8px;position:relative}"
    + ".ib-t:hover{border-color:var(--accent,#1F5FD6)}.ib-t:focus-visible,.ib-x:focus-visible,.ib-back:focus-visible,.ib-act button:focus-visible{outline:3px solid var(--accent,#1F5FD6);outline-offset:2px}"
    + ".ib-t.new{border-color:var(--accent,#1F5FD6);background:color-mix(in srgb,var(--accent,#1F5FD6) 7%,transparent)}"
    + ".ib-t .r1{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;font-size:13.5px;color:var(--muted,#5B6B78)}"
    + ".ib-t .r1 b{color:var(--ink,#1A2530);font-size:15px}.ib-t .r1 .d{margin-inline-start:auto}"
    + ".ib-t .sn{margin-top:4px;font-size:15px;line-height:1.5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}"
    + ".ib-st{display:inline-block;margin-top:6px;font-size:12.5px;font-weight:700;border-radius:999px;padding:1px 9px;border:1px solid var(--line,#D3DCE3);color:var(--muted,#5B6B78)}"
    + ".ib-st.ans{border-color:color-mix(in srgb,#2FB67C 60%,transparent);color:#2FB67C}"
    + ".ib-st.nw{background:#E5484D;border-color:#E5484D;color:#fff}"
    + ".ib-empty{color:var(--muted,#5B6B78);text-align:center;padding:24px 8px;line-height:1.6}"
    + ".ib-sub{font-size:13.5px;color:var(--muted,#5B6B78);margin:0 2px 10px}.ib-sub a{color:var(--accent,#1F5FD6);font-weight:700}"
    + ".ib-ms{display:flex;flex-direction:column;gap:8px}"
    + ".ib-m{max-width:86%;border-radius:16px;padding:9px 13px;line-height:1.6;font-size:15.5px}"
    + ".ib-m p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}"
    + ".ib-m small{display:block;font-size:12px;color:var(--muted,#5B6B78);margin-bottom:2px;font-weight:700}"
    + ".ib-m.me{align-self:flex-start;background:color-mix(in srgb,var(--accent,#1F5FD6) 13%,var(--paper,#fff));border-start-start-radius:5px}"
    + ".ib-m.ad{align-self:flex-end;background:var(--paper,#fff);border:1px solid var(--line,#D3DCE3);border-start-end-radius:5px}"
    + ".ib-m.ad small{color:var(--accent,#1F5FD6)}"
    + ".ib-m.fresh{box-shadow:0 0 0 2px color-mix(in srgb,var(--accent,#1F5FD6) 45%,transparent)}"
    + ".ib-q{border-inline-start:3px solid var(--line,#D3DCE3);padding:2px 10px;margin:0 0 10px;color:var(--muted,#5B6B78);font-size:14px;line-height:1.55}"
    + ".ib-q small{display:block;font-weight:700}"
    + ".ib-q span{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-wrap}"
    + ".ib-pop + .ib-pop{margin-top:16px;padding-top:14px;border-top:1px solid var(--line,#ddd)}"
    + ".ib-form{margin-top:14px}"
    + ".ib-form textarea{width:100%;box-sizing:border-box;min-height:86px;resize:vertical;font:500 16px/1.6 inherit;font-family:inherit;color:inherit;background:var(--bg,transparent);border:1px solid var(--line,#D3DCE3);border-radius:14px;padding:9px 12px}"
    + ".ib-form textarea:focus{outline:none;border-color:var(--accent,#1F5FD6);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent,#1F5FD6) 25%,transparent)}"
    + ".ib-err{color:#E5484D;font-weight:700;font-size:13.5px;min-height:0;margin-top:4px}"
    + ".ib-act{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}"
    + ".ib-act button{font:700 15px inherit;font-family:inherit;border-radius:999px;padding:9px 20px;min-height:42px;cursor:pointer;border:1px solid var(--line,#ccc);background:transparent;color:var(--ink,#111)}"
    + ".ib-act button.ok{background:var(--accent,#1F5FD6);border-color:var(--accent,#1F5FD6);color:#fff}"
    + ".ib-act button:disabled{opacity:.6;cursor:default}"
    + ".ib-ft{border-top:1px solid var(--line,#ddd);padding:10px 14px}"
    + ".ib-pophd{text-align:center;padding:18px 16px 6px}.ib-pophd .big{font-size:42px;line-height:1}.ib-pophd h3{margin:8px 0 2px;font:800 20px inherit;font-family:inherit}.ib-pophd p{margin:0;color:var(--muted,#5B6B78)}"
    + "@media (max-width:560px){.ib{width:calc(100vw - 16px)}.ib-m{max-width:92%}}"
    + "@media (prefers-reduced-motion:reduce){.ib[open] .ib-box,.ib-btn.has svg{animation:none}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function esc(x){ return String(x == null ? "" : x).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]; }); }
  /* "2026-12-15 08:57:00" → "15/12 08:57" (עם שנה אם לא השנה) */
  function when(s){
    var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(s || ""); if (!m) return "";
    var today = new Date().toLocaleDateString("sv-SE");
    var d = (m[1] + "-" + m[2] + "-" + m[3]) === today ? "היום" : m[3] + "/" + m[2] + (+m[1] !== new Date().getFullYear() ? "/" + m[1] : "");
    return d + " " + m[4] + ":" + m[5];
  }
  function api(body){
    var o = {credentials: "same-origin", cache: "no-store"};
    if (body) { o.method = "POST"; o.headers = {"Content-Type": "application/json"}; o.body = JSON.stringify(body); }
    return fetch("/api/inbox.php", o).then(function(r){ return r.json().catch(function(){ return {ok: false, error: "server"}; }); })
      .then(function(j){ if (!j || !j.ok) throw new Error((j && j.error) || "server"); return j; });
  }
  function about(t){ return t.kind === "admin" ? "📣 " + (t.title || "הודעה מאלירן") : t.kind === "welcome" ? "👋 ברוכים הבאים" : t.kind === "msg" ? "✉️ הודעה אישית" : t.kind === "access" ? "🔒 " + (t.title || "בקשת גישה") : t.kind === "page" ? (t.title || "עמוד באתר") : "משוב כללי"; }
  function unseen(t){ return t.msgs.filter(function(m){ return m.a === 1 && !m.seen; }); }
  var welcome = null, welcomed = false;
  function setData(j){ state.threads = j.threads || []; state.unread = j.unread || 0; welcome = j.welcome || null; paint(); }

  /* ---------- המעטפה ---------- */
  var ENV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>';
  function mountBtn(){
    if (btn && document.body.contains(btn)) return btn;
    var host = document.getElementById("topActions"); if (!host) return null;
    btn = document.createElement("button"); btn.type = "button"; btn.className = "ib-btn"; btn.hidden = true;
    btn.innerHTML = ENV + '<span class="ib-n" hidden></span>';
    /* למנהל המעטפה מובילה ישר ללשונית "משובים" בעמוד הניהול (אין לו למי לכתוב מכאן) */
    btn.onclick = function(){
      if (!auth().admin) { openInbox(); return; }
      if (/^\/admin\/?$/.test(location.pathname)) { location.hash = "#feedback"; window.dispatchEvent(new HashChangeEvent("hashchange")); }
      else location.href = "/admin/#feedback";
    };
    var acct = host.querySelector(".acct-btn");
    host.insertBefore(btn, acct || null);
    return btn;
  }
  /* למנהל בלבד: אייקון משתמש עם מספר בקשות ההרשמה שממתינות לאישור. מופיע רק כשיש כאלה, ומוביל לרשימה בעמוד הניהול */
  var USR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="8" r="4"/><path d="M3 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/><path d="M19 8v6M16 11h6"/></svg>';
  function paintPending(){
    var n = auth().admin ? state.pending : 0;
    if (!n) { if (ubtn) ubtn.hidden = true; return; }
    if (!ubtn || !document.body.contains(ubtn)) {
      if (!btn || !btn.parentNode) return;
      ubtn = document.createElement("a"); ubtn.className = "ib-btn ib-usr"; ubtn.href = "/admin/#pending";
      ubtn.innerHTML = USR + '<span class="ib-n"></span>';
      btn.parentNode.insertBefore(ubtn, btn.nextSibling);
    }
    ubtn.hidden = false;
    ubtn.querySelector(".ib-n").textContent = n > 9 ? "9+" : n;
    var t = n === 1 ? "בקשת הרשמה אחת ממתינה לאישור" : n + " בקשות הרשמה ממתינות לאישור";
    ubtn.setAttribute("aria-label", t); ubtn.title = t;
  }
  function paint(){
    var b = mountBtn(); if (!b) return;
    var a = auth(), n = state.unread + (a.admin ? state.admin : 0);
    b.hidden = false;   /* every approved user: the envelope is also where a personal message is written */
    var badge = b.querySelector(".ib-n"); badge.hidden = !n; badge.textContent = n > 9 ? "9+" : n;
    b.classList.toggle("has", !!state.unread);
    var lb = a.admin ? "משובים והודעות בעמוד הניהול" : "ההודעות שלי";
    b.setAttribute("aria-label", lb + (n ? " (" + n + " חדשות)" : ""));
    b.title = lb;
    paintPending();
  }

  /* ---------- טעינה ובדיקה חוזרת ---------- */
  function load(){
    var a = auth(); if (!a.email || a.pending) return Promise.resolve();
    var adm = a.admin ? fetch("/api/admin_feedback.php?count=1", {credentials: "same-origin", cache: "no-store"})
      .then(function(r){ return r.json(); }).then(function(j){ state.admin = (j && j.unread) || 0; state.pending = (j && j.pending) || 0; }).catch(function(){}) : Promise.resolve();
    return Promise.all([api().then(setData), adm]).then(function(){ paint(); if (!maybeWelcome()) maybePop(); schedule(); }).catch(function(){ schedule(); });
  }
  function schedule(){
    clearTimeout(timer);
    if (!state.threads.length && !auth().admin) return;   /* אין שיחות: אין מה לבדוק עד שישלח משוב */
    timer = setTimeout(function(){ if (document.visibilityState === "visible") load(); else schedule(); }, POLL);
  }
  document.addEventListener("visibilitychange", function(){ if (document.visibilityState === "visible" && (state.threads.length || auth().admin)) load(); });
  document.addEventListener("runners:feedback-sent", function(){ load(); });
  document.addEventListener("runners:auth", function(){ var a = auth(); if (!a.email || a.pending) { state = {threads: [], unread: 0, admin: 0, pending: 0}; paint(); } else load(); });

  /* ---------- ברוכים הבאים: פעם אחת, בכניסה הראשונה אחרי האישור ---------- */
  function maybeWelcome(){
    if (!welcome || welcomed) return false;
    if (busy()) { setTimeout(function(){ if (!maybeWelcome()) maybePop(); }, 4000); return true; }
    welcomed = true;
    var d = document.createElement("dialog"); d.className = "ib"; d.setAttribute("aria-labelledby", "ibWT");
    d.innerHTML = '<div class="ib-box"><div class="ib-pophd"><div class="big" aria-hidden="true">👋</div><h3 id="ibWT">שלום' + (welcome.name ? " " + esc(welcome.name) : "") + '</h3></div>'
      + '<div class="ib-body" style="text-align:center;font-size:17px;line-height:1.7"><p style="margin:0 0 8px">איזה כיף שהצטרפת לאתר, שיהיה לך ים בהצלחה.</p>'
      + '<p style="margin:0">ואם יש לך פידבקים, חידודים, שאלות - אפשר לשלוח מכל עמוד באתר (ממש למטה 👇👇)</p></div>'
      + '<div class="ib-ft"><div class="ib-act" style="margin:0;justify-content:center"><button type="button" class="ok">תודה, מתחילים!</button></div></div></div>';
    document.body.appendChild(d);
    d.querySelector("button.ok").onclick = function(){ d.close(); };
    d.addEventListener("click", function(e){ if (e.target === d) d.close(); });
    d.addEventListener("close", function(){ d.remove(); api({action: "welcome"}).then(setData).catch(function(){}); setTimeout(maybePop, 400); });
    d.showModal(); d.querySelector("button.ok").focus();
    return true;
  }

  /* ---------- חלון שקופץ: תשובה חדשה ---------- */
  function busy(){ return !!document.querySelector("dialog[open]") || !!document.querySelector(".tb-drawer.open"); }
  function maybePop(){
    var fresh = state.threads.filter(function(t){ return unseen(t).some(function(m){ return !popped[m.id]; }); });
    if (!fresh.length) return;
    if (busy()) { setTimeout(maybePop, 6000); return; }
    fresh.forEach(function(t){ unseen(t).forEach(function(m){ popped[m.id] = 1; }); });
    var many = fresh.reduce(function(a, t){ return a + unseen(t).length; }, 0) > 1;
    /* הודעה שאלירן שלח (kind admin, בלי הודעה קודמת של הלומד) היא לא "תשובה" */
    var isNew = function(t){ return t.kind === "admin" && t.msgs[0] === unseen(t)[0]; };
    var allNew = fresh.every(isNew), someNew = fresh.some(isNew);
    var head = allNew ? (many ? "הודעות חדשות מאלירן" : "הודעה חדשה מאלירן") : someNew ? "יש לך הודעות חדשות מאלירן!" : (many ? "יש לך תשובות חדשות מאלירן!" : "אלירן ענה לך!");
    var sub = allNew ? (fresh.length === 1 ? fresh[0].title || "" : "") : someNew ? "" : "על המשוב ששלחת באתר";
    var d = document.createElement("dialog"); d.className = "ib"; d.setAttribute("aria-labelledby", "ibPopT");
    d.innerHTML = '<div class="ib-box"><div class="ib-pophd"><div class="big" aria-hidden="true">' + (allNew ? "📣" : "💌") + '</div><h3 id="ibPopT">' + head + '</h3>' + (sub ? '<p dir="auto">' + esc(sub) + '</p>' : "") + '</div>'
      + '<div class="ib-body">' + fresh.map(function(t){
          var news = unseen(t), first = news[0], prev = null;
          for (var i = 0; i < t.msgs.length && t.msgs[i] !== first; i++) if (t.msgs[i].a === 0) prev = t.msgs[i];
          return '<div class="ib-pop">' + (isNew(t) && !(allNew && fresh.length === 1) ? '<div class="ib-q"><small>' + esc(about(t)) + '</small></div>' : "") + (prev ? '<div class="ib-q"><small>ההודעה שלך (' + esc(when(prev.at)) + ', ' + esc(about(t)) + '):</small><span dir="auto">' + esc(prev.t) + '</span></div>' : "")
            + '<div class="ib-ms">' + news.map(function(m){ return '<div class="ib-m ad"><small>אלירן · ' + esc(when(m.at)) + '</small><p dir="auto">' + esc(m.t) + '</p></div>'; }).join("") + '</div></div>';
        }).join("") + '</div>'
      + '<div class="ib-ft"><div class="ib-act" style="margin:0"><button type="button" class="ok" value="ok">תודה! 🙏</button>'
      + '<button type="button" value="reply">' + (fresh.length === 1 ? "להגיב" : "לכל ההודעות") + '</button></div></div></div>';
    document.body.appendChild(d);
    var ids = fresh.map(function(t){ return t.id; }), next = null;
    d.addEventListener("click", function(e){
      var b = e.target.closest && e.target.closest("button[value]");
      if (b) { next = b.value === "reply" ? (fresh.length === 1 ? fresh[0].id : 0) : null; d.close(); return; }
      if (e.target === d) d.close();
    });
    d.addEventListener("close", function(){
      d.remove();
      api({action: "seen", ids: ids}).then(setData).catch(function(){});
      if (next !== null) openInbox(next || null);
    });
    d.showModal();
    d.querySelector("button.ok").focus();
  }

  /* ---------- חלון ההודעות ---------- */
  function openInbox(threadId){
    if (dlg) { show(threadId); return; }
    dlg = document.createElement("dialog"); dlg.className = "ib"; dlg.setAttribute("aria-labelledby", "ibT");
    dlg.innerHTML = '<div class="ib-box"><div class="ib-hd"></div><div class="ib-body"></div><div class="ib-ft" hidden></div></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function(e){ if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function(){ dlg.remove(); dlg = null; cur = null; });
    show(threadId || null);
    dlg.showModal();
    load();   /* רענון ברקע */
  }
  function head(back, title){
    return (back ? '<button type="button" class="ib-back" data-back>→ כל ההודעות</button>' : '<div class="ib-ic" aria-hidden="true">💌</div>')
      + '<h3 id="ibT">' + esc(title) + '</h3><button type="button" class="ib-x" aria-label="סגירה">×</button>';
  }
  function show(id){
    if (!dlg) return;
    cur = id || null;
    var hd = dlg.querySelector(".ib-hd"), bd = dlg.querySelector(".ib-body"), ft = dlg.querySelector(".ib-ft"), a = auth();
    var t = cur && state.threads.filter(function(x){ return x.id === cur; })[0];
    if (cur && !t) cur = null;
    if (!cur) {
      hd.innerHTML = head(false, "ההודעות שלי");
      var list = state.threads.map(function(t){
        var last = t.msgs[t.msgs.length - 1], nw = unseen(t).length;
        /* "ממתין לתשובה" רק עד שאלירן עונה. תגובה של הלומד אחרי זה לא מחזירה את השיחה להמתנה. */
        var answered = t.msgs.some(function(m){ return m.a === 1; });
        var mine = t.msgs.some(function(m){ return m.a === 0; });
        var stt = nw ? '<span class="ib-st nw">' + (t.kind === "admin" && !mine ? "הודעה חדשה" : "תשובה חדשה") + '</span>' : ((t.kind === "welcome" || t.kind === "admin") && !mine) ? "" : answered ? '<span class="ib-st ans">✓ אלירן ענה</span>' : '<span class="ib-st">ממתין לתשובה</span>';
        return '<button type="button" class="ib-t' + (nw ? " new" : "") + '" data-t="' + t.id + '"><div class="r1"><b>' + esc(about(t)) + '</b><span class="d">' + esc(when(t.upd)) + '</span></div>'
          + '<div class="sn" dir="auto">' + esc((last.a === 1 ? "אלירן: " : "") + last.t) + '</div>' + stt + '</button>';
      }).join("");
      bd.innerHTML = (a.admin ? '<a class="ib-adm" href="/admin/#feedback"><span aria-hidden="true">⚙️</span>כל המשובים בעמוד הניהול' + (state.admin ? '<b>' + state.admin + ' חדשים</b>' : "") + '</a>' : "")
        + (list || '<p class="ib-empty">עוד אין לך הודעות.<br>אפשר לכתוב כאן לאלירן הודעה אישית, או לשלוח משוב מכל עמוד באתר (ממש למטה).</p>');
      ft.hidden = false;
      ft.innerHTML = '<div class="ib-act" style="margin:0"><button type="button" class="ok" data-write>✉️ הודעה חדשה לאלירן</button>' + (window.runnersFeedback ? '<button type="button" data-new>+ משוב על האתר</button>' : "") + '</div>';
    } else {
      hd.innerHTML = head(true, about(t));
      var nwIds = {}; unseen(t).forEach(function(m){ nwIds[m.id] = 1; });
      bd.innerHTML = '<p class="ib-sub">' + (t.kind === "page" && t.page ? '<a href="' + esc(t.page) + '">לעמוד ←</a> · ' : "") + (t.kind === "welcome" || t.kind === "admin" ? 'התקבלה ' : 'נפתח ') + esc(when(t.at)) + '</p>'
        + '<div class="ib-ms">' + t.msgs.map(function(m){
            return '<div class="ib-m ' + (m.a ? "ad" : "me") + (nwIds[m.id] ? " fresh" : "") + '"><small>' + (m.a ? "אלירן" : "את/ה") + ' · ' + esc(when(m.at)) + '</small><p dir="auto">' + esc(m.t) + '</p></div>';
          }).join("") + '</div>'
        + '<form class="ib-form" novalidate><label for="ibReply" style="font-weight:700;font-size:14.5px">להגיב</label>'
        + '<textarea id="ibReply" maxlength="2000" placeholder="כתיבת תגובה לאלירן…"></textarea><div class="ib-err" role="alert"></div>'
        + '<div class="ib-act"><button type="submit" class="ok">שליחת תגובה</button></div></form>';
      ft.hidden = true; ft.innerHTML = "";
      var ta = bd.querySelector("textarea"); ta.value = drafts[t.id] || "";
      ta.oninput = function(){ drafts[t.id] = ta.value; bd.querySelector(".ib-err").textContent = ""; };
      bd.querySelector("form").onsubmit = function(e){ e.preventDefault(); send(t.id, bd); };
      setTimeout(function(){ var ms = bd.querySelector(".ib-ms"); if (ms) bd.scrollTop = ms.offsetTop + ms.offsetHeight - bd.clientHeight + 150; }, 0);
      if (unseen(t).length) { unseen(t).forEach(function(m){ popped[m.id] = 1; }); api({action: "seen", ids: [t.id]}).then(function(j){ setData(j); }).catch(function(){}); }
    }
    hd.querySelector(".ib-x").onclick = function(){ dlg.close(); };
    var bk = hd.querySelector("[data-back]"); if (bk) bk.onclick = function(){ show(null); var f = bd.querySelector(".ib-t"); if (f) f.focus(); };
    [].forEach.call(bd.querySelectorAll("[data-t]"), function(x){ x.onclick = function(){ show(+x.getAttribute("data-t")); var b2 = dlg.querySelector("[data-back]"); if (b2) b2.focus(); }; });
    var nb = ft.querySelector("[data-new]"); if (nb) nb.onclick = function(){ dlg.close(); window.runnersFeedback.open(); };
    var wb = ft.querySelector("[data-write]"); if (wb) wb.onclick = function(){ compose(); };
  }
  /* a new personal message to Eliran (not feedback): feedback.php kind "msg"; it opens as a conversation */
  function compose(){
    if (!dlg) return;
    cur = "new";
    var hd = dlg.querySelector(".ib-hd"), bd = dlg.querySelector(".ib-body"), ft = dlg.querySelector(".ib-ft");
    hd.innerHTML = head(true, "הודעה אישית לאלירן");
    bd.innerHTML = '<p class="ib-sub">ההודעה מגיעה ישירות לאלירן. התשובה שלו תקפוץ לך כאן באתר, ותישמר במעטפה.</p>'
      + '<form class="ib-form" novalidate style="margin-top:4px"><label for="ibNew" style="font-weight:700;font-size:14.5px">ההודעה שלך</label>'
      + '<textarea id="ibNew" maxlength="2000" placeholder="שאלה, בקשה, או סתם מילה טובה…"></textarea><div class="ib-err" role="alert"></div>'
      + '<div class="ib-act"><button type="submit" class="ok">שליחה</button></div></form>';
    ft.hidden = true; ft.innerHTML = "";
    var ta = bd.querySelector("textarea"), err = bd.querySelector(".ib-err"), b = bd.querySelector("button.ok");
    ta.value = drafts["new"] || ""; ta.oninput = function(){ drafts["new"] = ta.value; err.textContent = ""; };
    hd.querySelector(".ib-x").onclick = function(){ dlg.close(); };
    hd.querySelector("[data-back]").onclick = function(){ show(null); };
    bd.querySelector("form").onsubmit = function(e){
      e.preventDefault();
      var text = ta.value.trim();
      if (text.length < 2) { err.textContent = "כתבו כמה מילים לפני השליחה."; ta.focus(); return; }
      b.disabled = true; b.textContent = "שולח…";
      fetch("/api/feedback.php", {method: "POST", credentials: "same-origin", cache: "no-store", headers: {"Content-Type": "application/json"}, body: JSON.stringify({kind: "msg", text: text})})
        .then(function(r){ return r.json().catch(function(){ return {ok: false, error: "server"}; }); })
        .then(function(j){ if (!j || !j.ok) throw new Error((j && j.error) || "server"); drafts["new"] = ""; return api().then(function(d){ setData(d); schedule(); if (dlg) show(j.id); }); })
        .catch(function(e){
          var c = e && e.message;
          err.textContent = c === "rate_limited" ? "נשלחו כמה הודעות ברצף. אפשר לנסות שוב בעוד כמה דקות."
            : c === "not_authenticated" ? "פג תוקף הכניסה. רעננו את העמוד והתחברו מחדש."
            : "השליחה לא הצליחה. בדקו את החיבור ונסו שוב.";
          b.disabled = false; b.textContent = "שליחה";
        });
    };
    ta.focus();
  }
  function send(id, bd){
    var ta = bd.querySelector("textarea"), err = bd.querySelector(".ib-err"), b = bd.querySelector("button.ok"), text = ta.value.trim();
    if (text.length < 2) { err.textContent = "כתבו כמה מילים לפני השליחה."; ta.focus(); return; }
    b.disabled = true; b.textContent = "שולח…";
    api({action: "reply", id: id, text: text}).then(function(j){
      drafts[id] = ""; setData(j); if (dlg && cur === id) show(id);
    }).catch(function(e){
      var c = e && e.message;
      err.textContent = c === "rate_limited" ? "נשלחו כמה הודעות ברצף. אפשר לנסות שוב בעוד כמה דקות."
        : c === "not_authenticated" ? "פג תוקף הכניסה. רעננו את העמוד והתחברו מחדש."
        : "השליחה לא הצליחה. בדקו את החיבור ונסו שוב.";
      b.disabled = false; b.textContent = "שליחת תגובה";
    });
  }
  /* רענון התצוגה הפתוחה כשמגיעים נתונים חדשים (בלי לדרוס טקסט שמקלידים) */
  var baseSet = setData;
  setData = function(j){ baseSet(j); if (dlg && !cur) show(null); };

  window.runnersInbox = {open: openInbox, refresh: load};
  load();
})();
