<?php http_response_code(404); exit; /* מוגש רק דרך api/branch_gate.php */ ?>
<!doctype html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml"><meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>תרגילי כוח לרצים · העשרה · קורס ענפי · קורס מדריכי ריצות ארוכות</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
/* Same field-guide notebook as the other topic pages: sticky chapter rail, one chapter at a time, quiz closes each chapter */
:root{
  --bg:#EEF2F4; --paper:#FFFFFF; --ink:#13232E; --muted:#56687A; --line:#D3DCE3;
  --accent:#1F5FD6; --accent-soft:#E2EBFB; --bone:#F7F2E4; --boneInk:#6B5521;
  --ok:#1F8A55; --okSoft:#E1F3E9; --bad:#C23B45; --badSoft:#FBE6E8; --plate:#FFFFFF; --boneFill:#F3EAD3;
  --d1:#D23F4D; --d2:#2C6AD6; --d3:#1C9461; --d4:#8549CC; --grid:#E3E9EE;
  --display:"Assistant",system-ui,sans-serif;
  --body:"Assistant",system-ui,-apple-system,"Segoe UI",sans-serif;
  --latin:"Assistant",system-ui,sans-serif;
  color-scheme:light;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --bg:#0F171D; --paper:#17222B; --ink:#E6EDF2; --muted:#93A4B3; --line:#2A3946;
  --accent:#7FA8FF; --accent-soft:#1B2C47; --bone:#2A2618; --boneInk:#E3CD92;
  --ok:#5CCB92; --okSoft:#14301F; --bad:#FF8089; --badSoft:#3A1A1E; --plate:#F1F3F5; --boneFill:#3B3527;
  --d1:#FF7783; --d2:#82AAFF; --d3:#5ECC93; --d4:#C29CFF; --grid:#22303B; color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#0F171D; --paper:#17222B; --ink:#E6EDF2; --muted:#93A4B3; --line:#2A3946;
  --accent:#7FA8FF; --accent-soft:#1B2C47; --bone:#2A2618; --boneInk:#E3CD92;
  --ok:#5CCB92; --okSoft:#14301F; --bad:#FF8089; --badSoft:#3A1A1E; --plate:#F1F3F5; --boneFill:#3B3527;
  --d1:#FF7783; --d2:#82AAFF; --d3:#5ECC93; --d4:#C29CFF; --grid:#22303B; color-scheme:dark}
*{box-sizing:border-box}
html{scroll-padding-top:env(safe-area-inset-top,0px)}
body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--body);font-size:17px;line-height:1.65;direction:rtl;padding-bottom:env(safe-area-inset-bottom,0px)}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:10;background:var(--paper)}
img{max-width:100%}
.wrap{max-width:860px;margin:0 auto;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
header.top{padding-block:calc(28px + env(safe-area-inset-top,0px)) 8px}
h1{font-family:var(--display);font-weight:400;font-size:clamp(30px,6vw,44px);line-height:1.1;margin:0;text-wrap:balance}
.lead{color:var(--muted);margin:8px 0 0;max-width:62ch}
.lead a{color:var(--accent)}
nav.rail{position:sticky;top:env(safe-area-inset-top,0px);z-index:5;background:var(--paper);border-bottom:1px solid var(--line);margin-top:18px}
nav.rail .wrap{display:flex;gap:6px;overflow-x:auto;padding-block:10px;scrollbar-width:thin}
nav.rail button{flex:0 0 auto;font:600 15px var(--body);color:var(--muted);background:transparent;border:1px solid var(--line);border-radius:999px;padding:6px 14px;cursor:pointer;display:flex;gap:6px;align-items:center}
nav.rail button[aria-selected="true"]{background:var(--ink);color:var(--paper);border-color:var(--ink)}
nav.rail button .done{width:8px;height:8px;border-radius:50%;background:var(--line)}
nav.rail button .done.on{background:var(--ok)}
button:focus-visible,.opt:focus-visible,.card:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
main{padding-block:26px 60px}
.chap-head{display:flex;flex-direction:column;gap:4px;margin-bottom:18px}
.eyebrow{font:600 13px var(--body);letter-spacing:.06em;color:var(--accent)}
h2{font-family:var(--display);font-weight:400;font-size:clamp(24px,4.5vw,32px);margin:0;line-height:1.2;text-wrap:balance}
h3{font-size:19px;margin:0 0 6px;line-height:1.3}
.stack{display:flex;flex-direction:column;gap:14px}
.block{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:18px 20px;min-width:0}
.block p{margin:0 0 8px}.block p:last-child{margin:0}
.block ul,.block ol{margin:4px 0 0;padding-inline-start:20px}.block li{margin:3px 0}
.m{unicode-bidi:isolate;white-space:nowrap}
.lat{font-family:var(--latin);font-size:.82em;font-style:italic;color:var(--muted);direction:ltr;unicode-bidi:isolate;white-space:nowrap}
.trick{background:var(--bone);color:var(--ink);border:1px dashed var(--boneInk);border-radius:10px;padding:14px 18px}
.trick b.tag{display:block;font-size:13px;letter-spacing:.06em;color:var(--boneInk);margin-bottom:2px}
.warn{border-inline-start:4px solid var(--bad);padding-inline-start:12px}
.tbl{overflow-x:auto;border:1px solid var(--line);border-radius:10px;background:var(--paper)}
table{border-collapse:collapse;width:100%;min-width:520px;font-size:15.5px}
th,td{text-align:right;padding:9px 12px;border-bottom:1px solid var(--line);vertical-align:top}
th{background:var(--accent-soft);font-weight:700;font-size:14px}
tr:last-child td{border-bottom:0}
td.num,th.num{font-variant-numeric:tabular-nums;white-space:nowrap}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.mini{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:14px 16px;min-width:0}
.mini .k{font-weight:700}
.block .mini{background:var(--bg)}
figure{margin:0}
.fig{margin-top:12px;min-width:0}
.fig .plate{background:var(--plate);border:1px solid var(--line);border-radius:8px;padding:8px;display:flex;justify-content:center}
.fig .plate img{width:auto;max-width:100%;object-fit:contain;border-radius:4px;display:block}
.figrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;align-items:start}
.figrow .fig{margin-top:0}
figcaption{font-size:13.5px;color:var(--muted);margin-top:6px}
details.more{margin-top:12px}
details.more summary{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font:600 15px var(--body);color:var(--accent);background:var(--accent-soft);border:1px solid var(--accent);border-radius:999px;padding:6px 14px;list-style:none}
details.more summary::-webkit-details-marker{display:none}
details.more summary::before{content:"+";font-weight:700;width:1em;text-align:center}
details.more[open] summary::before{content:"−"}

