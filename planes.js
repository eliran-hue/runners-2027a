/* שלושת מישורי התנועה: הדגמה מונפשת (מ-15/12/2026, לבקשת אלירן; מחליפה את התרשים הסטטי "3 המישורים", שהיה מבלבל).
   בעמוד: <div class="pla"></div> בתוך פרק (הקובץ מוצא אותו לבד, גם אחרי ציור מחדש של הפרק).
   דמות סכמטית בתלת-ממד (הטלה אורתוגרפית ל-SVG), ושלוש מצלמות לפי ההנחיה של אלירן:
     חזיתי: הדמות מולנו, הרחקה וקירוב של הידיים והרגליים.
     חיצי:  הדמות מהצד (90°), הידיים והרגליים קדימה ואחורה.
     אופקי: הדמות בזווית ומלמעלה; הרחקה וקירוב אופקיים בכתף, או סיבוב בכתף ובירך.
   הכפתור "מבט תלת-ממדי" מסובב את המצלמה לזווית אלכסונית, כדי לראות איך המישור עובר בגוף.
   תמונות מהמצגת (לא חובה): window.PLANE_IMG = {sag, fr, tr} (data URI), מוצגות מתחת להדגמה. */
(function(){
  if (window.RTPlanes) return;
  var NS = "http://www.w3.org/2000/svg";
  var css = ""
    + ".pla{--pl-sag:#2C6AD6;--pl-fr:#8549CC;--pl-tr:#1C9461;--pl-near:#55657A;--pl-far:#A3B0C0;--pl-edge:var(--paper,#fff);border:1px solid var(--line,#D3DCE3);border-radius:16px;background:var(--paper,#fff);padding:12px;margin:8px 0 4px}"
    + ":root[data-theme=dark] .pla{--pl-sag:#82AAFF;--pl-fr:#C29CFF;--pl-tr:#5ECC93;--pl-near:#D2DCE8;--pl-far:#7F8EA3}"
    + "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pla{--pl-sag:#82AAFF;--pl-fr:#C29CFF;--pl-tr:#5ECC93;--pl-near:#D2DCE8;--pl-far:#7F8EA3}}"
    + ".pla-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}"
    + ".pla-tabs button{font:inherit;font-weight:800;font-size:15.5px;border:2px solid var(--line,#D3DCE3);background:transparent;color:var(--ink,#1A2530);border-radius:12px;padding:8px 4px;cursor:pointer;line-height:1.2}"
    + ".pla-tabs button small{display:block;font-weight:600;font-size:12.5px;color:var(--muted,#5B6B78)}"
    + ".pla-tabs button[aria-selected=true]{border-color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);color:var(--c)}"
    + ".pla-stage{position:relative;margin-top:10px;border-radius:12px;background:color-mix(in srgb,var(--c) 5%,var(--bg,#F4F7FA));overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent}"
    + ".pla-stage svg{display:block;width:100%;height:auto;max-height:430px}"
    + ".pla-now{position:absolute;top:8px;inset-inline-start:10px;font-weight:800;font-size:15px;color:var(--c);background:var(--paper,#fff);border:1px solid color-mix(in srgb,var(--c) 40%,transparent);border-radius:999px;padding:3px 12px;pointer-events:none}"
    + ".pla-view{position:absolute;top:8px;inset-inline-end:10px;font-size:13px;color:var(--muted,#5B6B78);background:var(--paper,#fff);border-radius:999px;padding:3px 10px;pointer-events:none;border:1px solid var(--line,#D3DCE3)}"
    + ".pla-go{position:absolute;left:0;right:0;bottom:14px;margin:0 auto;width:max-content;font:inherit;font-weight:800;font-size:16px;border:0;border-radius:999px;padding:10px 20px;background:var(--c);color:#fff;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}"
    + ":root[data-theme=dark] .pla-go{color:#0B1220}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pla-go{color:#0B1220}}"
    + ".pla-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin-top:10px}"
    + ".pla-btn{font:inherit;font-weight:700;font-size:14.5px;border:1px solid var(--line,#D3DCE3);background:transparent;color:var(--ink,#1A2530);border-radius:999px;padding:6px 14px;cursor:pointer}"
    + ".pla-btn.on,.pla-btn[aria-pressed=true]{border-color:var(--c);color:var(--c);background:color-mix(in srgb,var(--c) 12%,transparent)}"
    + ".pla-seg{display:inline-flex;border:1px solid var(--line,#D3DCE3);border-radius:999px;overflow:hidden}"
    + ".pla-seg button{font:inherit;font-weight:700;font-size:14px;border:0;background:none;color:var(--muted,#5B6B78);padding:6px 12px;cursor:pointer}"
    + ".pla-seg button+button{border-inline-start:1px solid var(--line,#D3DCE3)}"
    + ".pla-seg button[aria-pressed=true]{background:var(--c);color:#fff}"
    + ":root[data-theme=dark] .pla-seg button[aria-pressed=true]{color:#0B1220}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .pla-seg button[aria-pressed=true]{color:#0B1220}}"
    + ".pla-rng{flex:1 1 140px;accent-color:var(--c);min-width:120px}"
    + ".pla button:focus-visible,.pla input:focus-visible{outline:3px solid var(--c);outline-offset:2px}"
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
    + ".pla svg .nose{fill:var(--pl-edge)}"
    + "@media (max-width:520px){.pla{padding:10px}.pla-tabs button{font-size:14.5px}.pla-info{font-size:15px}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var D2R = Math.PI / 180, TAU = Math.PI * 2;
  var PL = {
    sag: {he: "חיצי", en: "Sagittal", cam: [90, 0], camName: "מבט מהצד (90°)", t0: .2,
      subs: [["both", "ידיים ורגליים"], ["arms", "ידיים"], ["legs", "רגליים"]],
      info: '<p><b class="c">מישור חיצי</b> (Sagittal): מחלק את הגוף ל<b>ימין ושמאל</b>. התנועה <b>קדימה ואחורה</b>.</p><p>תנועות: <b>כפיפה</b> (Flexion), <b>פשיטה</b> (Extension) ו<b>פשיטת יתר</b> (Hyperextension). בכתף, במרפק, בכף היד, בירך, בברך, בקרסול ובעמוד השדרה.</p><p>מהצד, המישור הוא ה"דף" שמולכם, והגפיים נעות עליו.</p>'},
    fr: {he: "חזיתי", en: "Frontal", cam: [0, 0], camName: "מבט מלפנים", t0: .35,
      subs: [["both", "ידיים ורגליים"], ["arms", "ידיים"], ["legs", "רגליים"]],
      info: '<p><b class="c">מישור חזיתי</b> (Frontal): מחלק את הגוף ל<b>קדמי ואחורי</b>. התנועה <b>לצדדים</b>.</p><p>תנועות: <b>הרחקה</b> (Abduction) מהגוף ו<b>קירוב</b> (Adduction) אליו. בכתף ובירך.</p><p>מלפנים, המישור הוא ה"קיר" שעובר דרך הכתפיים, והגפיים נעות עליו.</p>'},
    tr: {he: "אופקי", en: "Transverse", cam: [35, 24], camName: "מבט בזווית, מלמעלה", t0: .35,
      subs: [["hor", "הרחקה וקירוב אופקיים"], ["rot", "סיבוב בכתף ובירך"]],
      info: '<p><b class="c">מישור אופקי</b> (Transverse): מקביל לרצפה, ומחלק את הגוף ל<b>עליון ותחתון</b>.</p><p>תנועות: <b>קירוב אופקי</b> ו<b>הרחקה אופקית</b> (Horizontal adduction / abduction) של גפה מורמת, בכתף ובירך; ו<b>סיבוב</b> (Rotation) <b>חיצוני</b> (Lateral) ו<b>פנימי</b> (Medial): בכתף, בירך, בברך (רק כשהיא כפופה) ובגו.</p><p>דמיינו שולחן בגובה התנועה: הגפה מחליקה עליו.</p>'}
  };
  var ORDER = ["sag", "fr", "tr"];
  var CAM3D = [38, 20];

  function v(x, y, z){ return [x, y, z]; }
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, k){ return [a[0] * k, a[1] * k, a[2] * k]; }
  var DOWN = v(0, -1, 0);
  /* כיוון גפה: כפיפה במישור החיצי (a), הרחקה במישור החזיתי (b, sg = צד), סיבוב סביב ציר אנכי (h) */
  function flex(a){ a *= D2R; return v(0, -Math.cos(a), Math.sin(a)); }
  function abd(b, sg){ b *= D2R; return v(sg * Math.sin(b), -Math.cos(b), 0); }
  function horiz(h, sg){ h *= D2R; return v(sg * Math.sin(h), 0, Math.cos(h)); }

  /* תנוחה בזמן t (0..1): מחזירה את כל המקטעים בעולם (ס"מ, y למעלה, z קדימה, x+ = שמאל הדמות) */
  function pose(pl, sub, t){
    var s = Math.sin(TAU * t), c01 = (1 - Math.cos(TAU * t)) / 2;
    var P = {sh: [], el: [], wr: [], hp: [], kn: [], an: [], toe: []};
    var arms = sub !== "legs", legs = sub !== "arms";
    [1, -1].forEach(function(sg, i){
      var sh = v(sg * 18, 147, 0), hp = v(sg * 9, 92, 0);
      var u = DOWN, f = DOWN, lu = DOWN, foot = v(0, 0, 1), la = 0;
      if (pl === "sag") {
        var x = sg === -1 ? s : -s;                 /* יד ימין קדימה = רגל ימין אחורה */
        if (arms) u = f = flex(x > 0 ? 75 * x : 45 * x);
        if (legs) { la = -x > 0 ? 35 * -x : 22 * -x; lu = flex(la); foot = flex(la + 90); }   /* כף הרגל ניצבת לשוק */
      } else if (pl === "fr") {
        if (arms) u = f = abd(150 * c01, sg);
        if (legs) lu = abd(32 * c01, sg);
      } else if (sub === "hor") {
        u = f = horiz(-28 + 118 * c01, sg);          /* מורמת קדימה, נעה החוצה ופנימה */
      } else {                                       /* rot: מרפק כפוף 90°, האמה נעה בגובה המרפק */
        f = horiz(-42 + 102 * c01, sg);
        foot = horiz(-28 + 62 * c01, sg);
      }
      var el = add(sh, mul(u, 30)), wr = add(el, mul(f, 26));
      var kn = add(hp, mul(lu, 44)), an = add(kn, mul(lu, 43));
      P.sh[i] = sh; P.el[i] = el; P.wr[i] = wr; P.hp[i] = hp; P.kn[i] = kn; P.an[i] = an; P.toe[i] = add(an, mul(foot, 15));
    });
    return {P: P, s: s, c01: c01};
  }

  function Cam(th, ph){
    var ct = Math.cos(th * D2R), sn = Math.sin(th * D2R), cp = Math.cos(ph * D2R), sp = Math.sin(ph * D2R);
    return {
      p: function(q){ var x1 = q[0] * ct + q[2] * sn, z1 = -q[0] * sn + q[2] * ct;
        return [x1, q[1] * cp - z1 * sp, z1 * cp + q[1] * sp]; }   /* [מסך x, מסך y (למעלה), עומק (גדול = קרוב)] */
    };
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
    if (pl === "sag") return {n: v(1, 0, 0), o: v(0, 0, 0), q: [v(0, -4, -50), v(0, -4, 62), v(0, 214, 62), v(0, 214, -50)]};
    if (pl === "fr") return {n: v(0, 0, 1), o: v(0, 0, 0), q: [v(-80, -4, 0), v(80, -4, 0), v(80, 214, 0), v(-80, 214, 0)]};
    var h = sub === "rot" ? 117 : 147;
    return {n: v(0, 1, 0), o: v(0, h, 0), q: [v(-72, h, -42), v(72, h, -42), v(72, h, 62), v(-72, h, 62)]};
  }

  function nowLabel(pl, sub, t){
    var ds = Math.cos(TAU * t), dc = Math.sin(TAU * t);   /* נגזרות של s ושל c01 (עד קבוע) */
    if (pl === "sag") return "כפיפה ⇄ פשיטה";
    if (pl === "fr") return dc >= 0 ? "הרחקה (Abduction)" : "קירוב (Adduction)";
    if (sub === "hor") return dc >= 0 ? "הרחקה אופקית" : "קירוב אופקי";
    return dc >= 0 ? "סיבוב חיצוני (Lateral)" : "סיבוב פנימי (Medial)";
  }

  function draw(st){
    var pl = st.pl, sub = st.sub, t = st.t, cam = Cam(st.cam[0], st.cam[1]);
    var W = 360, H = 300, K = 1.2, CX = W / 2, GY = 278;
    function S(q){ var r = cam.p(q); return [CX + r[0] * K, GY - r[1] * K, r[2]]; }
    var res = pose(pl, sub, t), P = res.P;
    var pq = planeQuad(pl, sub);
    /* איזה צד של המישור קרוב למצלמה */
    var g = cam.p(add(pq.o, pq.n))[2] - cam.p(pq.o)[2];
    function side(m){ var d = (m[0] - pq.o[0]) * pq.n[0] + (m[1] - pq.o[1]) * pq.n[1] + (m[2] - pq.o[2]) * pq.n[2]; return Math.abs(d) < 3 ? 1 : (d * g > 0 ? 1 : -1); }
    var torsoDepth = cam.p(v(0, 120, 0))[2];
    var items = [];
    function seg(a, b, w){
      var A = S(a), B = S(b), m = mul(add(a, b), .5), dep = (A[2] + B[2]) / 2;
      var cls = dep < torsoDepth - 3 ? "bf" : "bn";
      items.push({d: dep, s: side(m), h: '<path class="bo" stroke-width="' + (w + 4) + '" d="M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + '"/>'
        + '<path class="' + cls + '" stroke-width="' + w + '" d="M' + A[0].toFixed(1) + ' ' + A[1].toFixed(1) + 'L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1) + '"/>'});
    }
    function dot(c, r){ var C = S(c), cls = C[2] < torsoDepth - 3 ? "ff" : "fn"; items.push({d: C[2] + .5, s: side(c), h: '<circle class="' + cls + '" cx="' + C[0].toFixed(1) + '" cy="' + C[1].toFixed(1) + '" r="' + (r * K).toFixed(1) + '"/>'}); }
    for (var i = 0; i < 2; i++) {
      seg(P.hp[i], P.kn[i], 13); seg(P.kn[i], P.an[i], 11); seg(P.an[i], P.toe[i], 8);
      seg(P.sh[i], P.el[i], 10); seg(P.el[i], P.wr[i], 8.5); dot(P.wr[i], 4.2);
    }
    /* פלג גוף עליון: מעטפת של נקודות הגו (עובד מכל זווית) */
    var rows = [[19, 149], [15, 118], [15, 90]];
    function torso(rs, sd){
      var tp = [];
      rs.forEach(function(r){ [-1, 1].forEach(function(sx){ [-7, 7].forEach(function(z){ tp.push(S(v(sx * r[0], r[1], z))); }); }); });
      var hl = hull(tp);
      items.push({d: torsoDepth - (sd < 0 ? 1 : 0), s: sd, h: '<path class="tor" d="M' + hl.map(function(p){ return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join("L") + 'Z"/>'});
    }
    if (pl === "tr") {   /* המישור האופקי חותך את הגו: החלק התחתון מתחת למישור, העליון מעליו */
      var hh = pq.o[1], wh = hh >= 118 ? 15 + (hh - 118) / 31 * 4 : 15;
      torso(rows.filter(function(r){ return r[1] >= hh; }).concat([[wh, hh]]), g > 0 ? 1 : -1);
      torso([[wh, hh]].concat(rows.filter(function(r){ return r[1] < hh; })), g > 0 ? -1 : 1);
    } else torso(rows, 1);
    seg(v(0, 150, 0), v(0, 158, 0), 9);
    var hd = S(v(0, 171, 0)), ns = S(v(0, 171, 11.5));
    items.push({d: hd[2] + 1, s: 1, h: '<circle class="fn" cx="' + hd[0].toFixed(1) + '" cy="' + hd[1].toFixed(1) + '" r="' + (12 * K).toFixed(1) + '"/>'
      + (ns[2] > hd[2] - 2 ? '<circle class="nose" cx="' + ns[0].toFixed(1) + '" cy="' + ns[1].toFixed(1) + '" r="2.6"/>' : '')});
    /* מסלולי התנועה (מקווקו): היד והרגל לאורך כל המחזור */
    var trc = "";
    var keys = pl === "tr" && sub === "rot" ? ["wr", "toe"] : pl === "tr" ? ["wr"] : (sub === "arms" ? ["wr"] : sub === "legs" ? ["an"] : ["wr", "an"]);
    keys.forEach(function(k){ for (var j = 0; j < 2; j++) {
      var pts = []; for (var n = 0; n <= 48; n++) { var q = S(pose(pl, sub, n / 48).P[k][j]); pts.push(q[0].toFixed(1) + " " + q[1].toFixed(1)); }
      trc += '<path class="trc" d="M' + pts.join("L") + '"/>';
    } });
    var Q = pq.q.map(S);
    var plane = '<path class="plq" d="M' + Q.map(function(p){ return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join("L") + 'Z"/>';
    /* שם המישור: מחוץ לפינה הרחוקה ביותר מהדמות (לצדדים), כדי שלא יסתיר אותה */
    var lab = Q.slice().sort(function(a, b){ return (Math.round(Math.abs(b[0] - CX)) - Math.round(Math.abs(a[0] - CX))) || (b[1] - a[1]); })[0];   /* בתיקו: הפינה התחתונה (למעלה יש את התגיות) */
    var right = lab[0] >= CX, lx = right ? lab[0] + 8 : lab[0] - 8, anc = right ? "start" : "end";
    if (right && lx > W - 84) { lx = W - 6; anc = "end"; } else if (!right && lx < 84) { lx = 6; anc = "start"; }
    var ly = Math.max(52, Math.min(H - 10, lab[1] + 5));
    plane += '<text class="plt" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + anc + '" direction="ltr">מישור ' + PL[pl].he + '</text>';
    var gnd = S(v(0, 0, 4));
    var back = items.filter(function(it){ return it.s < 0; }).sort(function(a, b){ return a.d - b.d; });
    var front = items.filter(function(it){ return it.s >= 0; }).sort(function(a, b){ return a.d - b.d; });
    st.svg.innerHTML = '<ellipse class="gnd" cx="' + gnd[0].toFixed(1) + '" cy="' + (gnd[1] + 2).toFixed(1) + '" rx="46" ry="' + (6 + 10 * Math.sin(st.cam[1] * D2R)).toFixed(1) + '"/>'
      + back.map(function(i){ return i.h; }).join("") + plane + trc + front.map(function(i){ return i.h; }).join("");
    st.now.textContent = nowLabel(pl, sub, t);
  }

  function mount(el){
    el.setAttribute("data-on", "1");
    var st = {pl: el.getAttribute("data-pl") || "fr", sub: null, t: 0, play: false, cam: null, three: false, last: 0, vis: true};
    var imgs = window.PLANE_IMG || {};
    el.innerHTML = '<div class="pla-tabs" role="tablist" aria-label="בחירת מישור">' + ORDER.map(function(k){
        return '<button type="button" role="tab" data-k="' + k + '" style="--c:var(--pl-' + k + ')">מישור ' + PL[k].he + '<small>' + PL[k].en + '</small></button>'; }).join("") + '</div>'
      + '<div class="pla-stage" role="img"><svg viewBox="0 0 360 300" xmlns="' + NS + '"></svg><span class="pla-now" aria-live="polite"></span><span class="pla-view"></span><button type="button" class="pla-go">▶ לחצו להפעלה</button></div>'
      + '<div class="pla-ctl"><button type="button" class="pla-btn pla-pp">▶ הפעלה</button><span class="pla-seg" role="group" aria-label="מה זז"></span>'
      + '<input type="range" class="pla-rng" min="0" max="1000" value="0" aria-label="גרירה ידנית של התנועה">'
      + '<button type="button" class="pla-btn pla-3d" aria-pressed="false">🧊 מבט תלת-ממדי</button></div>'
      + '<div class="pla-info"></div>'
      + '<details class="pla-img" hidden><summary>📊 כך זה מופיע במצגת</summary><img alt=""></details>'
      + '<p class="pla-note">⚠️ <b>הדגמה בלבד:</b> דמות סכמטית שמראה את כיוון התנועה ביחס למישור. הטווחים והפרופורציות לא מדויקים אנטומית. הקו המקווקו הוא המסלול של כף היד או של כף הרגל.</p>';
    st.svg = el.querySelector("svg"); st.now = el.querySelector(".pla-now");
    var stage = el.querySelector(".pla-stage"), go = el.querySelector(".pla-go"), pp = el.querySelector(".pla-pp"), rng = el.querySelector(".pla-rng"), b3 = el.querySelector(".pla-3d");
    var camFrom = null, camTo = null, camT = 1;
    function target(){ return st.three ? (st.pl === "tr" ? [35, 32] : CAM3D) : (st.pl === "tr" && st.sub === "rot" ? [28, 40] : PL[st.pl].cam); }
    function setCam(anim){ var to = target(); if (!st.cam || !anim) { st.cam = to.slice(); camT = 1; return; } camFrom = st.cam.slice(); camTo = to; camT = 0; }
    function setPl(k, keepT){
      st.pl = k; st.sub = PL[k].subs[0][0]; if (!keepT) st.t = PL[k].t0;
      el.style.setProperty("--c", "var(--pl-" + k + ")");
      el.querySelectorAll(".pla-tabs button").forEach(function(b){ b.setAttribute("aria-selected", b.dataset.k === k ? "true" : "false"); });
      el.querySelector(".pla-seg").innerHTML = PL[k].subs.map(function(s){ return '<button type="button" data-s="' + s[0] + '" aria-pressed="' + (s[0] === st.sub) + '">' + s[1] + '</button>'; }).join("");
      el.querySelector(".pla-info").innerHTML = PL[k].info;
      var im = imgs[k], det = el.querySelector(".pla-img");
      det.hidden = !im; if (im) { det.querySelector("img").src = im; det.querySelector("img").alt = "מישור " + PL[k].he + ", מתוך המצגת"; }
      stage.setAttribute("aria-label", "הדגמה מונפשת של תנועה במישור ה" + PL[k].he);
      setCam(true); paint();
    }
    function paint(){
      el.querySelector(".pla-view").textContent = st.three ? "מבט תלת-ממדי" : PL[st.pl].camName;
      rng.value = Math.round(st.t * 1000) % 1000;
      pp.textContent = st.play ? "⏸ עצירה" : "▶ הפעלה"; pp.classList.toggle("on", st.play);
      go.hidden = st.play || st.started;
      draw(st);
    }
    function play(on){ st.play = on; if (on) { st.started = true; st.last = 0; tick(); } paint(); }
    function tick(ts){
      if (!document.body.contains(el)) return;
      if (ts && st.vis) {
        var dt = st.last ? Math.min(.05, (ts - st.last) / 1000) : 0; st.last = ts;
        if (st.play) st.t = (st.t + dt / 3.4) % 1;
        if (camT < 1) { camT = Math.min(1, camT + dt / .7); var e = camT < .5 ? 2 * camT * camT : 1 - Math.pow(-2 * camT + 2, 2) / 2; st.cam = [camFrom[0] + (camTo[0] - camFrom[0]) * e, camFrom[1] + (camTo[1] - camFrom[1]) * e]; }
        paint();
      } else if (!ts) st.last = 0;
      if (st.play || camT < 1) requestAnimationFrame(tick); else st.last = 0;
    }
    el.querySelector(".pla-tabs").onclick = function(e){ var b = e.target.closest("button[data-k]"); if (!b || b.dataset.k === st.pl) return; setPl(b.dataset.k); if (!st.play) tick(); };
    el.querySelector(".pla-seg").onclick = function(e){ var b = e.target.closest("button[data-s]"); if (!b) return; st.sub = b.dataset.s;
      el.querySelectorAll(".pla-seg button").forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); setCam(true); paint(); st.last = 0; requestAnimationFrame(tick); };
    stage.onclick = function(){ play(!st.play); };
    pp.onclick = function(){ play(!st.play); };
    rng.oninput = function(){ st.started = true; if (st.play) st.play = false; st.t = rng.value / 1000; paint(); };
    b3.onclick = function(){ st.three = !st.three; b3.setAttribute("aria-pressed", st.three ? "true" : "false"); setCam(true); st.last = 0; requestAnimationFrame(tick); };
    if ("IntersectionObserver" in window) new IntersectionObserver(function(es){ st.vis = es[0].isIntersecting; if (st.vis && st.play) { st.last = 0; requestAnimationFrame(tick); } }).observe(el);
    setPl(st.pl); setCam(false); paint();
  }

  function scan(root){ (root || document).querySelectorAll(".pla:not([data-on])").forEach(mount); }
  window.RTPlanes = {scan: scan};
  function start(){ scan(); new MutationObserver(function(){ scan(); }).observe(document.body, {childList: true, subtree: true}); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
