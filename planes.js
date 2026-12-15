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
    + ".pla svg .plq{fill:var(--c);fill-opacity:.13;stroke:var(--c);stroke-width:2;stroke-opacity:.75}"
    + ".pla svg .plt{fill:var(--c);font-weight:800;font-size:14px;font-family:inherit}"
    + ".pla svg .trc{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:5 5;stroke-linecap:round;opacity:.85}"
    + ".pla svg .gnd{fill:var(--ink,#1A2530);opacity:.08}"
    + ".pla svg .bo{stroke:var(--pl-edge);fill:none;stroke-linecap:round;stroke-linejoin:round}"
    + ".pla svg .bn{stroke:var(--pl-near);fill:none;stroke-linecap:round;stroke-linejoin:round}"
    + ".pla svg .bf{stroke:var(--pl-far);fill:none;stroke-linecap:round;stroke-linejoin:round}"
    + ".pla svg .fn{fill:var(--pl-near);stroke:var(--pl-edge);stroke-width:2}"
    + ".pla svg .ff{fill:var(--pl-far);stroke:var(--pl-edge);stroke-width:2}"
    + ".pla svg .tor{fill:var(--pl-near);stroke:var(--pl-edge);stroke-width:2;stroke-linejoin:round}"
    + ".pla svg .pal{fill:var(--pl-palm);stroke:var(--pl-edge);stroke-width:1.5;stroke-linejoin:round}"
    + ".pla svg .scp{fill:var(--c);fill-opacity:.8;stroke:var(--pl-edge);stroke-width:1.5;stroke-linejoin:round}"
    + ".pla svg .spn{stroke:var(--pl-edge);stroke-width:2.5;stroke-dasharray:3 4;fill:none;opacity:.9}"
    + ".pla svg .nose{fill:var(--pl-edge)}"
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

  function f1(n){ return n.toFixed(1); }
  function path(pts){ return "M" + pts.map(function(p){ return f1(p[0]) + " " + f1(p[1]); }).join("L"); }
  function draw(st){
    var pl = st.pl, sub = st.sub, t = st.t, W = 360, H = 300;
    var cam = Cam(st.cam, W, 152), S = cam.S, K = st.cam[2];
    var res = pose(pl, sub, t), P = res.P, pq = planeQuad(pl, sub);
    var g = pq ? cam.raw(add(pq.o, pq.n))[2] - cam.raw(pq.o)[2] : 1;
    function side(m){ if (!pq) return 1; var d = (m[0] - pq.o[0]) * pq.n[0] + (m[1] - pq.o[1]) * pq.n[1] + (m[2] - pq.o[2]) * pq.n[2]; return Math.abs(d) < 3 ? 1 : (d * g > 0 ? 1 : -1); }
    var torsoDepth = cam.raw(v(0, 120, 0))[2], items = [];
    function seg(a, b, w){
      var A = S(a), B = S(b), m = mul(add(a, b), .5), dep = (A[2] + B[2]) / 2, ww = w * K / 1.2;
      var cls = dep < torsoDepth - 3 ? "bf" : "bn", d = path([A, B]);
      items.push({d: dep, s: side(m), h: '<path class="bo" stroke-width="' + f1(ww + 4) + '" d="' + d + '"/><path class="' + cls + '" stroke-width="' + f1(ww) + '" d="' + d + '"/>'});
    }
    function dot(c, r){ var C = S(c), cls = C[2] < torsoDepth - 3 ? "ff" : "fn"; items.push({d: C[2] + .5, s: side(c), h: '<circle class="' + cls + '" cx="' + f1(C[0]) + '" cy="' + f1(C[1]) + '" r="' + f1(r * K) + '"/>'}); }
    function plate(o){   /* לוח (כף יד / סוליה): כתום כשהצד הצבוע פונה למצלמה. box = עובי (כף רגל) */
      var Q = o.q.map(S), c = mul(o.q.reduce(function(a, p){ return add(a, p); }, v(0, 0, 0)), .25);
      var facing = cam.raw(add(c, o.n))[2] - cam.raw(c)[2] > 0, dep = Q.reduce(function(a, p){ return a + p[2]; }, 0) / 4;
      var body = dep < torsoDepth - 3 ? "ff" : "fn", h = "";
      if (o.box) { h = '<path class="' + body + '" d="' + path(hull(Q.concat(o.q.map(function(p){ return S(add(p, o.box)); })))) + 'Z"/>'; if (facing) h += '<path class="pal" d="' + path(Q) + 'Z"/>'; }
      else h = '<path class="' + (facing ? "pal" : body) + '" d="' + path(Q) + 'Z"/>';
      items.push({d: dep + .3, s: side(c), h: h});
    }
    for (var i = 0; i < 2; i++) {
      seg(P.hp[i], P.kn[i], 13); seg(P.kn[i], P.an[i], 11);
      if (P.foot[i]) plate(P.foot[i]); else seg(P.an[i], P.toe[i], 8);
      seg(P.sh[i], P.el[i], 10); seg(P.el[i], P.wr[i], 8.5);
      if (P.hand[i]) { plate(P.hand[i]); seg(P.thb[i], P.th[i], 3.5); } else dot(P.wr[i], 4.2);
    }
    /* פלג גוף עליון: מעטפת של נקודות הגו (עובד מכל זווית). בסיבוב הגו החלק העליון מסתובב מעל האגן */
    var rows = [[19, 149 + res.el0 * .5], [15, 118], [15, 90]];
    function torso(rs, sd){
      var tp = [];
      rs.forEach(function(r){ var a = res.tw * Math.max(0, Math.min(1, (r[1] - 92) / 50)); [-1, 1].forEach(function(sx){ [-7, 7].forEach(function(z){ tp.push(S(rotY(v(sx * r[0], r[1], z), a))); }); }); });
      items.push({d: torsoDepth - (sd < 0 ? 1 : 0), s: sd, h: '<path class="tor" d="' + path(hull(tp)) + 'Z"/>'});
    }
    if (pq && pq.n[1] === 1 && pq.o[1] > 92 && pq.o[1] < 150) {   /* המישור האופקי חותך את הגו */
      var hh = pq.o[1], wh = hh >= 118 ? 15 + (hh - 118) / 31 * 4 : 15;
      torso(rows.filter(function(r){ return r[1] >= hh; }).concat([[wh, hh]]), g > 0 ? 1 : -1);
      torso([[wh, hh]].concat(rows.filter(function(r){ return r[1] < hh; })), g > 0 ? -1 : 1);
    } else torso(rows, 1);
    seg(rotY(v(0, 150 + res.el0 * .3, 0), res.tw), rotY(v(0, 158, 0), res.tw), 9);
    var hd = S(v(0, 171, 0)), ns = S(rotY(v(0, 171, 11.5), res.tw));
    items.push({d: hd[2] + 1, s: 1, h: '<circle class="fn" cx="' + f1(hd[0]) + '" cy="' + f1(hd[1]) + '" r="' + f1(12 * K) + '"/>'
      + (ns[2] > hd[2] - 2 ? '<circle class="nose" cx="' + f1(ns[0]) + '" cy="' + f1(ns[1]) + '" r="' + f1(2.2 * K) + '"/>' : '')});
    if (sub === "scap") {   /* עמוד השדרה והשכמות על הגב */
      items.push({d: torsoDepth + 20, s: 1, h: '<path class="spn" d="' + path([S(v(0, 152, -9)), S(v(0, 96, -9))]) + '"/>'
        + P.scap.map(function(q){ return '<path class="scp" d="' + path(q.map(S)) + 'Z"/>'; }).join("")});
    }
    /* מסלולי התנועה (מקווקו) לאורך כל המחזור */
    var keys = {hor: ["wr"], rot: ["wr", "toe"], pron: ["th"], inv: ["toe"], scap: [], spine: ["wr"], ankle: ["toe"], arms: ["wr"], legs: ["an"], both: ["wr", "an"]}[sub] || [], trc = "";
    keys.forEach(function(k){ for (var j = 0; j < 2; j++) {
      var pts = []; for (var n = 0; n <= 48; n++) pts.push(S(pose(pl, sub, n / 48).P[k][j]));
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
    st.now.textContent = nowLabel(pl, sub, t, res);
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
    st.svg = el.querySelector("svg"); st.now = el.querySelector(".pla-now");
    var stage = el.querySelector(".pla-stage"), go = el.querySelector(".pla-go"), pp = el.querySelector(".pla-pp"), rng = el.querySelector(".pla-rng"), b3 = el.querySelector(".pla-3d");
    var camFrom = null, camTo = null, camT = 1;
    function target(){ var b = VIEW[viewKey(st.pl, st.sub)].slice();
      if (st.three) { if (st.sub === "scap") { b[0] = 145; b[1] = 22; } else { b[0] = 38; b[1] = st.pl === "tr" ? 30 : 20; } }
      return b; }
    function setCam(anim){ var to = target(); if (!st.cam || !anim) { st.cam = to.slice(); camT = 1; return; } camFrom = st.cam.slice(); camTo = to; camT = 0; }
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
      el.querySelector(".pla-view").textContent = st.three ? "מבט תלת-ממדי" : (VNAME[st.pl + ":" + st.sub] || VNAME[st.pl]);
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
    stage.onclick = function(){ play(!st.play); };
    pp.onclick = function(){ play(!st.play); };
    rng.oninput = function(){ st.started = true; st.play = false; st.t = rng.value / 1000; paint(); };
    b3.onclick = function(){ st.three = !st.three; b3.setAttribute("aria-pressed", st.three ? "true" : "false"); setCam(true); paint(); kick(); };
    if ("IntersectionObserver" in window) new IntersectionObserver(function(es){ st.vis = es[0].isIntersecting; if (st.vis && st.play) kick(); }).observe(el);
    setPl(st.pl); setCam(false); paint();
  }

  function scan(root){ (root || document).querySelectorAll(".pla:not([data-on])").forEach(mount); }
  window.RTPlanes = {scan: scan};
  function start(){ scan(); new MutationObserver(function(){ scan(); }).observe(document.body, {childList: true, subtree: true}); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