/* flashcards */
.fc-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
.card{background:var(--paper);border:1px solid var(--line);border-radius:14px;min-height:200px;padding:22px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;cursor:pointer;user-select:none}
.card .q{font-family:var(--display);font-size:26px;line-height:1.25}
.card .hint{color:var(--muted);font-size:14px;margin-top:10px}
.card .a{font-size:17px;text-align:right;width:100%;max-width:52ch}
.btn{font:600 15px var(--body);border-radius:8px;padding:8px 16px;cursor:pointer;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--paper)}
.count{color:var(--muted);font-variant-numeric:tabular-nums;font-size:15px}
/* quiz */
.quiz{margin-top:26px;background:var(--paper);border:2px solid var(--ink);border-radius:12px;padding:20px}
.quiz h2{font-size:24px}
.qitem{border-top:1px solid var(--line);padding-top:14px;margin-top:14px}
.qitem .qt{font-weight:700;margin-bottom:8px}
.opts{display:flex;flex-direction:column;gap:7px}
.opt{text-align:right;font:inherit;font-size:16px;border:1px solid var(--line);border-radius:8px;padding:9px 12px;background:var(--bg);color:var(--ink);cursor:pointer}
.opt:hover:not([disabled]){border-color:var(--accent)}
.opt.right{background:var(--okSoft);border-color:var(--ok)}
.opt.wrong{background:var(--badSoft);border-color:var(--bad)}
.opt[disabled]{cursor:default}
.expl{margin-top:8px;font-size:15.5px;padding:8px 12px;border-radius:8px;background:var(--accent-soft)}
.score{margin-top:16px;font-weight:700;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.foot{color:var(--muted);font-size:14px;padding-block:0 30px}
@media (prefers-reduced-motion:no-preference){.card{transition:transform .15s}.card:active{transform:scale(.99)}}

.sb{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;font:600 14px "Assistant",system-ui,sans-serif;margin-bottom:14px;min-height:30px}
.sb a{color:var(--muted);text-decoration:none;border-radius:6px;padding:2px 0}
.sb a:hover{color:var(--accent)}
.sb a.home{color:var(--accent)}
.sb [aria-current]{color:var(--ink)}
.sb .sep{color:var(--muted);opacity:.6}
.sb a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}


/* enrichment additions (as in nutrition) */
.ext{border:1px dashed var(--d4);background:color-mix(in srgb,var(--d4) 6%,var(--paper))}
.ext-tag{display:inline-block;font:700 12.5px var(--body);color:var(--d4);border:1px solid currentColor;border-radius:999px;padding:1px 10px;margin-bottom:6px}
.ext dl{margin:6px 0 0;display:grid;gap:8px}
.ext dt{font-weight:700}
.ext dd{margin:0 0 0 0;color:var(--ink)}

