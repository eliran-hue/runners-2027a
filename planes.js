/* שלושת מישורי התנועה: הדגמה מונפשת (מ-15/12/2026, לבקשת אלירן; מחליפה את התרשים הסטטי "3 המישורים", שהיה מבלבל).
   בעמוד: <div class="pla" data-pl="sag"></div> בתוך פרק (הקובץ מוצא אותו לבד, גם אחרי ציור מחדש של הפרק).
   דמות סכמטית בתלת-ממד (הטלה אורתוגרפית ל-SVG). המצלמה לפי ההנחיה של אלירן:
     חיצי:  הדמות מהצד (90°): ידיים ורגליים קדימה ואחורה, וכפיפה גבית/כפית בקרסול.
     חזיתי: הדמות מולנו: הרחקה וקירוב של הידיים והרגליים.
     אופקי: הדמות בזווית ומלמעלה: הרחקה וקירוב אופקיים, סיבוב בכתף ובירך, סופינציה ופרונציה, אינברסיה ואברסיה,
            תנועות השכמה (מבט מאחור) וסיבוב עמוד השדרה. השיוך למישורים לפי המצגת "מבוא יחידה 3" (שקפים 19–26).
   "מבט תלת-ממדי" מסובב את המצלמה לזווית אלכסונית, כדי לראות איך המישור עובר בגוף.
   תמונות מהמצגת (לא חובה): window.PLANE_IMG = {sag, fr, tr} (data URI), מוצגות מתחת להדגמה. */
