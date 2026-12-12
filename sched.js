/* לוח זמנים בעמוד הקורס (#schedList data-course="branch|science").
   מציג מיד את הרשימה שכתובה בעמוד, ואז טוען את הלוח העדכני מ-/api/schedule.php (המנהל עורך אותו בעמוד הניהול).
   לכל אירוע: תאריך ויום בשבוע, סוג, כותרת והערה, וסימון של האירוע הקרוב. אירועים שתאריכם עבר לא מוצגים. */
(function(){
  const list=document.getElementById("schedList");if(!list)return;
  const course=list.dataset.course;
  const KIND={lesson:"שיעור",prac:"שיעור מעשי",meet:"מפגש",front:"מפגש פרונטלי",zoom:"מפגש בזום",work:"סדנה",lab:"מעבדה",exam:"מבחן",other:"אחר"};
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function draw(events){
    const today=new Date();today.setHours(0,0,0,0);let next=null;
    const iso=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
    events=events.filter(e=>e.d>=iso); /* an event whose date has passed is no longer shown */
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