/* strength exercises: progression stairs + execution cues */
.ex-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}
.ex-h .lat{font-size:.78em}
.lad{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-items:start;margin-top:10px}
.stp{--c:var(--d3);border:1px solid var(--line);border-top:5px solid var(--c);border-radius:10px;background:color-mix(in srgb,var(--c) 8%,var(--paper));padding:9px 12px 10px;min-width:0;position:relative}
.stp.l0{--c:var(--d3);margin-top:44px}
.stp.l1{--c:var(--d2);margin-top:22px}
.stp.l2{--c:var(--d1)}
.stp-h{font:700 12.5px var(--body);letter-spacing:.04em;color:var(--c);margin-bottom:4px}
.stp ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.stp li{margin:0;line-height:1.35}
.stp li b{display:block}
.stp li .lat{display:block;white-space:normal;font-size:13px;text-align:right}
.stp li .nt{display:block;font-size:14px;color:var(--muted)}
.stp ol{margin:2px 0 0;padding-inline-start:20px;display:flex;flex-direction:column;gap:3px}
.stp ol li b{display:inline}
.stp.none{background:transparent;border-style:dashed;border-top-width:1px;border-top-color:var(--c);color:var(--muted)}
.nolad{margin:8px 0 0;font-size:15px;color:var(--muted)}
.stp.none .stp-h{color:var(--muted)}
.stp.none p{margin:0;font-size:14px}
.lad-ax{display:flex;justify-content:space-between;font:600 13px var(--body);color:var(--muted);margin-top:4px}
@media (max-width:600px){
  .lad{grid-template-columns:1fr;gap:6px}
  .stp.l0,.stp.l1{margin-top:0}
  .stp:not(:last-child)::after{content:"↓";position:absolute;bottom:-17px;inset-inline-start:50%;font-weight:700;color:var(--muted);z-index:1;background:var(--paper);line-height:1;padding:0 4px}
  .lad-ax{display:none}
}
.cues{margin-top:12px;background:var(--bg);border:1px solid var(--line);border-inline-start:4px solid var(--ok);border-radius:8px;padding:10px 14px}
.cues-h{font:700 13px var(--body);color:var(--ok);letter-spacing:.04em;margin-bottom:4px}
.cues ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
.cues li{margin:0;padding-inline-start:24px;position:relative}
.cues li::before{content:"✓";position:absolute;inset-inline-start:2px;top:0;color:var(--ok);font-weight:700}
.cues.empty{border-inline-start-color:var(--line);color:var(--muted)}
.cues.empty .cues-h{color:var(--muted)}
.cues.empty p{margin:0;font-size:15px}

/* overview: exercise map + full table */
.exmap{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px}
.exg{border:1px solid var(--line);border-top:5px solid var(--c);border-radius:10px;background:var(--paper);padding:10px 12px;text-align:right;font:inherit;color:var(--ink);cursor:pointer;display:flex;flex-direction:column;gap:4px}
.exg:hover{border-color:var(--c)}
.exg .gh{font-weight:700;color:var(--c);font-size:15px}
.exg .gl{font-size:15px;line-height:1.4}
.exg .gg{font-size:13.5px;color:var(--accent);margin-top:auto}
table.full td{font-size:15px}
table.full td:first-child{font-weight:700;white-space:normal}
table.full td.e{color:var(--muted);text-align:center}
table.full td ul{margin:0;padding-inline-start:16px}
table.full td li{margin:0}
table.full{min-width:720px}
.dirs{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:8px}
.dirs .mini{border-top:4px solid var(--c)}
.dirs .mini .k{color:var(--c)}
.dirs .mini .eg{font-size:14px;color:var(--muted);margin-top:4px}
</style><script src="/theme.js?v=20261127c"></script><script src="/topics.js?v=20261215a"></script><script src="/nav.js?v=20261219b" defer></script><script src="/feedback.js?v=20261215e" defer></script><script src="/sync.js?v=20261217a" defer></script><script src="/lightbox.js?v=20261123f" defer></script><link rel="preload" href="/fonts/Assistant-Variable.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="/design.css?v=6"></head>
<body>

<header class="top wrap"><nav class="sb" aria-label="ניווט באתר"><a class="home" href="/">קורס מדריכי ריצות ארוכות</a><span class="sep" aria-hidden="true">‹</span><a href="/branch/">קורס ענפי</a><span class="sep" aria-hidden="true">‹</span><a href="/branch/enrichment/">העשרה</a><span class="sep" aria-hidden="true">‹</span><span aria-current="page">תרגילי כוח לרצים</span></nav>
  <h1>תרגילי כוח לרצים</h1>
  <p class="lead">מפגש העשרה: היכרות עם תרגילי כוח לרצים חובבים, איך מתקדמים בכל תרגיל, ודגשי הביצוע העיקריים.</p>