(function(){
  if (window.RTPlanes) return;
  var css = ""
    + ".pla{--pl-sag:#2C6AD6;--pl-fr:#8549CC;--pl-tr:#1C9461;--pl-near:#55657A;--pl-far:#A3B0C0;--pl-palm:#E8A87C;--pl-edge:var(--paper,#fff);border:1px solid var(--line,#D3DCE3);border-radius:16px;background:var(--paper,#fff);padding:12px;margin:8px 0 4px}"
    + ":root[data-theme=dark] .pla{--pl-sag:#82AAFF;--pl-fr:#C29CFF;--pl-tr:#5ECC93;--pl-near:#D2DCE8;--pl-far:#7F8EA3;--pl-palm:#F0B48A}"
    + "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pla{--pl-sag:#82AAFF;--pl-fr:#C29CFF;--pl-tr:#5ECC93;--pl-near:#D2DCE8;--pl-far:#7F8EA3;--pl-palm:#F0B48A}}"
    + ".pla-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}"
    + ".pla-tabs button{font:inherit;font-weight:800;font-size:15.5px;border:2px solid var(--line,#D3DCE3);background:transparent;color:var(--ink,#1A2530);border-radius:12px;padding:8px 4px;cursor:pointer;line-height:1.2}"
    + ".pla-tabs button small{display:block;font-weight:600;font-size:12.5px;color:var(--muted,#5B6B78)}"
    + ".pla-tabs button[aria-selected=true]{border-color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c)}"
    + ".pla-seg{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}"
    + ".pla-seg button{font:inherit;font-weight:700;font-size:14px;border:1px solid var(--line,#D3DCE3);background:none;color:var(--muted,#5B6B78);border-radius:999px;padding:5px 12px;cursor:pointer}"
    + ".pla-seg button[aria-pressed=true]{background:var(--c);border-color:var(--c);color:#fff}"
    + ":root[data-theme=dark] .pla-seg button[aria-pressed=true]{color:#0B1220}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pla-seg button[aria-pressed=true]{color:#0B1220}}"
    + ".pla-stage{position:relative;margin-top:10px;border-radius:12px;background:color-mix(in srgb,var(--c) 5%,var(--bg,#F4F7FA));overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent}"
    + ".pla-stage svg{display:block;width:100%;height:auto;max-height:430px}"
    + ".pla-cv{display:block;width:100%;height:auto;aspect-ratio:360/300;max-height:430px;touch-action:pan-y;cursor:grab}.pla-cv:active{cursor:grabbing}"
    + ".pla-plt{position:absolute;transform:translateY(-100%);color:var(--c);font-weight:800;font-size:14px;pointer-events:none;white-space:nowrap;text-shadow:0 0 3px var(--paper,#fff),0 0 3px var(--paper,#fff)}"
    + ".pla-rst{position:absolute;bottom:8px;inset-inline-start:10px;font:inherit;font-size:12.5px;font-weight:700;border:1px solid var(--line,#D3DCE3);background:var(--paper,#fff);color:var(--ink,#1A2530);border-radius:999px;padding:3px 10px;cursor:pointer}"
    + ".pla-now{position:absolute;top:8px;inset-inline-start:10px;font-weight:800;font-size:15px;color:var(--c);background:var(--paper,#fff);border:1px solid color-mix(in srgb,var(--c) 40%,transparent);border-radius:999px;padding:3px 12px;pointer-events:none;max-width:calc(100% - 20px)}"
    + ".pla-view{position:absolute;top:8px;inset-inline-end:10px;font-size:13px;color:var(--muted,#5B6B78);background:var(--paper,#fff);border-radius:999px;padding:3px 10px;pointer-events:none;border:1px solid var(--line,#D3DCE3)}"
    + "@media (max-width:520px){.pla-view{top:auto;bottom:8px}}"
    + ".pla-go{position:absolute;left:0;right:0;bottom:14px;margin:0 auto;width:max-content;font:inherit;font-weight:800;font-size:16px;border:0;border-radius:999px;padding:10px 20px;background:var(--c);color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}"
    + ":root[data-theme=dark] .pla-go{color:#0B1220}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pla-go{color:#0B1220}}"
    + ".pla-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin-top:10px}"
    + ".pla-btn{font:inherit;font-weight:700;font-size:14.5px;border:1px solid var(--line,#D3DCE3);background:transparent;color:var(--ink,#1A2530);border-radius:999px;padding:6px 14px;cursor:pointer}"
    + ".pla-btn.on,.pla-btn[aria-pressed=true]{border-color:var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 12%,transparent)}"
    + ".pla-rng{flex:1 1 140px;accent-color:var(--c);min-width:120px}"
    + ".pla button:focus-visible,.pla input:focus-visible{outline:3px solid var(--c);outline-offset:2px}"
    + ".pla-sub{margin:8px 0 0;font-size:14.5px;line-height:1.55;color:var(--ink,#1A2530);background:color-mix(in srgb,var(--c) 8%,transparent);border-radius:10px;padding:7px 11px}"
    + ".pla-sub:empty{display:none}"
    + ".pla-info{margin-top:10px;border-inline-start:4px solid var(--c);padding:4px 12px;font-size:15.5px;line-height:1.6}"
    + ".pla-info b.c{color:var(--c)}.pla-info p{margin:2px 0}"
    + ".pla-img{margin-top:10px}.pla-img summary{cursor:pointer;font-weight:700;color:var(--c);font-size:15px}"
    + ".pla-img img{display:block;max-width:100%;max-height:300px;margin:8px auto 0;border-radius:10px;border:1px solid var(--line,#D3DCE3);background:#fff}"
    + ".pla-note{margin:10px 0 0;font-size:13.5px;color:var(--muted,#5B6B78)}"
    + ".pla svg .plq{fill:var(--c);fill-opacity:.13;stroke:var(--c);stroke-width:2!important;stroke-opacity:.75}"
    + ".pla svg .plt{fill:var(--c);font-weight:800;font-size:14px;font-family:inherit}"
    + ".pla svg .trc{fill:none;stroke:var(--c);stroke-width:2.5!important;stroke-dasharray:5 5;stroke-linecap:round;opacity:.85}"
    + ".pla svg .gnd{fill:var(--ink,#1A2530);opacity:.08;stroke:none}"
    + ".pla svg .bo{stroke:var(--pl-edge);fill:none;stroke-linecap:round;stroke-linejoin:round}"
    + ".pla svg .bn{stroke:var(--pl-near);fill:none;stroke-linecap:round;stroke-linejoin:round}"
    + ".pla svg .bf{stroke:var(--pl-far);fill:none;stroke-linecap:round;stroke-linejoin:round}"
    + ".pla svg .fn{fill:var(--pl-near);stroke:var(--pl-edge);stroke-width:2!important}"
    + ".pla svg .ff{fill:var(--pl-far);stroke:var(--pl-edge);stroke-width:2!important}"
    + ".pla svg .tor{fill:var(--pl-near);stroke:var(--pl-edge);stroke-width:2!important;stroke-linejoin:round}"
    + ".pla svg .pal{fill:var(--pl-palm);stroke:var(--pl-edge);stroke-width:1.5!important;stroke-linejoin:round}"
    + ".pla svg .scp{fill:var(--c);fill-opacity:.8;stroke:var(--pl-edge);stroke-width:1.5!important;stroke-linejoin:round}"
    + ".pla svg .spn{stroke:var(--pl-edge);stroke-width:2.5!important;stroke-dasharray:3 4;fill:none;opacity:.9}"
    + ".pla svg .nose{fill:var(--pl-edge)}"
    + ".pla svg .hl{stroke:var(--c);fill:none;stroke-linecap:round;stroke-linejoin:round}"
    + ".pla svg .hlf{fill:var(--c);stroke:var(--pl-edge);stroke-width:2!important}"
    + ".pla.pla-mv{padding:8px 10px;margin:8px 0 0;border-color:color-mix(in srgb,var(--c) 45%,var(--line,#D3DCE3))}"
    + ".pla-mvh{display:flex;align-items:center;justify-content:space-between;gap:8px}.pla-mvh b{color:var(--c);font-size:15px}"
    + ".pla-mvh .pla-btn{font-size:13px;padding:3px 11px}"
    + ".pla-mv .pla-stage{margin-top:6px}.pla-mv .pla-stage svg,.pla-mv .pla-cv{max-height:250px}.pla-mv .pla-now{font-size:13.5px}.pla-mv .pla-view{font-size:12px}"
    + ".pla-mvn{margin:6px 0 0;font-size:13.5px;color:var(--ink,#1A2530);background:color-mix(in srgb,var(--c) 8%,transparent);border-radius:8px;padding:5px 9px}"
    + "@media (max-width:520px){.pla{padding:10px}.pla-tabs button{font-size:14.5px}.pla-info{font-size:15px}.pla-seg button{font-size:13.5px;padding:5px 10px}}";
  var stl = document.createElement("style"); stl.textContent = css; document.head.appendChild(stl);

  var D2R = Math.PI / 180, TAU = Math.PI * 2;
  var PL = {
    sag: {he: "חיצי", en: "Sagittal", t0: .2,
      subs: [["both", "ידיים ורגליים"], ["arms", "ידיים"], ["legs", "רגליים"], ["ankle", "קרסול"]],
      info: '<p><b class="c">מישור חיצי</b> (Sagittal): מחלק את הגוף ל<b>ימין ושמאל</b>. התנועה <b>קדימה ואחורה</b>.</p><p>תנועות: <b>כפיפה</b> (Flexion), <b>פשיטה</b> (Extension) ו<b>פשיטת יתר</b> (Hyperextension): בכתף, במרפק, בכף היד, בירך, בברך, בקרסול ובעמוד השדרה. בקרסול: <b>כפיפה גבית</b> (Dorsiflexion) ו<b>כפיפה כפית</b> (Plantar flexion).</p><p>מהצד, המישור הוא ה"דף" שמולכם, והגפיים נעות עליו.</p>'},
    fr: {he: "חזיתי", en: "Frontal", t0: .35,
      subs: [["both", "ידיים ורגליים"], ["arms", "ידיים"], ["legs", "רגליים"]],
      info: '<p><b class="c">מישור חזיתי</b> (Frontal): מחלק את הגוף ל<b>קדמי ואחורי</b>. התנועה <b>לצדדים</b>.</p><p>תנועות: <b>הרחקה</b> (Abduction) מהגוף ו<b>קירוב</b> (Adduction) אליו. בכתף ובירך.</p><p>מלפנים, המישור הוא ה"קיר" שעובר דרך הכתפיים, והגפיים נעות עליו.</p>'},
    tr: {he: "אופקי", en: "Transverse", t0: .35,
      subs: [["hor", "הרחקה וקירוב אופקיים"], ["rot", "סיבוב בכתף ובירך"], ["pron", "סופינציה ופרונציה"], ["inv", "אינברסיה ואברסיה"], ["scap", "תנועות השכמה"], ["spine", "עמוד השדרה"]],
      info: '<p><b class="c">מישור אופקי</b> (Transverse): מקביל לרצפה, ומחלק את הגוף ל<b>עליון ותחתון</b>.</p><p>תנועות (לפי המצגת): <b>קירוב אופקי</b> ו<b>הרחקה אופקית</b> בכתף ובירך; <b>סיבוב חיצוני ופנימי</b> (Lateral / Medial rotation) בכתף, בירך, בברך (רק כשהיא כפופה) ובגו; <b>סופינציה ופרונציה</b> באמה; <b>אינברסיה ואברסיה</b> בקרסול; <b>תנועות השכמה</b>; ו<b>סיבוב עמוד השדרה</b>.</p><p>דמיינו שולחן בגובה התנועה: הגפה מחליקה עליו.</p>'}
  };
  var SUBNOTE = {
    "sag:ankle": "<b>כפיפה גבית</b> (Dorsiflexion): קצה כף הרגל עולה לכיוון השוק. <b>כפיפה כפית</b> (Plantar flexion): כף הרגל יורדת, כמו לחיצה על דוושה.",
    "tr:rot": "האמה כפופה כדי שיהיה קל לראות את הסיבוב בכתף: היא פונה החוצה בסיבוב <b>חיצוני</b> ופנימה בסיבוב <b>פנימי</b>. גם כפות הרגליים מסתובבות (סיבוב בירך).",
    "tr:pron": "בעמידה אנטומית האמה אנכית, ולכן הסיבוב שלה הוא במישור האופקי. <b>סופינציה</b> (Supination): כף היד קדימה, והאגודל <b>הרחק מהגוף</b>. <b>פרונציה</b> (Pronation): האגודל <b>לכיוון הגוף</b>, וכף היד לאחור. (כשהמרפק כפוף: סופינציה = כף היד למעלה, פרונציה = למטה.) צד כף היד צבוע בכתום.",
    "tr:inv": "<b>אינברסיה</b> (Inversion): הסוליה מסתובבת <b>פנימה</b> (תנועת הנקע השכיחה). <b>אברסיה</b> (Eversion): הסוליה <b>החוצה</b>. הסוליה צבועה בכתום. <b>שימו לב:</b> במצגת התנועה מופיעה תחת המישור האופקי; יש ספרות שמשייכת אותה למישור החזיתי.",
    "tr:scap": "מבט מאחור. השכמות (בצבע) עוברות בין 3 זוגות תנועות: <b>הרמה והורדה</b> (Elevation / Depression), <b>הרחקה וקירוב</b> (Protraction / Retraction) ו<b>סיבוב החוצה ולמעלה, ופנימה ולמטה</b> (Upward / Downward rotation). <b>שימו לב:</b> במצגת כל תנועות השכמה מופיעות תחת המישור האופקי, ולכן לא מצויר כאן מישור; הרמה, הורדה והסיבובים מתרחשים בעיקר לאורך הגב.",
    "tr:spine": "פלג הגוף העליון מסתובב מעל האגן, סביב עמוד השדרה, במקביל לרצפה. הידיים פרושות לצדדים רק כדי שיהיה קל לראות את הסיבוב."
  };
  var ORDER = ["sag", "fr", "tr"];
  /* מצלמה: [yaw, pitch, זום, נקודה במרכז (x,y,z)] */
  var VIEW = {
    "sag": [90, 0, 1.2, 0, 105, 0], "sag:ankle": [90, 4, 3.6, 0, 12, 6],
    "fr": [0, 0, 1.2, 0, 105, 0],
    "tr": [35, 24, 1.2, 0, 105, 0], "tr:rot": [28, 40, 1.2, 0, 105, 0], "tr:pron": [20, 24, 2.6, 0, 86, 0],
    "tr:inv": [0, 10, 5.2, 0, 7, 6], "tr:scap": [180, 8, 2.5, 0, 128, 0], "tr:spine": [25, 48, 1.3, 0, 125, 0]
  };
  var VNAME = {"sag": "מבט מהצד (90°)", "fr": "מבט מלפנים", "tr": "מבט בזווית, מלמעלה", "tr:scap": "מבט מאחור", "tr:pron": "מבט מלפנים, מלמעלה", "tr:inv": "מבט מלפנים", "sag:ankle": "מבט מהצד, קרוב"};
  function viewKey(pl, sub){ return VIEW[pl + ":" + sub] ? pl + ":" + sub : pl; }

  function v(x, y, z){ return [x, y, z]; }
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; }
  function rotY(p, a){ a *= D2R; return v(p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)); }
  var DOWN = v(0, -1, 0);
  function flex(a){ a *= D2R; return v(0, -Math.cos(a), Math.sin(a)); }
  function abd(b, sg){ b *= D2R; return v(sg * Math.sin(b), -Math.cos(b), 0); }
  function horiz(h, sg){ h *= D2R; return v(sg * Math.sin(h), 0, Math.cos(h)); }
  function pm(x, up, dn){ return x > 0 ? up * x : dn * x; }

  /* תנוחה בזמן t (0..1). עולם: ס"מ, y למעלה, z קדימה, x+ = שמאל הדמות */
  function pose(pl, sub, t){
    var s = Math.sin(TAU * t), c01 = (1 - Math.cos(TAU * t)) / 2;
    var P = {sh: [], el: [], wr: [], hp: [], kn: [], an: [], toe: [], hand: [], foot: [], scap: [], th: [], thb: []}, tw = 0, lab = null;
    var arms = sub === "both" || sub === "arms", legs = sub === "both" || sub === "legs";
    /* שכמות: 3 זוגות תנועות ברצף */
    var sq = 0, sa = 0, el0 = 0, pr0 = 0, ur0 = 0;
    if (sub === "scap") { sq = Math.min(2, Math.floor(t * 3)); sa = Math.sin(TAU * (t * 3 - sq));
      if (sq === 0) el0 = pm(sa, 7, 4); else if (sq === 1) pr0 = pm(sa, 7, 4); else ur0 = pm(sa, 28, 10); }
    if (sub === "spine") tw = 38 * s;
    [1, -1].forEach(function(sg, i){
      var sh = v(sg * (18 + pr0 * .8), 147 + el0, pr0 * .5), hp = v(sg * 9, 92, 0);
      var u = DOWN, f = DOWN, lu = DOWN, foot = v(0, 0, 1);
      if (pl === "sag") {
        var x = sg === -1 ? s : -s;                 /* יד ימין קדימה = רגל ימין אחורה */
        if (arms) u = f = flex(pm(x, 75, 45));
        if (legs) { var la = pm(-x, 35, 22); lu = flex(la); foot = flex(la + 90); }   /* כף הרגל ניצבת לשוק */
        if (sub === "ankle") foot = flex(90 + pm(s, 20, 45));
      } else if (pl === "fr") {
        if (arms) u = f = abd(150 * c01, sg);
        if (legs) lu = abd(32 * c01, sg);
      } else if (sub === "hor") {
        u = f = horiz(-28 + 118 * c01, sg);          /* מורמת קדימה, נעה החוצה ופנימה */
      } else if (sub === "rot") {                    /* מרפק כפוף 90°, האמה נעה בגובה המרפק */
        f = horiz(-42 + 102 * c01, sg);
        foot = horiz(-28 + 62 * c01, sg);
      } else if (sub === "scap") {
        if (ur0 > 0) u = f = abd(ur0 * 3.6, sg);    /* סיבוב השכמה למעלה מלווה בהרמת היד */
      } else if (sub === "spine") {
        u = f = abd(90, sg);                         /* ידיים לצדדים, כדי שיהיה קל לראות את סיבוב הגו */
      } else if (sub === "pron") {
        u = f = abd(14, sg);                         /* קצת הצידה, כדי שכפות הידיים לא יוסתרו בגוף */
      }
      var el = add(sh, mul(u, 30)), wr = add(el, mul(f, 26));
      var kn = add(hp, mul(lu, 44)), an = add(kn, mul(lu, 43));
      if (tw) { sh = rotY(sh, tw); el = rotY(el, tw); wr = rotY(wr, tw); }
      P.sh[i] = sh; P.el[i] = el; P.wr[i] = wr; P.hp[i] = hp; P.kn[i] = kn; P.an[i] = an; P.toe[i] = add(an, mul(foot, 15));
      if (sub === "pron") {     /* כף היד: לוח שמסתובב סביב האמה (אנכית). 0 = סופינציה (כף היד קדימה), 165° = פרונציה */
        var ps = 165 * c01 * D2R, tv = v(sg * Math.cos(ps), 0, Math.sin(ps)), nrm = v(-sg * Math.sin(ps), 0, Math.cos(ps)), d = v(0, -1, 0);
        P.hand[i] = {q: [add(wr, mul(tv, 4)), add(wr, mul(tv, -4)), add(add(wr, mul(tv, -4)), mul(d, 15)), add(add(wr, mul(tv, 4)), mul(d, 15))], n: nrm};
        P.thb[i] = add(add(wr, mul(tv, 4)), mul(d, 2));
        P.th[i] = add(add(wr, mul(tv, 9)), mul(d, 9));
      }
      if (sub === "inv") {      /* כף הרגל: לוח (סוליה) שמסתובב סביב הציר הארוך שלה. β>0 אינברסיה */
        var b = pm(s, 28, 15) * D2R, n = v(-sg * Math.sin(b), -Math.cos(b), 0), l = v(sg * Math.cos(b), -Math.sin(b), 0);
        var c0 = add(an, v(0, -3, 0)), fw = v(0, 0, 1), heel = add(c0, mul(fw, -4)), tip = add(c0, mul(fw, 16));
        P.foot[i] = {q: [add(heel, mul(l, 4.5)), add(tip, mul(l, 4.5)), add(tip, mul(l, -4.5)), add(heel, mul(l, -4.5))], n: n, box: mul(n, -5)};
        P.toe[i] = add(tip, mul(l, 4.5));
      }
      if (sub === "scap") {     /* השכמה על הגב (z=-9): זווית עליונה, זווית תחתונה ואקרומיון */
        var cc = v(sg * (11 + pr0), 136 + el0, -9 + pr0 * .3), ga = sg * ur0 * D2R;
        P.scap[i] = [v(sg * -4, 11, 0), v(sg * -2, -19, 0), v(sg * 8, 11, 0)].map(function(p){
          return add(cc, v(p[0] * Math.cos(ga) - p[1] * Math.sin(ga), p[0] * Math.sin(ga) + p[1] * Math.cos(ga), 0)); });
      }
    });
    if (sub === "scap") lab = sq === 0 ? (sa > 0 ? "הרמה (Elevation)" : "הורדה (Depression)") : sq === 1 ? (sa > 0 ? "הרחקה (Protraction)" : "קירוב (Retraction)")
      : (sa > 0 ? "סיבוב החוצה ולמעלה (Upward)" : "סיבוב פנימה ולמטה (Downward)");
    return {P: P, s: s, c01: c01, tw: tw, el0: el0, lab: lab};
  }

  function Cam(vw, W, CY){
    var th = vw[0] * D2R, ph = vw[1] * D2R, ct = Math.cos(th), sn = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph);
    function raw(q){ var x1 = q[0] * ct + q[2] * sn, z1 = -q[0] * sn + q[2] * ct; return [x1, q[1] * cp - z1 * sp, z1 * cp + q[1] * sp]; }
    var c = raw([vw[3], vw[4], vw[5]]), k = vw[2];
    return {raw: raw, S: function(q){ var r = raw(q); return [W / 2 + (r[0] - c[0]) * k, CY - (r[1] - c[1]) * k, r[2]]; }};
  }

  function hull(pts){
    pts = pts.slice().sort(function(a, b){ return a[0] - b[0] || a[1] - b[1]; });
    function cr(o, a, b){ return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    var lo = [], up = [];
    pts.forEach(function(p){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); });
    for (var i = pts.length - 1; i >= 0; i--) { var p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }

  function planeQuad(pl, sub){
    if (pl === "sag" && sub === "ankle") return {n: v(1, 0, 0), o: v(-9, 0, 0), q: [v(-9, -3, -18), v(-9, -3, 34), v(-9, 36, 34), v(-9, 36, -18)]};
    if (pl === "sag") return {n: v(1, 0, 0), o: v(0, 0, 0), q: [v(0, -4, -50), v(0, -4, 62), v(0, 214, 62), v(0, 214, -50)]};
    if (pl === "fr") return {n: v(0, 0, 1), o: v(0, 0, 0), q: [v(-80, -4, 0), v(80, -4, 0), v(80, 214, 0), v(-80, 214, 0)]};
    if (sub === "scap") return null;
    var R = {hor: [147, 72, -42, 62], rot: [117, 72, -42, 62], pron: [85, 48, -22, 26], inv: [0, 30, -16, 30], spine: [147, 72, -55, 60]}[sub], h = R[0];
    return {n: v(0, 1, 0), o: v(0, h, 0), q: [v(-R[1], h, R[2]), v(R[1], h, R[2]), v(R[1], h, R[3]), v(-R[1], h, R[3])]};
  }

  function nowLabel(pl, sub, t, res){
    var dc = Math.sin(TAU * t);   /* הנגזרת של c01 (עד קבוע) */
    if (res.lab) return res.lab;
    if (pl === "sag") return sub === "ankle" ? (res.s > 0 ? "כפיפה גבית (Dorsiflexion)" : "כפיפה כפית (Plantar flexion)") : "כפיפה ⇄ פשיטה";
    if (pl === "fr") return dc >= 0 ? "הרחקה (Abduction)" : "קירוב (Adduction)";
    if (sub === "hor") return dc >= 0 ? "הרחקה אופקית" : "קירוב אופקי";
    if (sub === "rot") return dc >= 0 ? "סיבוב חיצוני (Lateral)" : "סיבוב פנימי (Medial)";
    if (sub === "pron") return res.c01 > .5 ? "פרונציה (Pronation)" : "סופינציה (Supination)";
    if (sub === "inv") return res.s > 0 ? "אינברסיה (Inversion)" : "אברסיה (Eversion)";
    if (sub === "spine") return "סיבוב הגו (Rotation)";
    return "";
  }

  /* ---------- תנועה של שריר בודד (סימולטור השלד) ----------
     RTPlanes.move(el, key, opt): נגן קטן שמראה תנועה אחת, בצד ימין של הדמות, הלוך (התנועה) ושוב (חזרה).
     key = "מפרק:שם באנגלית", כמו בשדה mv של השרירים ב-skeleton.js (למשל "sh:Flexion"). המישור לפי מצגת יחידה 3. */
  function bend(p, a, py){   /* כפיפה של פלג הגוף העליון (a>0 קדימה) סביב ציר רוחבי בגובה py (ברירת מחדל: הירכיים) */
    if (!a) return p; py = py == null ? 92 : py; a *= D2R;
    var dy = p[1] - py, dz = p[2];
    return v(p[0], py + dy * Math.cos(a) - dz * Math.sin(a), dy * Math.sin(a) + dz * Math.cos(a));
  }
  function sagQ(x, y0, y1, z0, z1){ z0 = z0 == null ? -45 : z0; z1 = z1 == null ? 58 : z1; return {n: v(1, 0, 0), o: v(x, 0, 0), q: [v(x, y0, z0), v(x, y0, z1), v(x, y1, z1), v(x, y1, z0)]}; }
  function frQ(x0, x1, y0, y1){ return {n: v(0, 0, 1), o: v(0, 0, 0), q: [v(x0, y0, 0), v(x1, y0, 0), v(x1, y1, 0), v(x0, y1, 0)]}; }
  function trQ(h, x0, x1, z0, z1){ return {n: v(0, 1, 0), o: v(0, h, 0), q: [v(x0, h, z0), v(x1, h, z0), v(x1, h, z1), v(x0, h, z1)]}; }
  function L(a, b, k){ return a + (b - a) * k; }
  /* משפחות: מצלמה [yaw, pitch, זום, מרכז x,y,z], מישור, מקטעים מודגשים (צד ימין = 1) ומסלול */
  var ARM = ["ua1", "fa1", "hd1"], LEG = ["th1", "sk1", "ft1"];
  var FAM = {
    shS: {pl: "sag", cam: [90, 0, 1.25, -18, 118, 0], pq: sagQ(-18, 60, 214, -60, 70), hl: ARM, tr: ["wr"], view: "מבט מהצד"},
    shF: {pl: "fr", cam: [0, 0, 1.25, -30, 118, 0], pq: frQ(-110, 30, 60, 214), hl: ARM, tr: ["wr"], view: "מבט מלפנים"},
    shH: {pl: "tr", cam: [35, 40, 1.35, -20, 135, 10], pq: trQ(147, -100, 30, -50, 75), hl: ARM, tr: ["wr"], view: "מבט בזווית, מלמעלה"},
    shR: {pl: "tr", cam: [28, 40, 1.6, -18, 115, 10], pq: trQ(117, -75, 20, -40, 60), hl: ["fa1", "hd1"], tr: ["wr"], view: "מבט בזווית, מלמעלה"},
    elb: {pl: "sag", cam: [90, 0, 1.8, -18, 118, 0], pq: sagQ(-18, 70, 172, -30, 60), hl: ["fa1", "hd1"], tr: ["wr"], view: "מבט מהצד"},
    fore: {pl: "tr", cam: [20, 24, 2.2, -24, 96, 0], pq: trQ(85, -55, 0, -22, 26), hl: ["hd1"], tr: ["th"], view: "מבט מלפנים, מלמעלה"},
    wri: {pl: "sag", cam: [90, 0, 2.6, -18, 92, 0], pq: sagQ(-18, 62, 122, -24, 32), hl: ["hd1"], tr: ["hd"], view: "מבט מהצד, קרוב"},
    hipS: {pl: "sag", cam: [90, 0, 1.3, -9, 82, 0], pq: sagQ(-9, -4, 150, -60, 95), hl: LEG, tr: ["an"], view: "מבט מהצד"},
    hipF: {pl: "fr", cam: [0, 0, 1.3, -14, 82, 0], pq: frQ(-90, 45, -4, 150), hl: LEG, tr: ["an"], view: "מבט מלפנים"},
    hipR: {pl: "tr", cam: [25, 45, 2.6, -9, 8, 6], pq: trQ(5, -42, 22, -20, 42), hl: LEG, tr: ["toe"], view: "מבט בזווית, מלמעלה"},
    knS: {pl: "sag", cam: [90, 0, 1.6, -9, 55, -10], pq: sagQ(-9, -4, 110, -60, 40), hl: ["sk1", "ft1"], tr: ["an"], view: "מבט מהצד"},
    knR: {pl: "tr", cam: [25, 40, 1.8, -9, 68, 30], pq: trQ(49, -42, 22, 18, 82), hl: ["sk1", "ft1"], tr: ["toe"], view: "מבט בזווית, מלמעלה"},
    ank: {pl: "sag", cam: [90, 4, 3.6, -9, 12, 6], pq: sagQ(-9, -3, 36, -18, 34), hl: ["ft1"], tr: ["toe"], view: "מבט מהצד, קרוב"},
    inv: {pl: "tr", cam: [0, 10, 5.2, -9, 7, 6], pq: trQ(0, -38, 20, -16, 30), hl: ["ft1"], tr: ["toe"], view: "מבט מלפנים"},
    spR: {pl: "tr", cam: [25, 48, 1.3, 0, 125, 0], pq: trQ(147, -72, 72, -55, 60), hl: [], tr: ["wr"], both: 1, view: "מבט בזווית, מלמעלה"},
    spS: {pl: "sag", cam: [90, 0, 1.05, 0, 112, 20], pq: sagQ(0, -4, 214, -70, 110), hl: [], tr: [], both: 1, view: "מבט מהצד"},
    nk: {pl: "sag", cam: [90, 0, 2.4, 0, 158, 0], pq: sagQ(0, 128, 196, -32, 34), hl: [], tr: [], both: 1, view: "מבט מהצד, קרוב"},
    sc: {pl: "tr", cam: [180, 8, 2.5, -8, 128, 0], pq: null, hl: [], tr: [], scap: 1, view: "מבט מאחור"}
  };
  /* q: הפרמטרים של צד אחד; g: הגו והצוואר. k: 0 = תחילת התנועה, 1 = סופה */
  var MOVES = {
    "sh:Flexion": ["shS", function(q, k){ q.u = q.f = flex(L(0, 160, k)); }],
    "sh:Extension": ["shS", function(q, k){ q.u = q.f = flex(L(90, -45, k)); }],
    "sh:Abduction": ["shF", function(q, k, sg){ q.u = q.f = abd(L(0, 160, k), sg); }],
    "sh:Adduction": ["shF", function(q, k, sg){ q.u = q.f = abd(L(150, 0, k), sg); }],
    "sh:Horizontal adduction": ["shH", function(q, k, sg){ q.u = q.f = horiz(L(90, -25, k), sg); }],
    "sh:Horizontal abduction": ["shH", function(q, k, sg){ q.u = q.f = horiz(L(0, 115, k), sg); }],
    "sh:Internal rotation": ["shR", function(q, k, sg){ q.f = horiz(L(0, -55, k), sg); }],
    "sh:External rotation": ["shR", function(q, k, sg){ q.f = horiz(L(0, 70, k), sg); }],
    "elbow:Flexion": ["elb", function(q, k){ q.f = flex(L(0, 140, k)); }],
    "elbow:Extension": ["elb", function(q, k){ q.f = flex(L(140, 0, k)); }],
    "fore:Supination": ["fore", function(q, k, sg){ q.u = q.f = abd(14, sg); q.ps = L(165, 0, k); }],
    "wrist:Palmar flexion": ["wri", function(q, k){ q.hd = flex(L(0, 75, k)); }],
    "wrist:Dorsiflexion": ["wri", function(q, k){ q.hd = flex(L(0, -65, k)); }],
    "hip:Flexion": ["hipS", function(q, k){ var a = L(0, 80, k); q.lu = q.ld = flex(a); q.ft = flex(a + 90); }],
    "hip:Extension": ["hipS", function(q, k){ var a = L(30, -25, k); q.lu = q.ld = flex(a); q.ft = flex(a + 90); }],
    "hip:Abduction": ["hipF", function(q, k, sg){ q.lu = q.ld = abd(L(0, 40, k), sg); }],
    "hip:Adduction": ["hipF", function(q, k, sg){ q.lu = q.ld = abd(L(40, -6, k), sg); }],
    "hip:Internal rotation": ["hipR", function(q, k, sg){ q.ft = horiz(L(0, -40, k), sg); }],
    "hip:External rotation": ["hipR", function(q, k, sg){ q.ft = horiz(L(0, 45, k), sg); }],
    "knee:Flexion": ["knS", function(q, k){ var a = L(0, -120, k); q.ld = flex(a); q.ft = flex(a + 90); }],
    "knee:Extension": ["knS", function(q, k){ var a = L(-120, 0, k); q.ld = flex(a); q.ft = flex(a + 90); }],
    "knee:Internal rotation": ["knR", function(q, k, sg){ q.lu = flex(90); q.ft = horiz(L(0, -30, k), sg); }],
    "knee:Rotation": ["knR", function(q, k, sg){ q.lu = flex(90); q.ft = horiz(L(-25, 25, k), sg); }],
    "ankle:Dorsiflexion": ["ank", function(q, k){ q.ft = flex(L(90, 110, k)); }],
    "ankle:Plantar flexion": ["ank", function(q, k){ q.ft = flex(L(90, 45, k)); }],
    "ankle:Inversion": ["inv", function(q, k){ q.inv = L(0, 28, k); }],
    "spine:Rotation": ["spR", function(q, k, sg, g){ q.u = q.f = abd(90, sg); g.tw = L(0, -40, k); }],
    "spine:Rotation (same side)": ["spR", function(q, k, sg, g){ q.u = q.f = abd(90, sg); g.tw = L(0, -40, k); }],
    "spine:Rotation (opposite side)": ["spR", function(q, k, sg, g){ q.u = q.f = abd(90, sg); g.tw = L(0, 40, k); }],
    "spine:Flexion": ["spS", function(q, k, sg, g){ g.tf = L(0, 70, k); }],
    "spine:Trunk flexion": ["spS", function(q, k, sg, g){ g.tf = L(0, 70, k); }],
    "spine:Trunk extension": ["spS", function(q, k, sg, g){ g.tf = L(60, -15, k); }],
    "neck:Extension": ["nk", function(q, k, sg, g){ g.nk = L(0, 45, k); }],
    "scap:Elevation": ["sc", function(q, k){ q.el0 = L(0, 7, k); }],
    "scap:Depression": ["sc", function(q, k){ q.el0 = L(0, -4, k); }],
    "scap:Protraction": ["sc", function(q, k){ q.pr0 = L(0, 7, k); }],
    "scap:Retraction": ["sc", function(q, k){ q.pr0 = L(0, -4, k); }],
    "scap:Adduction (Retraction)": ["sc", function(q, k){ q.pr0 = L(0, -4, k); }],
    "scap:Upward rotation": ["sc", function(q, k, sg){ q.ur0 = L(0, 28, k); q.u = q.f = abd(q.ur0 * 3.6, sg); }],
    "scap:Medial rotation": ["sc", function(q, k){ q.ur0 = L(0, -10, k); }]
  };
  MOVES["hip:Lateral rotation"] = MOVES["hip:External rotation"];
  function poseM(mv, t){
    var k = (1 - Math.cos(TAU * t)) / 2, g = {tw: 0, tf: 0, nk: 0};
    var P = {sh: [], el: [], wr: [], hp: [], kn: [], an: [], toe: [], hand: [], foot: [], scap: [], th: [], thb: [], hd: []};
    [1, -1].forEach(function(sg, i){
      var q = {u: DOWN, f: DOWN, lu: DOWN, ld: DOWN, ft: v(0, 0, 1), hd: null, ps: null, inv: null, el0: 0, pr0: 0, ur0: 0};
      if (i === 1 || mv.both) mv.fn(q, k, sg, g);
      var T = function(p){ return bend(rotY(p, g.tw), g.tf); };
      var sh = v(sg * (18 + q.pr0 * .8), 147 + q.el0, q.pr0 * .5), hp = v(sg * 9, 92, 0);
      var el = add(sh, mul(q.u, 30)), wr = add(el, mul(q.f, 26)), kn = add(hp, mul(q.lu, 44)), an = add(kn, mul(q.ld, 43));
      P.sh[i] = T(sh); P.el[i] = T(el); P.wr[i] = T(wr); P.hp[i] = hp; P.kn[i] = kn; P.an[i] = an; P.toe[i] = add(an, mul(q.ft, 15));
      if (q.hd) P.hd[i] = T(add(wr, mul(q.hd, 13)));
      if (q.ps != null) {
        var ps = q.ps * D2R, tv = v(sg * Math.cos(ps), 0, Math.sin(ps)), nrm = v(-sg * Math.sin(ps), 0, Math.cos(ps)), d = v(0, -1, 0);
        P.hand[i] = {q: [add(wr, mul(tv, 4)), add(wr, mul(tv, -4)), add(add(wr, mul(tv, -4)), mul(d, 15)), add(add(wr, mul(tv, 4)), mul(d, 15))], n: nrm};
        P.thb[i] = add(add(wr, mul(tv, 4)), mul(d, 2)); P.th[i] = add(add(wr, mul(tv, 9)), mul(d, 9));
      }
      if (q.inv != null) {
        var b = q.inv * D2R, n = v(-sg * Math.sin(b), -Math.cos(b), 0), l = v(sg * Math.cos(b), -Math.sin(b), 0);
        var c0 = add(an, v(0, -3, 0)), fw = v(0, 0, 1), heel = add(c0, mul(fw, -4)), tip = add(c0, mul(fw, 16));
        P.foot[i] = {q: [add(heel, mul(l, 4.5)), add(tip, mul(l, 4.5)), add(tip, mul(l, -4.5)), add(heel, mul(l, -4.5))], n: n, box: mul(n, -5)};
        P.toe[i] = add(tip, mul(l, 4.5));
      }
      if (mv.scap) {
        var cc = v(sg * (11 + q.pr0), 136 + q.el0, -9 + q.pr0 * .3), ga = sg * q.ur0 * D2R;
        P.scap[i] = [v(sg * -4, 11, 0), v(sg * -2, -19, 0), v(sg * 8, 11, 0)].map(function(p){
          return add(cc, v(p[0] * Math.cos(ga) - p[1] * Math.sin(ga), p[0] * Math.sin(ga) + p[1] * Math.cos(ga), 0)); });
      }
    });
    return {P: P, s: 0, c01: k, tw: g.tw, tf: g.tf, nk: g.nk, el0: 0, lab: null};
  }
  function moveSpec(key){
    var m = MOVES[key]; if (!m) return null; var f = FAM[m[0]];
    return {fn: m[1], pl: f.pl, cam: f.cam, pq: f.pq, hl: f.hl, tr: f.tr, both: !!f.both, scap: !!f.scap, view: f.view};
  }
  /* opt: {name: שם התנועה (מוצג בזמן התנועה), title: כותרת, note: שורת הסבר} */
  function moveTo(host, key, opt){
    var mv = moveSpec(key); if (!mv) return false; opt = opt || {};
    sweep3();
    mv.name = opt.name || key;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    host.innerHTML = '<div class="pla pla-mv" data-on="1" style="--c:var(--pl-' + mv.pl + ')">'
      + '<div class="pla-mvh"><b></b><button type="button" class="pla-btn pla-pp"></button></div>'
      + '<div class="pla-stage" role="img"><svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg"></svg><span class="pla-now" aria-live="polite"></span><span class="pla-view"></span></div>'
      + '<p class="pla-mvn"></p></div>';
    var el = host.firstChild, st = {pl: mv.pl, sub: null, t: reduce ? .5 : 0, play: !reduce, cam: mv.cam.slice(), mv: mv, last: 0};
    st.svg = el.querySelector("svg"); st.now = el.querySelector(".pla-now"); st.stage = el.querySelector(".pla-stage");
    el.querySelector(".pla-mvh b").textContent = (opt.title || "") + " · מישור " + PL[mv.pl].he;
    var vw = el.querySelector(".pla-view"); vw.textContent = mv.view;
    var note = el.querySelector(".pla-mvn"); note.textContent = opt.note || ""; note.hidden = !opt.note;
    el.querySelector(".pla-stage").setAttribute("aria-label", "הדגמה מונפשת: " + (opt.title || ""));
    var pp = el.querySelector(".pla-pp"), raf = 0;
    function paint(){ pp.textContent = st.play ? "⏸ עצירה" : "▶ הפעלה"; vw.textContent = mv.view + (st.r3 ? " · גררו לסיבוב" : ""); draw(st); }
    st.redraw = paint;
    function tick(ts){
      raf = 0; if (!document.body.contains(el)) return;
      var dt = st.last ? Math.min(.05, (ts - st.last) / 1000) : 0; st.last = ts;
      st.t = (st.t + dt / 3) % 1; paint();
      if (st.play) raf = requestAnimationFrame(tick); else st.last = 0;
    }
    function play(on){ st.play = on; paint(); if (on && !raf) { st.last = 0; raf = requestAnimationFrame(tick); } }
    pp.onclick = function(){ play(!st.play); };
    el.querySelector(".pla-stage").onclick = function(){ if (st.noClick) { st.noClick = false; return; } play(!st.play); };
    paint(); if (st.play) play(true);
    try3(st);
    return true;
  }

  function f1(n){ return n.toFixed(1); }
  function path(pts){ return "M" + pts.map(function(p){ return f1(p[0]) + " " + f1(p[1]); }).join("L"); }
  /* ---------- 3D (ברירת המחדל, מ-18/12/2026) ----------
     /3d/planes3d.js (three.js) מצייר את אותה סצנה בתלת-ממד: גלילים מוצללים, מישור שקוף וסיבוב בגרירה.
     הקובץ נטען רק כשההדגמה מגיעה למסך. בלי WebGL, או אם הטעינה נכשלה, נשאר הציור הרגיל (SVG). */
  var P3V = "20261218a", p3q = null, p3fail = false, live3 = [];
  function webgl(){ try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch(e) { return false; } }
  function need3(cb){
    if (window.RTPlanes3D) return cb(); if (p3fail) return;
    if (p3q) { p3q.push(cb); return; } p3q = [cb];
    var sc = document.createElement("script"); sc.src = "/3d/planes3d.js?v=" + P3V;
    sc.onload = function(){ var q = p3q; p3q = null; q.forEach(function(f){ f(); }); };
    sc.onerror = function(){ p3fail = true; p3q = null; };
    document.head.appendChild(sc);
  }
  function sweep3(){ live3 = live3.filter(function(st){ if (document.body.contains(st.stage)) return true; st.r3.dispose(); st.r3 = null; return false; }); }
  function try3(st){
    if (st.r3 || st.no3 || !webgl()) return;
    need3(function(){
      if (st.r3 || !document.body.contains(st.stage)) return;
      var r = window.RTPlanes3D.make(st.stage); if (!r) { st.no3 = true; return; }
      st.r3 = r; st.orb = {y: 0, p: 0, z: 1}; live3.push(st);
      st.stage.insertBefore(r.canvas, st.svg); st.svg.style.display = "none"; st.stage.classList.add("is3d");
      st.lab = document.createElement("span"); st.lab.className = "pla-plt"; st.stage.appendChild(st.lab);
      var rst = document.createElement("button"); rst.type = "button"; rst.className = "pla-rst"; rst.textContent = "↺ איפוס מבט"; rst.hidden = true;
      rst.onclick = function(e){ e.stopPropagation(); st.orb = {y: 0, p: 0, z: 1}; st.redraw(); };
      st.rst = rst; st.stage.appendChild(rst);
      var down = null, cv = r.canvas;
      cv.addEventListener("pointerdown", function(e){ down = {x: e.clientX, y: e.clientY, o: {y: st.orb.y, p: st.orb.p, z: st.orb.z}, m: e.pointerType === "mouse", moved: false};
        if (down.m) try { cv.setPointerCapture(e.pointerId); } catch(er) {} });
      cv.addEventListener("pointermove", function(e){
        if (!down) return; var dx = e.clientX - down.x, dy = e.clientY - down.y;
        if (!down.moved && Math.abs(dx) + Math.abs(dy) < 5) return; down.moved = true; st.noClick = true;
        st.orb.y = down.o.y - dx * .45;
        if (down.m) st.orb.p = Math.max(-60, Math.min(70, down.o.p + dy * .35));
        st.redraw();
      });
      function up(){ if (down && !down.moved) st.noClick = false; down = null; }
      cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", function(){ down = null; });
      cv.addEventListener("wheel", function(e){ if (!e.ctrlKey) return; e.preventDefault();   /* צביטה במשטח מגע / Ctrl + גלגלת */
        st.orb.z = Math.max(.6, Math.min(2.6, st.orb.z * Math.exp(-e.deltaY * .01))); st.redraw(); }, {passive: false});
      st.redraw();
    });
  }
  function clamp01(x){ return Math.max(0, Math.min(1, x)); }
  function scene3(st){
    var pl = st.pl, sub = st.sub, t = st.t, mv = st.mv, res = mv ? poseM(mv, t) : pose(pl, sub, t), P = res.P, pq = mv ? mv.pq : planeQuad(pl, sub);
    function hl(nm){ return !!(mv && nm && mv.hl.indexOf(nm) >= 0); }
    var caps = [], balls = [], plates = [];
    function cp(a, b, w, nm){ caps.push({a: a, b: b, r: w / 2, hl: hl(nm)}); }
    for (var i = 0; i < 2; i++) {
      cp(P.hp[i], P.kn[i], 13, "th" + i); cp(P.kn[i], P.an[i], 11, "sk" + i);
      if (P.foot[i]) plates.push({q: P.foot[i].q, n: P.foot[i].n, box: P.foot[i].box, hl: hl("ft" + i)}); else cp(P.an[i], P.toe[i], 8, "ft" + i);
      cp(P.sh[i], P.el[i], 10, "ua" + i); cp(P.el[i], P.wr[i], 8.5, "fa" + i);
      if (P.hand[i]) { plates.push({q: P.hand[i].q, n: P.hand[i].n, hl: hl("hd" + i)}); cp(P.thb[i], P.th[i], 3.5, "hd" + i); }
      else if (P.hd && P.hd[i]) cp(P.wr[i], P.hd[i], 7, "hd" + i); else balls.push({c: P.wr[i], r: 4.6, hl: hl("hd" + i)});
    }
    function up(p){ return bend(rotY(p, res.tw), res.tf); }
    function head(p){ return up(res.nk ? bend(p, -res.nk, 158) : p); }
    /* הגו: טבעות אליפטיות מהכתפיים עד האגן, עם הסיבוב (tw) והכפיפה (tf) של פלג הגוף העליון */
    var RW = [[19, 149 + res.el0 * .5, 8.5], [18.5, 142, 9.5], [16.5, 131, 10], [15, 119, 9.5], [14, 107, 9], [15, 96, 9.5], [15.5, 89, 9], [13, 82, 7.5]];
    var rings = RW.map(function(r){
      var a = res.tw * clamp01((r[1] - 92) / 50), ring = [];
      for (var k = 0; k < 18; k++) { var th = k / 18 * TAU; ring.push(bend(rotY(v(r[0] * Math.cos(th), r[1], r[2] * Math.sin(th)), a), res.tf)); }
      return ring;
    });
    cp(up(v(0, 150 + res.el0 * .3, 0)), up(v(0, 160, 0)), 9);
    var s = {caps: caps, balls: balls, plates: plates, rings: rings, head: {c: head(v(0, 171, 0)), r: 12, nose: head(v(0, 171, 11.5))}, scap: [], trace: [], plane: pq ? {q: pq.q} : null};
    if (P.scap.length) {   /* השכמות מעל פני הגב */
      s.scap = P.scap.map(function(q){ return q.map(function(p){ return v(p[0], p[1], p[2] - 2.4); }); });
      s.spine = [v(0, 152, -11), v(0, 96, -11)];
    }
    var keys = mv ? mv.tr : {hor: ["wr"], rot: ["wr", "toe"], pron: ["th"], inv: ["toe"], scap: [], spine: ["wr"], ankle: ["toe"], arms: ["wr"], legs: ["an"], both: ["wr", "an"]}[sub] || [];
    keys.forEach(function(k){ for (var j = 0; j < 2; j++) {
      if (mv && !mv.both && j === 0) continue;
      var pts = []; for (var n = 0; n <= 48; n++) pts.push((mv ? poseM(mv, n / 48) : pose(pl, sub, n / 48)).P[k][j]);
      s.trace.push(pts);
    } });
    s.res = res; s.pq = pq;
    return s;
  }
  function draw3(st){
    var s = scene3(st), o = st.orb, c = st.cam;
    /* בתלת-ממד: הטיה קלה מהזווית השטוחה (מהצד / מלפנים / מאחור), לכיוון הצד הימני של הדמות ומעט מלמעלה, כדי שהעומק ייראה */
    var ty = Math.cos(c[0] * D2R) > .5 ? 16 : -16, tp = c[1] >= 30 ? 0 : 8;
    var vw = [c[0] + ty + o.y, Math.max(-75, Math.min(85, c[1] + tp + o.p)), c[2] * o.z, c[3], c[4], c[5]];
    st.r3.render(s, vw);
    if (st.rst) st.rst.hidden = !(Math.abs(o.y) > .5 || Math.abs(o.p) > .5 || Math.abs(o.z - 1) > .01);
    /* שם המישור, ליד הפינה הרחוקה ביותר מהמרכז (כמו ב-SVG) */
    if (s.pq) {
      var Q = s.pq.q.map(st.r3.project), W = 360, H = 300;
      var lab = Q.slice().sort(function(a, b){ return (Math.round(Math.abs(b[0] - W / 2)) - Math.round(Math.abs(a[0] - W / 2))) || (b[1] - a[1]); })[0];
      var right = lab[0] >= W / 2, lx = right ? lab[0] + 8 : lab[0] - 8;
      if (right && lx > W - 84) { lx = W - 6; right = false; } else if (!right && lx < 84) { lx = 6; right = true; }
      var ly = Math.max(52, Math.min(H - 10, lab[1] + 5));
      st.lab.textContent = "מישור " + PL[st.pl].he; st.lab.hidden = false;
      st.lab.style.top = (ly / H * 100) + "%";
      if (right) { st.lab.style.left = (lx / W * 100) + "%"; st.lab.style.right = "auto"; } else { st.lab.style.right = ((W - lx) / W * 100) + "%"; st.lab.style.left = "auto"; }
    } else st.lab.hidden = true;
    st.now.textContent = st.mv ? (Math.sin(TAU * st.t) >= -1e-9 ? st.mv.name : "↩ חזרה") : nowLabel(st.pl, st.sub, st.t, s.res);
  }

  function draw(st){
    if (st.r3) return draw3(st);
    var pl = st.pl, sub = st.sub, t = st.t, W = 360, H = 300;
    var cam = Cam(st.cam, W, 152), S = cam.S, K = st.cam[2];
    var mv = st.mv, res = mv ? poseM(mv, t) : pose(pl, sub, t), P = res.P, pq = mv ? mv.pq : planeQuad(pl, sub);
    var g = pq ? cam.raw(add(pq.o, pq.n))[2] - cam.raw(pq.o)[2] : 1;
    function side(m){ if (!pq) return 1; var d = (m[0] - pq.o[0]) * pq.n[0] + (m[1] - pq.o[1]) * pq.n[1] + (m[2] - pq.o[2]) * pq.n[2]; return Math.abs(d) < 3 ? 1 : (d * g > 0 ? 1 : -1); }
    var torsoDepth = cam.raw(v(0, 120, 0))[2], items = [];
    function hl(nm){ return mv && nm && mv.hl.indexOf(nm) >= 0; }
    function seg(a, b, w, nm){
      var A = S(a), B = S(b), m = mul(add(a, b), .5), dep = (A[2] + B[2]) / 2, ww = w * K / 1.2;
      var cls = hl(nm) ? "hl" : dep < torsoDepth - 3 ? "bf" : "bn", d = path([A, B]);
      items.push({d: dep, s: side(m), h: '<path class="bo" style="stroke-width:' + f1(ww + 4) + '" d="' + d + '"/><path class="' + cls + '" style="stroke-width:' + f1(ww) + '" d="' + d + '"/>'});
    }
    function dot(c, r, nm){ var C = S(c), cls = hl(nm) ? "hlf" : C[2] < torsoDepth - 3 ? "ff" : "fn"; items.push({d: C[2] + .5, s: side(c), h: '<circle class="' + cls + '" cx="' + f1(C[0]) + '" cy="' + f1(C[1]) + '" r="' + f1(r * K) + '"/>'}); }
    function plate(o, nm){   /* לוח (כף יד / סוליה): כתום כשהצד הצבוע פונה למצלמה. box = עובי (כף רגל) */
      var Q = o.q.map(S), c = mul(o.q.reduce(function(a, p){ return add(a, p); }, v(0, 0, 0)), .25);
      var facing = cam.raw(add(c, o.n))[2] - cam.raw(c)[2] > 0, dep = Q.reduce(function(a, p){ return a + p[2]; }, 0) / 4;
      var body = hl(nm) ? "hlf" : dep < torsoDepth - 3 ? "ff" : "fn", h = "";
      if (o.box) { h = '<path class="' + body + '" d="' + path(hull(Q.concat(o.q.map(function(p){ return S(add(p, o.box)); })))) + 'Z"/>'; if (facing) h += '<path class="pal" d="' + path(Q) + 'Z"/>'; }
      else h = '<path class="' + (facing ? "pal" : body) + '" d="' + path(Q) + 'Z"/>';
      items.push({d: dep + .3, s: side(c), h: h});
    }
    for (var i = 0; i < 2; i++) {
      seg(P.hp[i], P.kn[i], 13, "th" + i); seg(P.kn[i], P.an[i], 11, "sk" + i);
      if (P.foot[i]) plate(P.foot[i], "ft" + i); else seg(P.an[i], P.toe[i], 8, "ft" + i);
      seg(P.sh[i], P.el[i], 10, "ua" + i); seg(P.el[i], P.wr[i], 8.5, "fa" + i);
      if (P.hand[i]) { plate(P.hand[i], "hd" + i); seg(P.thb[i], P.th[i], 3.5, "hd" + i); }
      else if (P.hd && P.hd[i]) seg(P.wr[i], P.hd[i], 7, "hd" + i); else dot(P.wr[i], 4.2, "hd" + i);
    }
    /* פלג גוף עליון: מעטפת של נקודות הגו (עובד מכל זווית). בסיבוב הגו החלק העליון מסתובב מעל האגן */
    var rows = [[19, 149 + res.el0 * .5], [15, 118], [15, 90]];
    function torso(rs, sd){
      var tp = [];
      rs.forEach(function(r){ var a = res.tw * Math.max(0, Math.min(1, (r[1] - 92) / 50)); [-1, 1].forEach(function(sx){ [-7, 7].forEach(function(z){ tp.push(S(bend(rotY(v(sx * r[0], r[1], z), a), res.tf))); }); }); });
      items.push({d: torsoDepth - (sd < 0 ? 1 : 0), s: sd, h: '<path class="tor" d="' + path(hull(tp)) + 'Z"/>'});
    }
    if (pq && pq.n[1] === 1 && pq.o[1] > 92 && pq.o[1] < 150) {   /* המישור האופקי חותך את הגו */
      var hh = pq.o[1], wh = hh >= 118 ? 15 + (hh - 118) / 31 * 4 : 15;
      torso(rows.filter(function(r){ return r[1] >= hh; }).concat([[wh, hh]]), g > 0 ? 1 : -1);
      torso([[wh, hh]].concat(rows.filter(function(r){ return r[1] < hh; })), g > 0 ? -1 : 1);
    } else torso(rows, 1);
    function up(p){ return bend(rotY(p, res.tw), res.tf); }
    function head(p){ return up(res.nk ? bend(p, -res.nk, 158) : p); }
    seg(up(v(0, 150 + res.el0 * .3, 0)), up(v(0, 158, 0)), 9);
    var hd = S(head(v(0, 171, 0))), ns = S(head(v(0, 171, 11.5)));
    items.push({d: hd[2] + 1, s: 1, h: '<circle class="fn" cx="' + f1(hd[0]) + '" cy="' + f1(hd[1]) + '" r="' + f1(12 * K) + '"/>'
      + (ns[2] > hd[2] - 2 ? '<circle class="nose" cx="' + f1(ns[0]) + '" cy="' + f1(ns[1]) + '" r="' + f1(2.2 * K) + '"/>' : '')});
    if (P.scap.length) {   /* עמוד השדרה והשכמות על הגב */
      items.push({d: torsoDepth + 20, s: 1, h: '<path class="spn" d="' + path([S(v(0, 152, -9)), S(v(0, 96, -9))]) + '"/>'
        + P.scap.map(function(q){ return '<path class="scp" d="' + path(q.map(S)) + 'Z"/>'; }).join("")});
    }
    /* מסלולי התנועה (מקווקו) לאורך כל המחזור */
    var keys = mv ? mv.tr : {hor: ["wr"], rot: ["wr", "toe"], pron: ["th"], inv: ["toe"], scap: [], spine: ["wr"], ankle: ["toe"], arms: ["wr"], legs: ["an"], both: ["wr", "an"]}[sub] || [], trc = "";
    keys.forEach(function(k){ for (var j = 0; j < 2; j++) {
      if (mv && !mv.both && j === 0) continue;   /* בתנועה של שריר זז רק הצד הימני */
      var pts = []; for (var n = 0; n <= 48; n++) pts.push(S((mv ? poseM(mv, n / 48) : pose(pl, sub, n / 48)).P[k][j]));
      trc += '<path class="trc" d="' + path(pts) + '"/>';
    } });
    var plane = "";
    if (pq) {
      var Q = pq.q.map(S);
      plane = '<path class="plq" d="' + path(Q) + 'Z"/>';
      /* שם המישור: מחוץ לפינה הרחוקה ביותר מהמרכז (לצדדים), בתיקו הפינה התחתונה (למעלה יש את התגיות) */
      var lab = Q.slice().sort(function(a, b){ return (Math.round(Math.abs(b[0] - W / 2)) - Math.round(Math.abs(a[0] - W / 2))) || (b[1] - a[1]); })[0];
      var right = lab[0] >= W / 2, lx = right ? lab[0] + 8 : lab[0] - 8, anc = right ? "start" : "end";
      if (right && lx > W - 84) { lx = W - 6; anc = "end"; } else if (!right && lx < 84) { lx = 6; anc = "start"; }
      var ly = Math.max(52, Math.min(H - 10, lab[1] + 5));
      plane += '<text class="plt" x="' + f1(lx) + '" y="' + f1(ly) + '" text-anchor="' + anc + '" direction="ltr">מישור ' + PL[pl].he + '</text>';
    }
    var gnd = S(v(0, 0, 4));
    var back = items.filter(function(it){ return it.s < 0; }).sort(function(a, b){ return a.d - b.d; });
    var front = items.filter(function(it){ return it.s >= 0; }).sort(function(a, b){ return a.d - b.d; });
    st.svg.innerHTML = '<ellipse class="gnd" cx="' + f1(gnd[0]) + '" cy="' + f1(gnd[1] + 2) + '" rx="' + f1(38 * K) + '" ry="' + f1((5 + 8 * Math.sin(Math.abs(st.cam[1]) * D2R)) * K) + '"/>'
      + back.map(function(i){ return i.h; }).join("") + plane + trc + front.map(function(i){ return i.h; }).join("");
    st.now.textContent = mv ? (Math.sin(TAU * t) >= -1e-9 ? mv.name : "↩ חזרה") : nowLabel(pl, sub, t, res);
  }

  function mount(el){
    el.setAttribute("data-on", "1");
    var st = {pl: el.getAttribute("data-pl") || "sag", sub: null, t: 0, play: false, cam: null, three: false, last: 0, vis: true};
    var imgs = window.PLANE_IMG || {};
    el.innerHTML = '<div class="pla-tabs" role="tablist" aria-label="בחירת מישור">' + ORDER.map(function(k){
        return '<button type="button" role="tab" data-k="' + k + '" style="--c:var(--pl-' + k + ')">מישור ' + PL[k].he + '<small>' + PL[k].en + '</small></button>'; }).join("") + '</div>'
      + '<div class="pla-seg" role="group" aria-label="איזו תנועה"></div>'
      + '<div class="pla-stage" role="img"><svg viewBox="0 0 360 300" xmlns="http://www.w3.org/2000/svg"></svg><span class="pla-now" aria-live="polite"></span><span class="pla-view"></span><button type="button" class="pla-go">▶ לחצו להפעלה</button></div>'
      + '<p class="pla-sub"></p>'
      + '<div class="pla-ctl"><button type="button" class="pla-btn pla-pp">▶ הפעלה</button>'
      + '<input type="range" class="pla-rng" min="0" max="1000" value="0" aria-label="גרירה ידנית של התנועה">'
      + '<button type="button" class="pla-btn pla-3d" aria-pressed="false">🧊 מבט תלת-ממדי</button></div>'
      + '<div class="pla-info"></div>'
      + '<details class="pla-img" hidden><summary>📊 כך זה מופיע במצגת</summary><img alt=""></details>'
      + '<p class="pla-note">⚠️ <b>הדגמה בלבד:</b> דמות סכמטית שמראה את כיוון התנועה ביחס למישור. הטווחים והפרופורציות לא מדויקים אנטומית. הקו המקווקו הוא המסלול של כף היד, של האגודל או של כף הרגל.</p>';
    st.svg = el.querySelector("svg"); st.now = el.querySelector(".pla-now"); st.stage = el.querySelector(".pla-stage");
    var stage = st.stage, go = el.querySelector(".pla-go"), pp = el.querySelector(".pla-pp"), rng = el.querySelector(".pla-rng"), b3 = el.querySelector(".pla-3d");
    var camFrom = null, camTo = null, camT = 1;
    function target(){ var b = VIEW[viewKey(st.pl, st.sub)].slice();
      if (st.three) { if (st.sub === "scap") { b[0] = 145; b[1] = 22; } else { b[0] = 38; b[1] = st.pl === "tr" ? 30 : 20; } }
      return b; }
    function setCam(anim){ if (st.orb) st.orb = {y: 0, p: 0, z: 1}; var to = target(); if (!st.cam || !anim) { st.cam = to.slice(); camT = 1; return; } camFrom = st.cam.slice(); camTo = to; camT = 0; }
    function period(){ return st.sub === "scap" ? 9 : 3.4; }
    function setSub(s){
      st.sub = s;
      el.querySelectorAll(".pla-seg button").forEach(function(x){ x.setAttribute("aria-pressed", x.dataset.s === s ? "true" : "false"); });
      el.querySelector(".pla-sub").innerHTML = SUBNOTE[st.pl + ":" + s] || "";
    }
    function setPl(k){
      st.pl = k; st.t = PL[k].t0;
      el.style.setProperty("--c", "var(--pl-" + k + ")");
      el.querySelectorAll(".pla-tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.k === k ? "true" : "false"); });
      el.querySelector(".pla-seg").innerHTML = PL[k].subs.map(function(s){ return '<button type="button" data-s="' + s[0] + '">' + s[1] + '</button>'; }).join("");
      setSub(PL[k].subs[0][0]);
      el.querySelector(".pla-info").innerHTML = PL[k].info;
      var im = imgs[k], det = el.querySelector(".pla-img");
      det.hidden = !im; if (im) { det.querySelector("img").src = im; det.querySelector("img").alt = "מישור " + PL[k].he + ", מתוך המצגת"; }
      stage.setAttribute("aria-label", "הדגמה מונפשת של תנועה במישור ה" + PL[k].he);
    }
    function paint(){
      el.querySelector(".pla-view").textContent = (st.three ? "מבט באלכסון" : (VNAME[st.pl + ":" + st.sub] || VNAME[st.pl])) + (st.r3 ? " · גררו לסיבוב" : "");
      b3.textContent = st.r3 ? "🧊 מבט באלכסון" : "🧊 מבט תלת-ממדי";
      rng.value = Math.round(st.t * 1000) % 1000;
      pp.textContent = st.play ? "⏸ עצירה" : "▶ הפעלה"; pp.classList.toggle("on", st.play);
      go.hidden = st.play || st.started;
      draw(st);
    }
    var raf = 0;
    function kick(){ st.last = 0; if (!raf) raf = requestAnimationFrame(tick); }
    function play(on){ st.play = on; if (on) st.started = true; paint(); if (on) kick(); }
    function tick(ts){
      raf = 0;
      if (!document.body.contains(el)) return;
      if (st.vis) {
        var dt = st.last ? Math.min(.05, (ts - st.last) / 1000) : 0; st.last = ts;
        if (st.play) st.t = (st.t + dt / period()) % 1;
        if (camT < 1) { camT = Math.min(1, camT + dt / .7); var e = camT < .5 ? 2 * camT * camT : 1 - Math.pow(-2 * camT + 2, 2) / 2;
          st.cam = camFrom.map(function(a, i){ return a + (camTo[i] - a) * e; }); }
        paint();
      }
      if (st.play || camT < 1) raf = requestAnimationFrame(tick); else st.last = 0;
    }
    el.querySelector(".pla-tabs").onclick = function(e){ var b = e.target.closest("button[data-k]"); if (!b || b.dataset.k === st.pl) return; setPl(b.dataset.k); setCam(true); paint(); kick(); };
    el.querySelector(".pla-seg").onclick = function(e){ var b = e.target.closest("button[data-s]"); if (!b || b.dataset.s === st.sub) return; setSub(b.dataset.s); if (st.sub === "scap") st.t = .08; setCam(true); paint(); kick(); };
    stage.onclick = function(){ if (st.noClick) { st.noClick = false; return; } play(!st.play); };
    pp.onclick = function(){ play(!st.play); };
    st.redraw = paint;
    rng.oninput = function(){ st.started = true; st.play = false; st.t = rng.value / 1000; paint(); };
    b3.onclick = function(){ st.three = !st.three; b3.setAttribute("aria-pressed", st.three ? "true" : "false"); setCam(true); paint(); kick(); };
    if ("IntersectionObserver" in window) new IntersectionObserver(function(es){ st.vis = es[0].isIntersecting; if (st.vis) try3(st); if (st.vis && st.play) kick(); }, {rootMargin: "200px 0px"}).observe(el);
    else try3(st);
    setPl(st.pl); setCam(false); paint();
  }

  function scan(root){ (root || document).querySelectorAll(".pla:not([data-on])").forEach(mount); }
  window.RTPlanes = {scan: scan, move: moveTo, has: function(key){ return !!MOVES[key]; }};
  function start(){ scan(); new MutationObserver(function(){ scan(); if (live3.length) sweep3(); }).observe(document.body, {childList: true, subtree: true}); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
