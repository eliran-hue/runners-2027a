/* לוח זמנים בעמוד הקורס (#schedList data-course="branch|science").
   מציג מיד את הרשימה שכתובה בעמוד, ואז טוען את הלוח העדכני מ-/api/schedule.php (המנהל עורך אותו בעמוד הניהול).
   לכל אירוע: תאריך ויום בשבוע, סוג, כותרת והערה, וסימון של האירוע הקרוב. אירועים שתאריכם עבר לא מוצגים.
   בראש העמוד, מתחת לכותרת: "המועד הבא" (#schedNext): היום הקרוב בלוח, וכל האירועים שבו לפי הסדר באותה שורה,
   בלי שעה ובלי הערה. לחיצה גוללת ללוח המלא. */
(function(){
  const list=document.getElementById("schedList");if(!list)return;
  const course=list.dataset.course;
  const KIND={lesson:"שיעור",prac:"שיעור מעשי",meet:"מפגש",front:"מפגש פרונטלי",zoom:"מפגש בזום",work:"סדנה",lab:"מעבדה",exam:"מבחן",other:"אחר"};
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  /* "המועד הבא" under the page title */
  const css=document.createElement("style");css.textContent=`
.nx{display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap;margin:14px 0 0;padding:12px 16px;border:2px solid var(--accent);border-radius:14px;background:var(--accent-soft);color:var(--ink);text-decoration:none;cursor:pointer;font:inherit;width:100%;text-align:start}
.nx:hover{filter:brightness(1.05)}.nx:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.nx-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:15px;color:var(--muted)}
.nx-h b{color:var(--accent);font-size:15.5px}
.nx-h .rel{color:var(--accent);font-weight:800}
.nx-ev{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;flex:1 1 280px;font-size:17px;font-weight:700}
.nx-e{display:inline-flex;align-items:center;gap:7px}
.nx-e+.nx-e::before{content:"·";color:var(--muted);margin-inline-end:3px;font-weight:400}
.nx .tl-kind{font-size:12.5px;font-weight:700;border-radius:999px;padding:2px 10px;background:var(--paper);color:var(--accent);border:1px solid currentColor;white-space:nowrap}
.nx-e[data-k=exam] .tl-kind{color:#B4232F}.nx-e[data-k=lesson] .tl-kind{color:#6D28D9}.nx-e[data-k=lab] .tl-kind{color:#1F7A4D}.nx-e[data-k=prac] .tl-kind{color:#B45309}.nx-e[data-k=zoom] .tl-kind{color:#0E7490}.nx-e[data-k=other] .tl-kind{color:var(--muted)}
:root[data-theme=dark] .nx-e[data-k=exam] .tl-kind{color:#FF8A94}:root[data-theme=dark] .nx-e[data-k=lesson] .tl-kind{color:#C4B5FD}:root[data-theme=dark] .nx-e[data-k=prac] .tl-kind{color:#FCD34D}:root[data-theme=dark] .nx-e[data-k=zoom] .tl-kind{color:#67E8F9}:root[data-theme=dark] .nx-e[data-k=lab] .tl-kind{color:#6EE7B7}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .nx-e[data-k=exam] .tl-kind{color:#FF8A94}:root:not([data-theme=light]) .nx-e[data-k=lesson] .tl-kind{color:#C4B5FD}:root:not([data-theme=light]) .nx-e[data-k=prac] .tl-kind{color:#FCD34D}:root:not([data-theme=light]) .nx-e[data-k=zoom] .tl-kind{color:#67E8F9}:root:not([data-theme=light]) .nx-e[data-k=lab] .tl-kind{color:#6EE7B7}}
@media (max-width:520px){.nx{padding:11px 13px}.nx-ev{font-size:16px}}`;
  document.head.appendChild(css);
  function drawNext(events,today){
    let box=document.getElementById("schedNext");
    if(!events.length){if(box)box.remove();return}
    const h1=document.querySelector("header h1");if(!h1)return;
    if(!box){box=document.createElement("button");box.type="button";box.id="schedNext";box.className="nx";h1.after(box);
      box.onclick=()=>{const t=list.closest("section,.panel,div")||list;t.scrollIntoView({behavior:"smooth",block:"start"})}}
    const d0=events[0].d,same=events.filter(e=>e.d===d0);
    const [y,m,d]=d0.split("-").map(Number),dt=new Date(y,m-1,d),days=Math.round((dt-today)/864e5);
    const wd=dt.toLocaleDateString("he-IL",{weekday:"long"});
    const rel=days===0?"היום":days===1?"מחר":`בעוד ${days} ימים`;
    box.setAttribute("aria-label",`המועד הבא בלוח: ${rel}, ${same.map(e=>(KIND[e.k]?KIND[e.k]+": ":"")+e.t).join(", ")}. לחיצה מעבירה ללוח הזמנים`);
    box.innerHTML=`<span class="nx-h"><span aria-hidden="true">📅</span><b>המועד הבא</b><span>${wd}, <bdi>${String(d).padStart(2,"0")}/${String(m).padStart(2,"0")}/${y}</bdi></span><span class="rel">${rel}</span></span>`
      +`<span class="nx-ev">${same.map(e=>`<span class="nx-e" data-k="${esc(e.k)}">${KIND[e.k]&&e.k!=="other"?`<span class="tl-kind">${KIND[e.k]}</span>`:""}<span>${esc(e.t)}</span></span>`).join("")}</span>`;
  }
  function draw(events){
    const today=new Date();today.setHours(0,0,0,0);let next=null;
    const iso=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
    events=events.filter(e=>e.d>=iso); /* an event whose date has passed is no longer shown */
    drawNext(events,today);
    if(!events.length){list.innerHTML='<li class="tl-empty">אין כרגע אירועים קרובים בלוח.</li>';return}
    list.innerHTML=events.map(e=>{
      const [y,m,d]=e.d.split("-").map(Number),dt=new Date(y,m-1,d);
      const days=Math.round((dt-today)/864e5);
      const date=`${String(d).padStart(2,"0")}/${String(m).padStart(2,"0")}/${y}`;
      const wd=dt.toLocaleDateString("he-IL",{weekday:"long"});
      let cls="",rel;
      if(days<0){cls="past";rel="עבר"}
      else{if(!next)next=e.d;if(e.d===next)cls="next";rel=days===0?"היום":days===1?"מחר":`בעוד ${days} ימים`}
      return `<li class="${cls}" data-d="${esc(e.d)}" data-k="${esc(e.k)}"><span class="tl-date"><bdi>${date}</bdi><small>${wd}</small></span><span class="tl-kind">${KIND[e.k]||""}</span><span class="tl-t"><b>${esc(e.t)}</b>${e.n?`<small>${esc(e.n)}</small>`:""}</span><span class="tl-rel">${rel}</span></li>`;
    }).join("");
  }
  const initial=[...list.querySelectorAll("li[data-d]")].map(li=>({d:li.dataset.d,k:li.dataset.k,t:li.textContent.trim()}));
  draw(initial);
  if(!course)return;
  fetch("/api/schedule.php?course="+encodeURIComponent(course),{credentials:"same-origin",cache:"no-store"})
    .then(r=>r.ok?r.json():null).then(j=>{if(j&&j.ok&&Array.isArray(j.events))draw(j.events)}).catch(()=>{});
})();