</header>
<nav class="rail" aria-label="פרקים"><div class="wrap" id="rail" role="tablist"></div></nav>
<main class="wrap" id="main"></main>
<footer class="wrap foot">מבוסס על הדף "הכרות ודגשים לתרגילי כוח לרצים למרחקים ארוכים" (מפגש העשרה בקורס הענפי). קטעים שמסומנים "הרחבה (לא מהמפגש)" נוספו כדי להסביר מונחים.<br>המצגות מבוססות על תוכן של המכללה האקדמית לוינסקי-וינגייט.</footer>

<script>
const L=t=>`<span class="lat">${t}</span>`;
const ext=(t,b)=>`<div class="block ext"><span class="ext-tag">הרחבה (לא מהמפגש)</span><h3>${t}</h3>${b}</div>`;

/* ---------- the exercises (from the handout's table: name · progression 1 · progression 2 · execution cues) ----------
   each item: [name, English name (optional), note (optional)]. ol: a staged list inside one progression column. */
const EX={
  squat:{ch:"legs",name:"סקוואט עם משקל גוף",en:"Bodyweight squat",
    base:[["סקוואט עם משקל גוף","Bodyweight squat"]],
    p1:[["ספליט סקווט בולגרי","Bulgarian split squat","רגל אחורית מוגבהת, במצב של מכרע"]],
    p2:[["פיסטל סקווט","Pistol squat"],["ג'אמפ סקווט","Jump squat","פליאומטרי"]],
    cues:["פיסוק ברוחב הכתפיים, אצבעות הרגליים מסובבות מעט החוצה","גו ישר בירידה","הישבן יורד אחורה"]},
  lunge:{ch:"legs",name:"מכרעים",en:"Lunges",
    base:[["מכרעים","Lunges","סטטי או דינמי, בצעד לפנים או לאחור"]],
    p1:[["מכרעי הליכה","Walking lunges"],["מכרע למדרגה","","רגל קדמית מוגבהת"]],
    p2:[["לאנג' ג'אמפ","Lunge jump","פליאומטרי"],["לאנג' אלטרנייט ג'אמפ","Alternate lunge jump","פליאומטרי"]],
    cues:["לכוון את הירידה למטה, ולא קדימה","הברך הקדמית לא עוברת את קו האצבעות"]},
  step:{ch:"legs",name:"עליות מדרגה",en:"Step-up",
    base:[["עליות מדרגה","Step-up"]],
    p1:[["ירידות מדרגה","Step-down"]],
    p2:null,
    cues:["לא לדחוף עם הרגל שעל הרצפה (יציאה מהעקב)","להעמיס את הרגל העובדת לפני הניתוק מהקרקע","הרגל שלא עובדת תמיד באוויר","גוף מוטה לפנים יפעיל יותר את שרירי הישבן"]},
  bridge:{ch:"hip",name:"גשר אחורי",en:"Glute bridge",
    base:[["גשר אחורי","Glute bridge"]],
    p1:[["גשר אחורי על רגל אחת","Single-leg glute bridge"],["גשר אחורי על משטח מוגבה","Elevated glute bridge"]],
    p2:[["גשר אחורי פליאומטרי","","דחיפה עם 2 רגליים ונחיתה עם אחת"]],
    cues:["מיקום הרגליים ביחס לישבן: קובע את הדגש, כופפי הברך מול פושטי הירך","ידיים לצידי הגוף, כפות הידיים לשמיים","סיבוב אגן לאחור (PPT)"]},
  dead:{ch:"hip",name:"דדליפט",en:"Deadlift · Hip hinge",
    base:[["דדליפט","Deadlift · Hip hinge"]],
    p1:[["דדליפט על רגל אחת / מאוזן","Single-leg deadlift"]],
    p2:null,
    cues:["התנועה מהירך, עם גו ישר"]},
  calf:{ch:"calf",name:"עליית בהונות",en:"Calf raise",
    base:[["עליית בהונות","Calf raise"]],
    p1:[["עליית בהונות על רגל אחת","Single-leg calf raise"]],
    p2:[["עליית בהונות על מדרגה","","הגדלת טווח התנועה"]],
    cues:["ברך ישרה: דגש על התאומים","ברך כפופה: דגש על הסוליה"]},
  plank:{ch:"core",name:"פלאנק / \"בננה\"",en:"Plank",
    base:[["פלאנק / \"בננה\"","Plank"]],
    p1:null,p2:null,
    cues:["בטן אסופה, PPT","האגן בקו הכתפיים","המפרקים מתחת לכתפיים","לא לעצור נשימה"]},
  side:{ch:"core",name:"פלאנק צידי",en:"Side plank",
    base:[["פלאנק צידי","Side plank"]],
    p1:null,p2:null,cues:null},
  hollow:{ch:"core",name:"Hollow hold",en:"Hollow hold",
    base:[["Hollow hold",""]],
    p1:{ol:["רגליים בקירוס","רגל בקירוס ורגל ישרה","2 רגליים ישרות","תוספת ידיים ב\"חץ\""]},
    p2:null,
    cues:["סנטר לחזה","PPT","בטן אסופה","לא לעצור נשימה"]}
};
const ORDER=["squat","lunge","step","bridge","dead","calf","plank","side","hollow"];

