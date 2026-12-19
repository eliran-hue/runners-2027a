<?php http_response_code(404); exit; /* מוגש רק דרך api/science_gate.php */ ?>
<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml"><meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>קורס מדעי · קורס מדריכי ריצות ארוכות</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="/site.css?v=20261123f">
<script src="/theme.js?v=20261127c"></script><script src="/nav.js?v=20261219c" defer></script><script src="/feedback.js?v=20261215e" defer></script><script src="/sync.js?v=20261219a" defer></script><style>
.sched{margin-top:28px;background:var(--paper);border:1px solid var(--line);border-radius:14px;padding:18px 20px}
.sched h2{margin:0 0 4px;font:400 24px var(--display)}
.sched-lead{margin:0 0 12px;color:var(--muted)}
.tl{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.tl li{display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:12px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}
.tl-date{display:flex;flex-direction:column;font-weight:700;font-variant-numeric:tabular-nums;min-width:92px}
.tl-date small{font-weight:400;color:var(--muted);font-size:13px}
.tl-kind{font-size:12.5px;font-weight:700;border-radius:999px;padding:2px 10px;background:var(--accent-soft);color:var(--accent);border:1px solid currentColor}
.tl li[data-k=exam] .tl-kind{color:#B4232F;background:color-mix(in srgb,#B4232F 10%,transparent)}
:root[data-theme=dark] .tl li[data-k=exam] .tl-kind{color:#FF8A94}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tl li[data-k=exam] .tl-kind{color:#FF8A94}}
.tl-t small{display:block;color:var(--muted);font-size:13.5px;margin-top:1px}
.tl li.tl-empty{display:block;text-align:center;color:var(--muted)}
.tl li[data-k=lesson] .tl-kind{color:#6D28D9;background:color-mix(in srgb,#6D28D9 10%,transparent)}
:root[data-theme=dark] .tl li[data-k=lesson] .tl-kind{color:#C4B5FD}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tl li[data-k=lesson] .tl-kind{color:#C4B5FD}}
.tl li[data-k=lab] .tl-kind{color:#1F7A4D;background:color-mix(in srgb,#1F7A4D 10%,transparent)}
.tl li[data-k=other] .tl-kind{color:var(--muted);background:transparent}
.tl li[data-k=prac] .tl-kind{color:#B45309;background:color-mix(in srgb,#B45309 10%,transparent)}
:root[data-theme=dark] .tl li[data-k=prac] .tl-kind{color:#FCD34D}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tl li[data-k=prac] .tl-kind{color:#FCD34D}}
.tl li[data-k=zoom] .tl-kind{color:#0E7490;background:color-mix(in srgb,#0E7490 10%,transparent)}
:root[data-theme=dark] .tl li[data-k=zoom] .tl-kind{color:#67E8F9}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .tl li[data-k=zoom] .tl-kind{color:#67E8F9}}
.tl-rel{font-size:13.5px;color:var(--muted);white-space:nowrap}
.tl li.next{border:2px solid var(--accent);background:var(--accent-soft)}
.tl li.next .tl-rel{color:var(--accent);font-weight:700}
.tl li.past{opacity:.55}
@media (max-width:520px){.tl li{grid-template-columns:auto 1fr;row-gap:4px}.tl li .tl-t{grid-column:2}.tl-kind{justify-self:start}.tl-rel{grid-column:2}.tl-date{grid-row:span 3}}
</style><link rel="preload" href="/fonts/Assistant-Variable.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="/design.css?v=6"></head><body>
<header class="wrap">
  <nav class="sb" id="acct" aria-label="ניווט באתר"><a class="home" href="/">קורס מדריכי ריצות ארוכות</a><span class="sep" aria-hidden="true">‹</span><span aria-current="page">קורס מדעי</span></nav>
  <h1>קורס מדעי</h1>
</header>
<main class="wrap">
  <div class="grid">
    <a class="topic wide" href="/science/anatomy/skeleton/" style="--c:var(--d4)">
      <div><div class="num">כלי עזר</div><h2>סימולטור שלד ושרירים</h2><p>לוחצים על עצם או על שריר ורואים את השם שלו, או בוחנים את עצמכם.</p></div><span class="go">לסימולטור ←</span>
    </a>

    <a class="topic wide" href="/science/anatomy/exam/" style="--c:var(--d3)">
      <div><div class="num">הכנה למבחן</div><h2>שאלות הכנה למבחן באנטומיה</h2><p>שאלות הדוגמה ושאלות תרגול נוספות של המרצה, ועוד שאלות באותו סגנון על כל היחידות. תרגול לפי נושא ומבחן מדומה עם ציון.</p></div><span class="go">לשאלות ←</span>
    </a>

    <div class="hub-sep" role="separator"><span>נושאי הקורס</span></div>

    <a class="topic wide" href="/science/anatomy/" style="--c:var(--d1)">
      <div><h2>אנטומיה</h2><p>מבנה הגוף: מהתא ועד השלד, המפרקים והשרירים. 4 יחידות לימוד.</p></div><span class="go">לנושא ←</span>
      <div class="prog" data-keys="sci.anat1:3,sci.anat3:5,sci.anat4:6,sci.anat5:8"><div class="bar"><i></i></div><div class="t"><span class="st">22 פרקים</span></div></div>
    </a>

    <a class="topic wide" href="/science/physiology/" style="--c:var(--d2)">
      <div><h2>פיזיולוגיה</h2><p>איך מערכות הגוף עובדות במנוחה ובמאמץ: מהתא וההומאוסטזיס ועד מסלולי האנרגיה. 2 יחידות לימוד.</p></div><span class="go">לנושא ←</span>
      <div class="prog" data-keys="sci.phys1:7,sci.phys2:10"><div class="bar"><i></i></div><div class="t"><span class="st">17 פרקים</span></div></div>
    </a>

    <a class="topic wide soon" aria-disabled="true" style="--c:var(--d3)">
      <div><h2>קניזיולוגיה</h2><p>מדע התנועה: איך הגוף זז ולמה.</p></div><span class="badge">בקרוב</span>
    </a>
  </div>

  <section class="sched" aria-labelledby="schedH">
    <h2 id="schedH">לוח זמנים</h2>
    <p class="sched-lead">השיעורים, מפגשי החובה והמבחנים של הקורס המדעי.</p>
    <ol class="tl" id="schedList" data-course="science">
      <li data-d="2026-12-14" data-k="meet"><b>מפגש חובה פרונטלי</b></li>
      <li data-d="2026-12-28" data-k="exam"><b>מבחן באנטומיה</b></li>
      <li data-d="2027-02-01" data-k="exam"><b>מבחן בפיזיולוגיה</b></li>
      <li data-d="2027-02-08" data-k="meet"><b>מפגש חובה פרונטלי</b></li>
      <li data-d="2027-02-15" data-k="meet"><b>מפגש חובה פרונטלי</b></li>
      <li data-d="2027-02-22" data-k="exam"><b>מבחן בקניזיולוגיה</b></li>
    </ol>
  </section>
</main>
<footer class="wrap"><span class="credit">המצגות מבוססות על תוכן של המכללה האקדמית לוינסקי-וינגייט.</span></footer>
<script>
/* פסי התקדמות: סופרים פרקים שהושלמו בכל המפתחות שבכרטיס (data-keys="anat:5,phys:7"). */
document.querySelectorAll(".prog").forEach(p=>{
  let n=0,t=0;
  p.dataset.keys.split(",").forEach(kv=>{const [k,c]=kv.split(":");t+=+c;
    try{const d=JSON.parse(localStorage.getItem(k+".done")||"{}")||{};n+=Math.min(+c,Object.values(d).filter(Boolean).length)}catch(e){}});
  p.querySelector(".bar i").style.width=(t?Math.min(100,n/t*100):0)+"%";
  if(n>0){p.querySelector(".st").textContent=n>=t?`הושלמו כל ${t} הפרקים`:`הושלמו ${n} מתוך ${t} פרקים`;const g=p.closest(".topic").querySelector(".go");if(g)g.textContent=n>=t?"לחזרה ←":"להמשיך ←"}
});

</script>
<script src="/sched.js?v=20261218a"></script>
</body></html>