const item=i=>`<li><b>${i[0]}</b>${i[1]&&i[1]!==i[0]?L(i[1]):""}${i[2]?`<span class="nt">${i[2]}</span>`:""}</li>`;
function stp(lv,head,list){
  if(!list)return `<div class="stp l${lv} none"><div class="stp-h">${head}</div><p>אין בטבלה</p></div>`;
  if(list.ol)return `<div class="stp l${lv}"><div class="stp-h">${head}</div><ol>${list.ol.map(t=>`<li>${t}</li>`).join("")}</ol></div>`;
  return `<div class="stp l${lv}"><div class="stp-h">${head}</div><ul>${list.map(item).join("")}</ul></div>`;
}
function ladder(e){
  if(!e.p1&&!e.p2)return `<p class="nolad">בטבלה אין לתרגיל הזה דרגות התקדמות.</p>`;
  return `<div class="lad">${stp(0,"בסיס",e.base)}${stp(1,"הדרגתיות 1",e.p1)}${stp(2,"הדרגתיות 2",e.p2)}</div><div class="lad-ax" aria-hidden="true"><span>קל</span><span>קשה ←</span></div>`;
}
function cues(e){
  if(!e.cues)return `<div class="cues empty"><div class="cues-h">דגשי ביצוע</div><p>בטבלה של המפגש אין לתרגיל הזה דגשי ביצוע, רק את שמו.</p></div>`;
  return `<div class="cues"><div class="cues-h">דגשי ביצוע</div><ul>${e.cues.map(c=>`<li>${c}</li>`).join("")}</ul></div>`;
}
/* one exercise = one block that opens with h3, so each is its own sub-topic (topics.js) */
const ex=(k,extra)=>{const e=EX[k];return `<div class="block" id="ex-${k}"><h3 class="ex-h">${e.name}${e.en&&e.en!==e.name?L(e.en):""}</h3>${ladder(e)}${cues(e)}${extra||""}</div>`};

/* the full table, as in the handout */
function cell(list){
  if(!list)return `<td class="e">–</td>`;
  if(list.ol)return `<td><ul>${list.ol.map(t=>`<li>${t}</li>`).join("")}</ul></td>`;
  return `<td>${list.length>1?`<ul>${list.map(i=>`<li>${i[0]}${i[2]?` (${i[2]})`:""}</li>`).join("")}</ul>`:list.map(i=>`${i[0]}${i[2]?` (${i[2]})`:""}`).join("")}</td>`;
}
function fullTable(){
  return `<div class="tbl"><table class="full"><thead><tr><th>שם התרגיל</th><th>הדרגתיות 1</th><th>הדרגתיות 2</th><th>דגשי ביצוע</th></tr></thead><tbody>
  ${ORDER.map(k=>{const e=EX[k],b=e.base[0];return `<tr><td>${b[0]}${b[2]?`<div style="font-weight:400;font-size:14px;color:var(--muted)">${b[2]}</div>`:""}</td>${cell(e.p1)}${cell(e.p2)}${e.cues?`<td><ul>${e.cues.map(c=>`<li>${c}</li>`).join("")}</ul></td>`:`<td class="e">–</td>`}</tr>`}).join("")}
  </tbody></table></div>`;
}
const GROUPS=[["legs","סקוואט, מכרעים ומדרגה","var(--d2)"],["hip","גשר אחורי ודדליפט","var(--d4)"],["calf","עליית בהונות","var(--d3)"],["core","ליבה","var(--d1)"]];
function exMap(){
  return `<div class="exmap">${GROUPS.map(([id,t,c])=>`<button class="exg" data-go="${id}" style="--c:${c}"><span class="gh">${t}</span><span class="gl">${ORDER.filter(k=>EX[k].ch===id).map(k=>EX[k].name).join(" · ")}</span><span class="gg">לפרק ←</span></button>`).join("")}</div>`;
}

const chapters=[
{id:"overview",short:"1. מבט על",title:"מבט על: התרגילים ואיך מתקדמים",sub:"כל התרגילים מהמפגש, שתי דרגות התקדמות לכל תרגיל, ומה משותף להן",
html:()=>`
<div class="block"><h3>מה יש במפגש</h3>
<p>הדף מהמפגש הוא טבלה אחת: <b>תרגילי כוח לרצים חובבים</b>. לכל תרגיל יש גרסת בסיס, <b>שתי דרגות התקדמות</b> (הדרגתיות 1 ו-2, מהקל לקשה), ו<b>דגשי ביצוע</b>. בחלק מהתרגילים יש רק דרגה אחת, או רק דגשים.</p>
${exMap()}</div>

<div class="block"><h3>הטבלה המלאה</h3>
<p style="font-size:15px;color:var(--muted)">כמו בדף של המפגש. בנייד אפשר לגלול את הטבלה לצד.</p>
${fullTable()}</div>

<div class="trick"><b class="tag">טריק לזכירה: איך מקשים תרגיל?</b>בטבלה חוזרות שלוש דרכים להעלות דרגה:
<div class="dirs">
<div class="mini" style="--c:var(--d2)"><div class="k">1. פחות תמיכה</div>עוברים לרגל אחת.<div class="eg">ספליט בולגרי, פיסטל, גשר על רגל אחת, דדליפט על רגל אחת, בהונות על רגל אחת</div></div>
<div class="mini" style="--c:var(--d4)"><div class="k">2. הגבהה וטווח</div>מדרגה או משטח מוגבה.<div class="eg">מכרע למדרגה, גשר על משטח מוגבה, בהונות על מדרגה</div></div>
<div class="mini" style="--c:var(--d1)"><div class="k">3. קפיצה</div>גרסה פליאומטרית, בדרך כלל בהדרגתיות 2.<div class="eg">ג'אמפ סקווט, לאנג' ג'אמפ, גשר פליאומטרי</div></div>
</div></div>

${ext("מילון מונחים",`<dl>
<dt>PPT ${L("Posterior Pelvic Tilt")}</dt><dd>סיבוב (הטיה) של האגן לאחור: עצם הזנב "נכנסת" פנימה, והקשת בגב התחתון מתיישרת. מופיע בטבלה בשלושה תרגילים: גשר אחורי, פלאנק ו-Hollow hold.</dd>
<dt>פליאומטרי</dt><dd>תרגיל קפיצה: השריר נמתח במהירות (בנחיתה) ומיד מתכווץ בחוזקה (בניתור). כך מתאמנים על כוח מתפרץ ועל "קפיציות". גם הדילוגים בתרגילי הטכניקה הם תרגילים פליאומטריים (<a href="/branch/training/#c=drills">תורת האימון, פרק 13</a>).</dd>
<dt>Hip hinge</dt><dd>תנועת "ציר" במפרק הירך: מתכופפים מהירך, והגב נשאר ישר. זו התנועה של הדדליפט.</dd>
<dt>קירוס</dt><dd>ברכיים וירכיים כפופות, הברכיים קרובות לחזה (כמו בקפיצת "פצצה").</dd>
<dt>ידיים ב"חץ"</dt><dd>הידיים ישרות מעל הראש, צמודות לאוזניים, בהמשך לגוף.</dd>
</dl>`)}
`},

{id:"legs",short:"2. סקוואט, מכרעים ומדרגה",title:"סקוואט, מכרעים ועליות מדרגה",sub:"שלושה תרגילים לרגליים: מהבסיס, דרך רגל אחת והגבהה, ועד קפיצות",
html:()=>`
${ex("squat")}
${ex("lunge")}
${ex("step")}
<div class="trick"><b class="tag">טריק לזכירה</b><b>סקוואט:</b> "כתפיים, גו, ישבן": פיסוק ברוחב הכתפיים, גו ישר, ישבן אחורה.<br><b>מכרע:</b> יורדים <b>למטה</b>, לא קדימה.<br><b>מדרגה:</b> רק הרגל שעל המדרגה עובדת. הרגל השנייה לא דוחפת, ונשארת באוויר.</div>
`},

{id:"hip",short:"3. גשר ודדליפט",title:"גשר אחורי ודדליפט",sub:"תרגילים שעובדים מהירך: הישבן והחלק האחורי של הירך",
html:()=>`
${ex("bridge",`<div class="cues" style="border-inline-start-color:var(--d4);margin-top:10px"><div class="cues-h" style="color:var(--d4)">הרחבה (לא מהמפגש): מיקום הרגליים</div><p style="margin:0">ככל שכפות הרגליים <b>רחוקות יותר</b> מהישבן, עובדים יותר <b>כופפי הברך</b> (ההמסטרינג). ככל שהן <b>קרובות יותר</b>, הדגש עובר ל<b>פושטי הירך</b>, ובעיקר לעכוז הגדול.</p></div>`)}
${ex("dead")}
<div class="trick"><b class="tag">טריק לזכירה</b>בגשר האחורי יש שלושה דגשים: <b>רגליים</b> (המרחק מהישבן קובע את הדגש), <b>ידיים</b> (לצד הגוף, כפות לשמיים) ו<b>אגן</b> (PPT). בדדליפט יש דגש אחד: מהירך, עם גו ישר.</div>
`},

{id:"calf",short:"4. עליית בהונות",title:"עליית בהונות",sub:"שתי דרגות התקדמות, ואיך זווית הברך משנה את השריר שעובד",
html:()=>`
${ex("calf")}
${ext("למה הברך משנה את השריר?",`<p><b>התאומים</b> ${L("Gastrocnemius")} יוצאים מעצם הירך, מעל הברך, ולכן הם חוצים גם את מפרק הברך וגם את הקרסול. כשהברך ישרה הם מתוחים ועושים את רוב העבודה. כשהברך כפופה הם "רפויים", ו<b>הסוליה</b> ${L("Soleus")}, שיוצאת מתחת לברך, עובדת יותר. עוד על שרירי השוק: <a href="/branch/anatomy/#c=muscles">האנטומיה של הריצה, פרק 4</a>.</p>`)}
<div class="trick"><b class="tag">טריק לזכירה</b><b>ישרה = תאומים, כפופה = סוליה.</b> התאומים הם "השריר של הרגל הישרה", כי הם עוברים גם מעל הברך.</div>
`},

{id:"core",short:"5. ליבה",title:"ליבה: פלאנק, פלאנק צידי ו-Hollow hold",sub:"תרגילי החזקה לבטן ולגו, והדגשים שחוזרים בהם",
html:()=>`
${ex("plank")}
${ex("side")}
${ex("hollow",`<p style="margin:10px 0 0;font-size:15px;color:var(--muted)">ב-Hollow hold ההתקדמות היא ארבעה שלבים, כולם בעמודה "הדרגתיות 1" בטבלה. בכל שלב הגוף "נפתח" עוד קצת, והתרגיל נעשה קשה יותר.</p>`)}
${ext("מה זה Hollow hold?",`<p>שוכבים על הגב, ומרימים מהרצפה את הכתפיים ואת הרגליים, כך שהגוף נראה כמו "סירה" או בננה. <b>הגב התחתון נשאר צמוד לרצפה</b> לאורך כל ההחזקה, ובשביל זה צריך את ה-PPT ואת הבטן האסופה.</p>`)}
<div class="trick"><b class="tag">טריק לזכירה</b>בפלאנק וב-Hollow hold חוזרים אותם שלושה דגשים: <b>בטן אסופה, PPT, ולא לעצור נשימה.</b></div>

<h3 style="margin-top:14px">כרטיסיות לשינון: כל התרגילים</h3>
<div class="fc-bar"><button class="btn" id="fcPrev">הקודם</button><button class="btn primary" id="fcNext">הבא</button><button class="btn" id="fcShuf">ערבב</button><span class="count" id="fcCount"></span></div>
<div class="card" id="fcCard" tabindex="0" role="button" aria-label="הפוך כרטיסייה"></div>
`}
];

const cards=[
["סקוואט: הדרגתיות","1: ספליט סקווט בולגרי (רגל אחורית מוגבהת). 2: פיסטל סקווט, ג'אמפ סקווט (פליאומטרי)."],
["סקוואט: דגשי ביצוע","פיסוק ברוחב הכתפיים, אצבעות מעט החוצה. גו ישר בירידה. הישבן יורד אחורה."],
["מכרעים: הדרגתיות","בסיס: סטטי או דינמי, לפנים או לאחור. 1: מכרעי הליכה, מכרע למדרגה (רגל קדמית מוגבהת). 2: לאנג' ג'אמפ, לאנג' אלטרנייט ג'אמפ."],
["מכרעים: דגש ביצוע","לכוון את הירידה למטה ולא קדימה: הברך הקדמית לא עוברת את קו האצבעות."],
["עליות מדרגה: הדרגתיות","1: ירידות מדרגה."],
["עליות מדרגה: דגשי ביצוע","לא לדחוף עם הרגל שעל הרצפה. להעמיס את הרגל העובדת לפני הניתוק. הרגל שלא עובדת באוויר. גוף מוטה לפנים = יותר ישבן."],
["גשר אחורי: הדרגתיות","1: על רגל אחת, או על משטח מוגבה. 2: פליאומטרי, דחיפה עם 2 רגליים ונחיתה עם אחת."],
["גשר אחורי: דגשי ביצוע","מיקום הרגליים ביחס לישבן (כופפי ברך מול פושטי ירך). ידיים לצד הגוף, כפות לשמיים. PPT."],
["דדליפט","בסיס: דדליפט / Hip hinge. 1: על רגל אחת (מאוזן). דגש: תנועה מהירך עם גו ישר."],
["עליית בהונות: הדרגתיות","1: על רגל אחת. 2: על מדרגה (הגדלת טווח התנועה)."],
["עליית בהונות: ברך ישרה מול כפופה","ברך ישרה: דגש על התאומים. ברך כפופה: דגש על הסוליה."],
["פלאנק / \"בננה\": דגשי ביצוע","בטן אסופה, PPT, האגן בקו הכתפיים, המפרקים מתחת לכתפיים, לא לעצור נשימה."],
["Hollow hold: 4 השלבים","רגליים בקירוס ← רגל בקירוס ורגל ישרה ← 2 רגליים ישרות ← תוספת ידיים ב\"חץ\"."],
["Hollow hold: דגשי ביצוע","סנטר לחזה, PPT, בטן אסופה, לא לעצור נשימה."],
["PPT","סיבוב אגן לאחור. מופיע בגשר האחורי, בפלאנק וב-Hollow hold."],
["איך מקשים תרגיל?","פחות תמיכה (רגל אחת), הגבהה וטווח (מדרגה, משטח מוגבה), וקפיצה (פליאומטרי)."]
];

/* ---------- app (as in the other enrichment page: no quizzes) ---------- */
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let cur=store.get("str.cur","overview");
let done=store.get("str.done",{});
if(!chapters.find(c=>c.id===cur))cur="overview";

function renderRail(){
  const r=document.getElementById("rail");
  r.innerHTML=chapters.map(c=>`<button role="tab" id="tab-${c.id}" aria-selected="${c.id===cur}" data-id="${c.id}"><span class="done ${done[c.id]?'on':''}" aria-hidden="true"></span>${c.short}</button>`).join("");
  r.querySelectorAll("button").forEach(b=>b.onclick=()=>go(b.dataset.id));
  const a=r.querySelector('[aria-selected="true"]');if(a&&a.scrollIntoView)a.scrollIntoView({block:"nearest",inline:"nearest"});
}
function go(id){cur=id;store.set("str.cur",cur);render();window.scrollTo({top:0})}
/* flashcards */
let fcOrder=cards.map((_,i)=>i),fcI=0,fcFlip=false;
function fcRender(){
  const card=document.getElementById("fcCard");if(!card)return;
  const c=cards[fcOrder[fcI]];
  card.innerHTML=fcFlip?`<div class="a"><div><b>${c[0]}</b></div><div style="margin-top:6px">${c[1]}</div></div>`:`<div class="q">${c[0]}</div><div class="hint">מה זה? נסה להסביר לעצמך, ואז לחץ להפוך</div>`;
  document.getElementById("fcCount").textContent=`${fcI+1} / ${cards.length}`;
}
function wireCards(){
  fcI=0;fcFlip=false;fcRender();
  const card=document.getElementById("fcCard");
  card.onclick=()=>{fcFlip=!fcFlip;fcRender()};
  card.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();fcFlip=!fcFlip;fcRender()}};
  document.getElementById("fcNext").onclick=()=>{fcI=(fcI+1)%cards.length;fcFlip=false;fcRender()};
  document.getElementById("fcPrev").onclick=()=>{fcI=(fcI-1+cards.length)%cards.length;fcFlip=false;fcRender()};
  document.getElementById("fcShuf").onclick=()=>{fcOrder.sort(()=>Math.random()-.5);fcI=0;fcFlip=false;fcRender()};
}
function fixBidi(root){
  const re=/\d[\d.,]*%?(?:\s*[–−+×÷=]\s*\d[\d.,]*%?)+/g;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("svg,.lat,.en,.m,script")?NodeFilter.FILTER_REJECT:(re.test(n.nodeValue)?(re.lastIndex=0,NodeFilter.FILTER_ACCEPT):NodeFilter.FILTER_SKIP)});
  const ns=[];while(w.nextNode())ns.push(w.currentNode);
  ns.forEach(n=>{const f=document.createDocumentFragment();let last=0,t=n.nodeValue;t.replace(re,(m,i)=>{f.append(t.slice(last,i));const sp=document.createElement("span");sp.className="m";sp.dir="ltr";sp.textContent=m;f.append(sp);last=i+m.length});f.append(t.slice(last));n.replaceWith(f)});
}
function render(){
  renderRail();
  const c=chapters.find(x=>x.id===cur),idx=chapters.indexOf(c),next=chapters[idx+1];
  document.getElementById("main").innerHTML=`<div class="chap-head"><div class="eyebrow">פרק ${idx+1} מתוך ${chapters.length}</div><h2>${c.title}</h2><p class="lead" style="margin:0">${c.sub}</p></div>
  <div class="stack">${c.html()}</div>
  ${next?`<div style="margin-top:18px"><button class="btn primary" id="nextChap">לפרק הבא: ${next.title}</button></div>`:""}`;
  if(document.getElementById("fcCard"))wireCards();
  document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
  fixBidi(document.getElementById("main"));
  if(next)document.getElementById("nextChap").onclick=()=>go(next.id);
}
render();
</script>
</body>
</html>
