/* Interactive skeleton ("סימולטור שלד"): click a bone to see its name, or test yourself in quiz mode.
   Self-initialising: renders into any <div id="skelSim"> that appears on the page (chapter pages re-render their content). */
(function(){
  "use strict";

  /* ---------- bone data ---------- */
  var AX = "שלד הציר", AP = "שלד הגפיים";
  var B = {
    skull:      {pr:"גולגולת", he:"גולגולת", la:"Cranium", en:"Skull", g:AX, fact:"מגינה על המוח. יחד עם עמוד השדרה, עצם החזה והצלעות היא שלד הציר."},
    spineC:     {pr:"חוליות צוואריות (Cervical)", he:"חוליות הצוואר", la:"Vertebrae cervicales", en:"Cervical vertebrae", g:AX, n:"7 חוליות", fact:"הקשת של הצוואר היא לורדוזה: קשת קדימה. החוליות כאן הקטנות ביותר."},
    spineT:     {pr:"חוליות בית החזה (Thorax)", he:"חוליות בית החזה", la:"Vertebrae thoracicae", en:"Thoracic vertebrae", g:AX, n:"12 חוליות", fact:"כל חוליה מחוברת לזוג צלעות (T1–T12). הקשת כאן היא קיפוזה: קשת אחורה. במבט מלפנים הן מוסתרות מאחורי עצם החזה, ולכן רואים אותן במבט מהצד."},
    spineL:     {pr:"חוליות מותניות (Lumbar)", he:"חוליות מותניות", la:"Vertebrae lumbales", en:"Lumbar vertebrae", g:AX, n:"5 חוליות", fact:"החוליות הגדולות ביותר, כי הן נושאות הכי הרבה משקל. הקשת כאן היא שוב לורדוזה: קשת קדימה."},
    sacrum:     {pr:"חוליות העצה (Sacrum)", he:"עצה", la:"Os sacrum", en:"Sacrum", g:AX, n:"5 חוליות מאוחות", fact:"חמש חוליות שהתאחו לעצם אחת. מתחברת לעצם הכסל שבאגן במפרק הסקרו-איליאק."},
    coccyx:     {pr:"חוליות עצם הזנב (Coccyx)", he:"עצם הזנב", la:"Os coccygis", en:"Coccyx", g:AX, n:"4 חוליות מאוחות", fact:"הקצה התחתון של עמוד השדרה."},
    sternum:    {pr:"עצם החזה (סטרנום)", he:"עצם החזה", la:"Sternum", en:"Sternum", g:AX, fact:"העצם השטוחה במרכז בית החזה. הצלעות האמיתיות מתחברות אליה ישירות."},
    ribsTrue:   {pr:"צלעות אמתיות", he:"צלעות אמיתיות", la:"Costae verae", en:"True ribs", g:AX, n:"צלעות 1–7", fact:"מחוברות ישירות לעצם החזה, כל אחת דרך סחוס משלה."},
    ribsFalse:  {pr:"צלעות מדומות", he:"צלעות מדומות", la:"Costae spuriae", en:"False ribs", g:AX, n:"צלעות 8–10", fact:"מתחברות לעצם החזה בעקיפין, דרך הסחוס של הצלע השביעית."},
    ribsFloat:  {pr:"צלעות צפות", he:"צלעות צפות", la:"Costae fluctuantes", en:"Floating ribs", g:AX, n:"צלעות 11–12", fact:"לא מתחברות לעצם החזה בכלל, רק לעמוד השדרה מאחור."},
    clavicle:   {pr:"עצם הבריח (Clavicle)", he:"עצם הבריח", la:"Clavicula", en:"Clavicle", g:AP, fact:"חלק מחגורת הכתפיים. מחברת את הגפה העליונה לשלד הציר, דרך מפרק הסטרנו-קלביקולרי בעצם החזה."},
    scapula:    {pr:"שכמה (Scapula)", he:"שכמה", la:"Scapula", en:"Scapula", g:AP, fact:"חלק מחגורת הכתפיים. יושבת מאחורי בית החזה, ולכן מלפנים רואים רק את הקצה שלה. השקע שלה (גלנואיד) הוא חלק ממפרק הכתף."},
    humerus:    {pr:"זרוע (Humerus)", he:"עצם הזרוע", la:"Humerus", en:"Humerus", g:AP, fact:"העצם הארוכה של הזרוע, בין הכתף למרפק. הראש העגול שלה יושב בשקע של השכמה."},
    radius:     {pr:"חישור (Radius)", he:"חישור", la:"Radius", en:"Radius", g:AP, fact:"עצם האמה בצד האגודל. מסתובבת סביב הגומד בסופינציה ופרונציה."},
    ulna:       {pr:"גומד (Ulna)", he:"גומד", la:"Ulna", en:"Ulna", g:AP, fact:"עצם האמה בצד הזרת. יוצרת עם הזרוע את מפרק הציר של המרפק."},
    carpals:    {pr:"עצמות שורש כף היד (Carpal)", he:"עצמות שורש כף היד", la:"Ossa carpi", en:"Carpals", g:AP, n:"8 עצמות", fact:"שמונה עצמות קטנות בשתי שורות. ביניהן מפרקי החלקה."},
    metacarpals:{pr:"עצמות המסרק (מטה-קרפל)", he:"עצמות המסרק (יד)", la:"Ossa metacarpi", en:"Metacarpals", g:AP, n:"5 עצמות", fact:"העצמות של כף היד עצמה, בין השורש לאצבעות."},
    handPhal:   {pr:"גלילי האצבעות (Phalanges)", he:"גלילי אצבעות היד", la:"Phalanges manus", en:"Phalanges (hand)", g:AP, n:"14 עצמות", fact:"3 בכל אצבע ו-2 באגודל."},
    ilium:      {pr:"כסל (Ilium)", he:"עצם הכסל", la:"Os ilium", en:"Ilium", g:AP, n:"חלק מעצם האגן", fact:"החלק העליון והרחב של עצם האגן (\"הכנף\"). מאחור הוא מתחבר לעצה במפרק הסקרו-איליאק. את השפה העליונה שלו (ציצת הכסל) אפשר למשש בצד המותן."},
    ischium:    {pr:"שת (Ischium)", he:"עצם השת", la:"Os ischii", en:"Ischium", g:AP, n:"חלק מעצם האגן", fact:"החלק התחתון והאחורי של עצם האגן. עליו יושבים, ומהבליטה שלו יוצאים שרירי החבליים (המסטרינג)."},
    pubis:      {pr:"חיק (Pubis)", he:"עצם החיק", la:"Os pubis", en:"Pubis", g:AP, n:"חלק מעצם האגן", fact:"החלק הקדמי של עצם האגן. שתי עצמות החיק נפגשות באמצע, במפרק הסימפיזיס פוביס, שבנוי מסחוס סיבי."},
    femur:      {pr:"ירך (Femur)", he:"עצם הירך", la:"Femur", en:"Femur", g:AP, fact:"העצם הארוכה והחזקה ביותר בגוף. הראש שלה יושב בשקע של האגן (מפרק כדורי)."},
    patella:    {pr:"פיקה (Patella)", he:"פיקה", la:"Patella", en:"Patella", g:AP, fact:"עצם קטנה בתוך הגיד של הארבע-ראשי, מלפני הברך. יוצרת את מפרק ירך-פיקה."},
    tibia:      {pr:"שוקה (Tibia)", he:"שוקה", la:"Tibia", en:"Tibia", g:AP, fact:"עצם השוק הגדולה, בצד הפנימי. נושאת את רוב משקל הגוף, ויוצרת עם הירך את מפרק הברך."},
    fibula:     {pr:"שוקית (Fibula)", he:"שוקית", la:"Fibula", en:"Fibula", g:AP, fact:"עצם השוק הקטנה והדקה, בצד החיצוני. משתתפת במפרק הקרסול."},
    tarsals:    {pr:"עצמות שורש כף הרגל (Tarsal)", he:"עצמות שורש כף הרגל", la:"Ossa tarsi", en:"Tarsals", g:AP, n:"7 עצמות", fact:"ביניהן הקפץ (Talus), שיוצר את מפרק הקרסול עם השוקה והשוקית, והעקב."},
    metatarsals:{pr:"עצמות המסרק (Metatarsal)", he:"עצמות המסרק (רגל)", la:"Ossa metatarsi", en:"Metatarsals", g:AP, n:"5 עצמות", fact:"העצמות הארוכות של כף הרגל, בין השורש לאצבעות."},
    footPhal:   {pr:"אצבעות הרגל (Phalanges)", he:"גלילי אצבעות הרגל", la:"Phalanges pedis", en:"Phalanges (foot)", g:AP, n:"14 עצמות", fact:"3 בכל אצבע ו-2 בבוהן."}
  };
  /* Landmarks on bones (filled dot, drawn on the person's right) and shoulder joints (ring, drawn on the person's left).
     They live in B so the explore/quiz code treats them like bones; they show only when "נקודות ומפרקים" is on. */
  var LMG = "נקודת ציון על עצם", JTG = "מפרק";
  B.acromion = {ofTxt:"חלק מהשכמה", of:["scapula"], pr:"אקרומיון (Acromion)", la:"Acromion", en:"Acromion", g:LMG, mk:"lm", fact:"זיז בקצה העליון-החיצוני של השכמה, בהמשך ה-spine שלה. מתחבר לקצה החיצוני של עצם הבריח במפרק האקרומיו-קלביקולרי. ממנו יוצא החלק האמצעי של הדלתא, ובו נאחז הטרפז."};
  B.glenoid = {ofTxt:"חלק מהשכמה", of:["scapula"], pr:"גלנואיד (Glenoid)", la:"Cavitas glenoidalis", en:"Glenoid", g:LMG, mk:"lm", fact:"השקע הרדוד בשכמה שבו יושב ראש עצם הזרוע. יחד הם יוצרים את המפרק הגלנו-הומרלי. מהחלק העליון שלו יוצא הראש הארוך של הדו-ראשי, ומהחלק התחתון הראש הארוך של התלת-ראשי."};
  B.latCond = {ofTxt:"חלק מעצם השוקה", of:["tibia"], pr:"קונדיל לטרלי של השוקה (Lateral condyle)", la:"Condylus lateralis tibiae", en:"Lateral condyle", g:LMG, mk:"lm", fact:"הבליטה החיצונית בראש עצם השוקה, מתחת לברך. ממנה יוצא השוקי הקדמי, ומתחתיה נאחזת ה-iliotibial band (של מותח הפאציה). בצד הפנימי יש medial condyle, ומתחתיו נאחז החייט. גם לעצם הירך יש שני condyles בקצה התחתון, ומהם יוצא הסובך."};
  B.jGH = {ofTxt:"בין השכמה לעצם הזרוע", of:["scapula","humerus"], pr:"מפרק גלנו-הומרלי (Glenohumeral)", la:"Articulatio humeri", en:"Glenohumeral joint", g:JTG, mk:"jt", fact:"מפרק הכתף העיקרי: בין שקע הגלנואיד בשכמה לראש עצם הזרוע. אחד מארבעת המפרקים של הכתף."};
  B.jAC = {ofTxt:"בין השכמה (האקרומיון) לעצם הבריח", of:["scapula","clavicle"], pr:"מפרק אקרומיו-קלביקולרי (Acromioclavicular)", la:"Articulatio acromioclavicularis", en:"Acromioclavicular joint", g:JTG, mk:"jt", fact:"בין זיז האקרומיון בשכמה לקצה החיצוני של עצם הבריח. מיוצב בקפסולה נוקשה וברצועות חזקות."};
  B.jSC = {ofTxt:"בין עצם הבריח לעצם החזה", of:["clavicle","sternum"], pr:"מפרק סטרנו-קלביקולרי (Sternoclavicular)", la:"Articulatio sternoclavicularis", en:"Sternoclavicular joint", g:JTG, mk:"jt", fact:"בין הקצה הפנימי של עצם הבריח לעצם החזה. שותף לנשיאת העומסים על הגפה, ודרכו הגפה העליונה מתחברת לשלד הציר."};
  B.jST = {ofTxt:"בין השכמה לצלעות", of:["scapula","ribsTrue","ribsFalse"], pr:"מפרק סקפולו-תורקלי (Scapulothoracic)", en:"Scapulothoracic joint", g:JTG, mk:"jt", fact:"לא מפרק אמיתי, אלא המגע בין השכמה לצלעות (בית החזה). תורם כשליש מטווח התנועה של הכתף. השרירים שמניעים את השכמה, כמו המשונן הקדמי, הרומבואידים והטרפז, פועלים כאן."};
  B.medCond = {ofTxt:"חלק מעצם השוקה", of:["tibia"], pr:"קונדיל מדיאלי של השוקה (Medial condyle)", la:"Condylus medialis tibiae", en:"Medial condyle", g:LMG, mk:"lm", fact:"הבליטה הפנימית בראש עצם השוקה, מתחת לברך. מתחתיה נאחז החייט (Sartorius). מולה, בצד החיצוני, נמצא ה-lateral condyle."};
  B.femCond = {ofTxt:"חלק מעצם הירך", of:["femur"], pr:"קונדילים של עצם הירך (Femoral condyles)", la:"Condyli femoris", en:"Femoral condyles", g:LMG, mk:"lm", fact:"שתי הבליטות בקצה התחתון של עצם הירך: אחת פנימית (medial condyle) ואחת חיצונית (lateral condyle). הן יושבות על ראש השוקה ויוצרות איתו את מפרק הברך. משתיהן יוצא הסובך (Gastrocnemius)."};
  B.tibTub = {ofTxt:"חלק מעצם השוקה", of:["tibia"], pr:"בליטת השוקה (Tibial tuberosity)", la:"Tuberositas tibiae", en:"Tibial tuberosity", g:LMG, mk:"lm", fact:"בליטה בחזית עצם השוקה, קצת מתחת לברך. בה נאחז הארבע-ראשי, דרך הגיד שעובר מעל הפיקה."};
  B.medMall = {ofTxt:"חלק מעצם השוקה", of:["tibia"], pr:"בליטת הקרסול הפנימית (Medial malleolus)", la:"Malleolus medialis", en:"Medial malleolus", g:LMG, mk:"lm", fact:"הבליטה בצד הפנימי של הקרסול, בקצה התחתון של עצם השוקה. בצד החיצוני יש בליטה דומה, ה-lateral malleolus, שהיא הקצה התחתון של השוקית. שתיהן חובקות את הקפץ (Talus) במפרק הקרסול."};
  B.jHip = {ofTxt:"בין האגן לעצם הירך", of:["ilium","ischium","pubis","femur"], pr:"מפרק הירך (Hip joint)", la:"Articulatio coxae", en:"Hip joint", g:JTG, mk:"jt", fact:"בין האגן לעצם הירך: ראש עצם הירך יושב בשקע באגן (Acetabulum), שנוצר במפגש של שלוש העצמות: כסל, שת וחיק. מפרק סינוביאלי רב-צירי (כדורי), עם תנועה לכל הכיוונים."};
  var LMORDER = ["acromion","glenoid","latCond","medCond","femCond","tibTub","medMall","jGH","jAC","jSC","jST","jHip"];
  var ORDER = ["skull","spineC","clavicle","scapula","sternum","ribsTrue","ribsFalse","ribsFloat","spineT","humerus","radius","ulna","carpals","metacarpals","handPhal","spineL","ilium","ischium","pubis","sacrum","coccyx","femur","patella","tibia","fibula","tarsals","metatarsals","footPhal"];

  /* ---------- drawing (front view; viewer's left = person's right; paired bones are mirrored) ---------- */
  var M = ' transform="matrix(-1 0 0 1 300 0)"';
  function pair(d, extra){ return '<path d="' + d + '"' + (extra || "") + '/><path d="' + d + '"' + (extra || "") + M + '/>'; }
  function pairC(cx, cy, rx, ry){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/><ellipse cx="' + (300 - cx) + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/>'; }
  function stroke(d, w){ return '<path class="sk-line" d="' + d + '" stroke-width="' + w + '"/><path class="sk-lhit" d="' + d + '"/>'; }
  function pairStroke(d, w){ return '<path class="sk-line" d="' + d + '" stroke-width="' + w + '"/><path class="sk-line" d="' + d + '" stroke-width="' + w + '"' + M + '/>'
    + '<path class="sk-lhit" d="' + d + '"/><path class="sk-lhit" d="' + d + '"' + M + '/>'; }
  function g(id, inner, hit){ var b = B[id];
    return '<g class="sk-bone" data-b="' + id + '" tabindex="0" role="button" aria-label="' + b.pr + '">' + inner + (hit ? '<path class="sk-hit" d="' + hit + '"/>' + '<path class="sk-hit" d="' + hit + '"' + M + '/>' : '') + '</g>'; }

  /* Bone shapes in front-view coordinates. back=true: the view from behind (no sternum; the whole scapula, with its spine). */
  function bones(back){
    var s = "";
    // vertebral segments
    function verts(y0, y1, n, x0, x1){ var h = (y1 - y0) / n, o = ""; for (var i = 0; i < n; i++) o += '<rect x="' + x0 + '" y="' + (y0 + i * h + .6).toFixed(1) + '" width="' + (x1 - x0) + '" height="' + (h - 1.2).toFixed(1) + '" rx="2"/>'; return o; }
    s += g("scapula", back ? pair("M104,142 C114,140 124,140 130,144 L124,214 C116,200 108,178 106,160 C104,152 103,146 104,142 Z") + pairStroke("M129,158 C120,152 110,146 102,140", 2.6) : pair("M104,142 L126,146 L119,210 Z"), null);
    s += g("spineT", verts(136, 248, 12, 141, 159), null);
    // ribs
    var rt = "", rf = "", rfl = "";
    for (var i = 1; i <= 7; i++) { var ys = 146 + (i - 1) * 12.5, w = 122 - Math.min(i, 7) * 2.9;
      rt += pairStroke("M144," + ys.toFixed(1) + " C" + (w + 10).toFixed(1) + "," + (ys - 7).toFixed(1) + " " + w.toFixed(1) + "," + (ys - 1).toFixed(1) + " " + (w - 1).toFixed(1) + "," + (ys + 15).toFixed(1), 4.2); }
    rf += pairStroke("M144,227 C141,236 133,245 121,252", 3);
    for (var j = 0; j < 3; j++) { var x = 138 - j * 7, y = 233 + j * 7;
      rf += pairStroke("M" + x + "," + y + " C" + (x - 14) + "," + (y - 4) + " " + (101 + j) + "," + (y + 2) + " " + (101 + j) + "," + (y + 16), 4.2); }
    rfl += pairStroke("M114,252 C108,254 104,258 103,266", 4) + pairStroke("M117,262 C112,265 109,269 108,276", 4);
    s += g("ribsTrue", rt, null) + g("ribsFalse", rf, null) + g("ribsFloat", rfl, null);
    if (!back) s += g("sternum", '<path d="M144,139 L156,139 L157,158 L155,161 L156,226 L150,237 L144,226 L145,161 L143,158 Z"/>', null);
    s += g("spineC", verts(94, 134, 7, 144, 156), null);
    s += g("clavicle", pairStroke("M146,137 C131,133 119,130 104,136", 6), "M146,137 C131,133 119,130 104,136");
    s += g("skull", '<path d="M150,10 C126,10 115,28 116,52 C117,66 122,74 125,80 C127,95 137,104 150,104 C163,104 173,95 175,80 C178,74 183,66 184,52 C185,28 174,10 150,10 Z"/>'
      + (back ? '' : '<ellipse class="sk-hole" cx="138" cy="58" rx="8" ry="7"/><ellipse class="sk-hole" cx="162" cy="58" rx="8" ry="7"/><path class="sk-hole" d="M150,66 L145,78 L155,78 Z"/>'
      + '<path class="sk-hole" d="M134,88 C142,93 158,93 166,88" fill="none" stroke-width="1.6"/>'), null);
    s += g("humerus", pair("M95,146 C99,140 109,141 110,149 C110,155 106,158 104,160 L96,252 C100,254 101,260 97,265 L82,265 C78,260 80,254 86,252 L94,160 C92,156 92,150 95,146 Z"), null);
    s += g("ulna", pairStroke("M94,268 L87,364", 5), "M94,268 L87,364");
    s += g("radius", pairStroke("M83,272 L74,364", 6), "M83,272 L74,364");
    var cp = ""; [[76,370],[83,369],[90,370],[73,377],[80,377],[87,377],[93,376],[96,371]].forEach(function(c){ cp += pairC(c[0], c[1], 3.4, 3.2); });
    s += g("carpals", cp, null);
    var mc = ""; [[74,381,66,401],[79,383,74,410],[84,383,82,412],[89,383,89,410],[93,382,95,405]].forEach(function(l){ mc += pairStroke("M" + l[0] + "," + l[1] + " L" + l[2] + "," + l[3], 3.4); });
    s += g("metacarpals", mc, null);
    var hp = ""; [[66,404,60,428,2],[74,413,72,446,3],[82,415,82,452,3],[89,413,91,448,3],[95,408,99,438,3]].forEach(function(f){
      var n = f[4]; for (var k = 0; k < n; k++) { var a = k / n, b2 = (k + 1) / n - .04, x1 = f[0] + (f[2] - f[0]) * a, y1 = f[1] + (f[3] - f[1]) * a, x2 = f[0] + (f[2] - f[0]) * b2, y2 = f[1] + (f[3] - f[1]) * b2;
        hp += pairStroke("M" + x1.toFixed(1) + "," + y1.toFixed(1) + " L" + x2.toFixed(1) + "," + y2.toFixed(1), 3); } });
    s += g("handPhal", hp, null);
    s += g("spineL", verts(250, 298, 5, 140, 160), null);
    // hip bone (os coxae) = ilium + ischium + pubis, fused around the hip socket
    s += g("ilium", pair("M139,300 C120,293 104,300 103,318 C102,334 113,347 125,352 L133,349 L141,337 L141,318 Z"), null);
    s += g("pubis", pair("M133,349 L141,337 L143,346 C144,352 146,355 149,356 L149,365 C144,365 140,362 138,358 C137,354 135,351 133,349 Z"), null);
    s += g("ischium", pair("M125,352 L133,349 C135,351 137,354 138,358 C140,362 144,365 149,365 L149,372 C146,375 140,374 136,369 C132,363 129,357 125,352 Z")
      + '<ellipse class="sk-hole" cx="138.5" cy="360" rx="3.6" ry="3"/><ellipse class="sk-hole" cx="161.5" cy="360" rx="3.6" ry="3"/>', null);
    s += g("sacrum", '<path d="M139,300 L161,300 L157,338 L150,346 L143,338 Z"/>', null);
    s += g("coccyx", '<path d="M145,346 L155,346 L150,357 Z"/>', null);
    s += g("femur", pair("M125,346 C130,342 138,345 137,352 C137,357 133,360 130,361 L131,364 C133,366 133,368 131,370 L137,498 C143,500 145,508 141,514 L124,514 C120,508 122,500 128,498 L122,374 C117,373 114,368 116,363 C118,358 122,359 124,360 C121,356 121,349 125,346 Z"), null);
    s += g("tibia", pair("M123,520 L145,520 C146,526 143,530 140,532 L139,632 C142,634 143,640 139,644 L129,644 C126,640 127,634 131,632 L130,532 C125,530 122,526 123,520 Z"), null);
    s += g("fibula", pairStroke("M120,528 L124,640", 4.4), "M120,528 L124,640");
    s += g("patella", pairC(133, 507, 6.5, 8.5), null);
    var ts = ""; [[124,649],[131,648],[138,649],[127,656],[134,656],[141,655],[120,654]].forEach(function(c){ ts += pairC(c[0], c[1], 3.6, 3.3); });
    s += g("tarsals", ts, null);
    var mt = ""; [[121,661,114,681],[126,662,122,686],[131,662,130,688],[136,662,138,687],[141,661,146,684]].forEach(function(l){ mt += pairStroke("M" + l[0] + "," + l[1] + " L" + l[2] + "," + l[3], 3.4); });
    s += g("metatarsals", mt, null);
    var fp = ""; [[113,684,111,694,2],[121,689,120,699,3],[130,691,130,701,3],[138,690,140,700,3],[147,687,151,697,3]].forEach(function(f){
      var n = f[4]; for (var k = 0; k < n; k++) { var a = k / n, b2 = (k + 1) / n - .06, x1 = f[0] + (f[2] - f[0]) * a, y1 = f[1] + (f[3] - f[1]) * a, x2 = f[0] + (f[2] - f[0]) * b2, y2 = f[1] + (f[3] - f[1]) * b2;
        fp += pairStroke("M" + x1.toFixed(1) + "," + y1.toFixed(1) + " L" + x2.toFixed(1) + "," + y2.toFixed(1), 2.6); } });
    s += g("footPhal", fp, null);
    return s;
  }
  /* Clickable markers: landmarks on the person's right (viewer's left), joints mirrored to the person's left. */
  function marks(){
    function mk(id, inner){ return '<g class="sk-bone sk-mark ' + B[id].mk + '" data-b="' + id + '" tabindex="0" role="button" aria-label="' + B[id].pr + '">' + inner + '</g>'; }
    function dot(x, y){ return '<circle class="m" cx="' + x + '" cy="' + y + '" r="3.6"/><circle class="h" cx="' + x + '" cy="' + y + '" r="7"/>'; }
    function ring(x, y, rx, ry){ return '<ellipse class="m" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + (ry || rx) + '"/><ellipse class="h" cx="' + x + '" cy="' + y + '" rx="' + Math.max(8, rx + 3) + '" ry="' + Math.max(8, (ry || rx) + 3) + '"/>'; }
    return '<g class="sk-marks">' + mk("acromion", dot(101, 135)) + mk("glenoid", dot(110, 154)) + mk("latCond", dot(124, 526)) + mk("medCond", dot(144, 526)) + mk("femCond", dot(121, 505) + dot(145, 505)) + mk("tibTub", dot(135, 539)) + mk("medMall", dot(142.5, 640))
      + mk("jST", ring(183, 178, 7, 22)) + mk("jGH", ring(198, 152, 6)) + mk("jAC", ring(195, 134, 4.6)) + mk("jSC", ring(155, 138, 4.6)) + mk("jHip", ring(170, 354, 7)) + '</g>';
  }
  function front(){ var s = bones(false) + marks();
    return '<svg class="sk-front" viewBox="60 0 180 708" role="group" aria-label="השלד במבט מלפנים">'
      + '<text class="sk-side" x="66" y="22">ימין</text><text class="sk-side" x="234" y="22" text-anchor="end">שמאל</text>' + s + '</svg>';
  }
  /* Side view: each vertebra drawn along the curve at init (see buildVerts); the guide path is also the click target. */
  var SPINE = [
    ["spineC", "M50,30 C60,54 60,80 50,102", 7, "C", 7.5, 5],
    ["spineT", "M50,102 C32,142 32,192 50,234", 12, "T", 10, 7],
    ["spineL", "M50,234 C66,264 66,298 52,324", 5, "L", 14, 10],
    ["sacrum", "M52,324 C42,344 40,364 48,384", 5, "S", 13, 0],
    ["coccyx", "M48,384 C52,394 56,400 62,404", 4, "Co", 5, 1.5]
  ];
  function side(){
    var o = '<svg class="sk-sideview" viewBox="0 0 150 420" role="group" aria-label="Columna vertebralis, עמוד השדרה במבט מהצד">'
      + '<text class="sk-cap" x="75" y="14" text-anchor="middle">Columna vertebralis</text>'
      + '<text class="sk-dir" x="146" y="28" text-anchor="end">anterior →</text>';
    SPINE.forEach(function(r){
      o += '<g class="sk-bone" data-b="' + r[0] + '" tabindex="0" role="button" aria-label="' + B[r[0]].pr + '">'
        + '<path class="sk-guide" d="' + r[1] + '"/><g class="vb" data-n="' + r[2] + '" data-p="' + r[3] + '" data-w="' + r[4] + '" data-gap="' + r[5] + '"></g>'
        + '<path class="sk-hit" d="' + r[1] + '"/></g>';
    });
    o += '<text class="sk-rl" x="84" y="58">C1–C7</text><text class="sk-cv" x="84" y="70">lordosis</text>'
      + '<text class="sk-rl" x="84" y="160">T1–T12</text><text class="sk-cv" x="84" y="172">kyphosis</text>'
      + '<text class="sk-rl" x="84" y="270">L1–L5</text><text class="sk-cv" x="84" y="282">lordosis</text>'
      + '<text class="sk-rl" x="84" y="350">S1–S5</text><text class="sk-cv" x="84" y="362">os sacrum</text>'
      + '<text class="sk-rl" x="84" y="402">Co1–Co4</text>'
      + '</svg>';
    return o;
  }
  function buildVerts(root){
    root.querySelectorAll(".sk-sideview .sk-bone").forEach(function(gEl){
      var guide = gEl.querySelector(".sk-guide"), vb = gEl.querySelector(".vb"), L = guide.getTotalLength();
      var n = +vb.dataset.n, p = vb.dataset.p, w = +vb.dataset.w, gap = +vb.dataset.gap, NS = "http://www.w3.org/2000/svg";
      if (gap === 0) { /* fused (sacrum): one wedge with lines between the fused segments */
        var pts = [], k; for (k = 0; k <= 10; k++) { var q = guide.getPointAtLength(L * k / 10), q2 = guide.getPointAtLength(Math.min(L, L * k / 10 + .5)), ang = Math.atan2(q2.y - q.y, q2.x - q.x), hw = w / 2 * (1 - k / 14);
          pts.push([q.x + Math.sin(ang) * hw, q.y - Math.cos(ang) * hw, q.x - Math.sin(ang) * hw, q.y + Math.cos(ang) * hw]); }
        var d = "M" + pts.map(function(t){ return t[0].toFixed(1) + "," + t[1].toFixed(1); }).join(" L") + " L" + pts.slice().reverse().map(function(t){ return t[2].toFixed(1) + "," + t[3].toFixed(1); }).join(" L") + " Z";
        var path = document.createElementNS(NS, "path"); path.setAttribute("d", d); vb.appendChild(path);
        for (k = 1; k < n; k++) { var t = pts[Math.round(k * 10 / n)], ln = document.createElementNS(NS, "path"); ln.setAttribute("class", "sk-fuse"); ln.setAttribute("d", "M" + t[0].toFixed(1) + "," + t[1].toFixed(1) + " L" + t[2].toFixed(1) + "," + t[3].toFixed(1)); vb.appendChild(ln); }
        return;
      }
      var segL = L / n;
      for (var i = 0; i < n; i++) {
        var c = guide.getPointAtLength(segL * (i + .5)), a1 = guide.getPointAtLength(segL * i), a2 = guide.getPointAtLength(segL * (i + 1));
        var deg = Math.atan2(a2.y - a1.y, a2.x - a1.x) * 180 / Math.PI, h = Math.max(2, segL - gap * .35), ww = w * (p === "Co" ? 1 - i * .15 : 1);
        var r = document.createElementNS(NS, "rect");
        r.setAttribute("x", (-h / 2).toFixed(2)); r.setAttribute("y", (-ww / 2).toFixed(2)); r.setAttribute("width", h.toFixed(2)); r.setAttribute("height", ww.toFixed(2)); r.setAttribute("rx", "1.4");
        r.setAttribute("transform", "translate(" + c.x.toFixed(1) + " " + c.y.toFixed(1) + ") rotate(" + deg.toFixed(1) + ")");
        var tl = document.createElementNS(NS, "title"); tl.textContent = p + (i + 1); r.appendChild(tl);
        vb.appendChild(r);
      }
    });
  }

  /* ---------- muscles (unit 5) ----------
     o/i/a: origin, insertion and action, as in the unit-5 page. ob/ib: the bones (keys of B) lit up for origin/insertion.
     deep: drawn in the deep layer only. Shapes are in the same coordinates as the bones (person's right side; mirrored). */
  var RG = {up:"פלג גוף עליון", trunk:"גו", low:"פלג גוף תחתון"};
  var MU = {
    trap: {he:"טרפז", en:"Trapezius", reg:"up", o:"חוליות C1–T12 (בשלושה מקטעים)", i:"עצם הבריח (שליש לטרלי), האקרומיון וה-spine של השכמה", a:"הרמה, קירוב, הורדה וסיבוב כלפי מעלה של השכמה, ופשיטת הצוואר", ob:["spineC","spineT"], ib:["clavicle","scapula"],
      /* three parts (unit 5): shown on the model and in the card when the muscle is selected. p = the part's name in MV. */
      parts: [{k:"up", p:"עליון", he:"טרפז עליון", en:"Upper trapezius", o:"חוליות C1–C7", i:"השליש הלטרלי של עצם הבריח", ob:["spineC"], ib:["clavicle"]},
              {k:"mid", p:"אמצעי", he:"טרפז אמצעי", en:"Middle trapezius", o:"חוליות T1–T4", i:"ה-spine של השכמה והאקרומיון", ob:["spineT"], ib:["scapula"]},
              {k:"low", p:"תחתון", he:"טרפז תחתון", en:"Lower trapezius", o:"חוליות T5–T12", i:"ה-spine של השכמה", ob:["spineT"], ib:["scapula"]}]},
    rhom: {he:"רומבואידים", en:"Rhomboids", reg:"up", deep:1, o:"חוליות C7–T5", i:"הגבול הפנימי (medial border) של השכמה", a:"קירוב, הרמה וסיבוב פנימי של השכמה", ob:["spineC","spineT"], ib:["scapula"]},
    lev:  {he:"מרים השכמה", en:"Levator scapulae", reg:"up", deep:1, o:"צידי החוליות הצוואריות", i:"הגבול הפנימי העליון של השכמה", a:"הרמה וסיבוב פנימי של השכמה; בפעולה הפוכה פשיטת הצוואר", ob:["spineC"], ib:["scapula"]},
    serr: {he:"משונן קדמי", en:"Serratus anterior", reg:"up", o:"צלעות 1–9, מהצד החיצוני", i:"החלק הפנימי של השכמה, מתחתיה", a:"הרחקת השכמה (protraction), הצמדתה לצלעות וסיבובה כלפי מעלה", ob:["ribsTrue","ribsFalse"], ib:["scapula"]},
    delt: {he:"דלתא", en:"Deltoid", reg:"up", o:"עצם הבריח, האקרומיון וה-spine של השכמה", i:"Deltoid tuberosity בעצם הזרוע", a:"כמעט כל תנועות הכתף. קדמי: כפיפה, סיבוב פנימי וקירוב אופקי, ומסייע בהרחקה. אמצעי: הרחקה. אחורי: פשיטה, סיבוב חיצוני והרחקה אופקית, ומסייע בקירוב", ob:["clavicle","scapula"], ib:["humerus"]},
    teres:{he:"העגול הגדול", en:"Teres major", reg:"up", o:"המשטח החיצוני התחתון של השכמה", i:"ה-lesser tubercle של עצם הזרוע", a:"סיבוב פנימי, פשיטה וקירוב בכתף, כמו הרחב-גבי", ob:["scapula"], ib:["humerus"]},
    lat:  {he:"רחב גבי", en:"Latissimus dorsi", reg:"up", o:"חוליות T6–T12, הפאציה הגבית-מותנית והחלק העליון של עצם הכסל", i:"החריץ לגיד הדו-ראשי (bicipital groove) בעצם הזרוע", a:"פשיטה, קירוב וסיבוב פנימי בכתף; בפעולה הפוכה הטיית אגן לפנים", ob:["spineT","spineL","ilium"], ib:["humerus"]},
    pec:  {he:"חזה גדול", en:"Pectoralis major", reg:"up", o:"עצם הבריח, עצם החזה וסחוסי צלעות 1–6", i:"רכס ה-greater tubercle בעצם הזרוע", a:"קירוב אופקי, קירוב וסיבוב פנימי בכתף; הראש הקלביקולרי מסייע בכפיפה, והראש הבטני מסייע בפשיטה מכפיפה מלאה", ob:["clavicle","sternum","ribsTrue"], ib:["humerus"]},
    bic:  {he:"דו-ראשי זרועי", en:"Biceps brachii", reg:"up", o:"הגלנואיד (ראש ארוך) ומקור העורב (ראש קצר)", i:"בליטת הרדיוס (radial tuberosity) ומעל האולנה", a:"כפיפת המרפק וסופינציה של האמה; מסייע בכפיפת הכתף", ob:["scapula"], ib:["radius","ulna"]},
    tri:  {he:"תלת-ראשי זרועי", en:"Triceps brachii", reg:"up", o:"הגלנואיד (ראש ארוך) ועצם הזרוע (שני הראשים האחרים)", i:"זיז המרפק (olecranon) באולנה", a:"פשיטת המרפק; הראש הארוך מסייע בפשיטת הכתף", ob:["scapula","humerus"], ib:["ulna"]},
    wflex:{he:"מכופפי שורש כף היד", en:"Wrist flexors", reg:"up", o:"הצד הפנימי התחתון של עצם הזרוע, בגיד משותף", i:"קדמת שורש כף היד והאצבעות", a:"כפיפה כפית, כפיפת האצבעות, הטיית כף היד לשני הצדדים וסיוע בכפיפת המרפק", ob:["humerus"], ib:["carpals","metacarpals","handPhal"]},
    wext: {he:"פושטי שורש כף היד", en:"Wrist extensors", reg:"up", o:"הצד החיצוני התחתון של עצם הזרוע, בגיד משותף", i:"גב שורש כף היד והאצבעות", a:"כפיפה גבית, פשיטת האצבעות, הטיית כף היד לשני הצדדים וסיוע ביישור המרפק", ob:["humerus"], ib:["carpals","metacarpals","handPhal"]},
    erect:{he:"זוקפי הגב", en:"Spinal erectors", reg:"trunk", deep:1, o:"עצם האגן, הסקרום וחוליות עמוד השדרה", i:"הצלעות וחוליות הגב", a:"פשיטת הגו, כפיפה צידית וסיבוב; בפעולה הפוכה הטיית אגן לפנים", ob:["ilium","sacrum","spineL"], ib:["ribsTrue","ribsFalse","ribsFloat","spineT","spineC"]},
    rect: {he:"ישר בטני", en:"Rectus abdominis", reg:"trunk", o:"החלק העליון הקדמי של עצם החיק", i:"סחוסי צלעות 5–7 והחלק התחתון של עצם החזה", a:"כפיפת עמוד השדרה לפנים ולצד, והטיית אגן לאחור", ob:["pubis"], ib:["ribsTrue","sternum"]},
    eobl: {he:"אלכסוני חיצוני", en:"External oblique", reg:"trunk", o:"הצד החיצוני של צלעות 5–12", i:"הקו הלבן, שפת עצם הכסל ועצם החיק", a:"כפיפת הגו וסיבוב הגו לצד הנגדי; כשבית החזה מקובע, הטיית אגן לאחור", ob:["ribsTrue","ribsFalse","ribsFloat"], ib:["ilium","pubis"]},
    iobl: {he:"אלכסוני פנימי", en:"Internal oblique", reg:"trunk", deep:1, o:"הפאציה הגבית-מותנית ורכס עצם הכסל", i:"ארבע הצלעות התחתונות והקו הלבן", a:"כפיפת הגו וסיבוב הגו לאותו הצד", ob:["ilium"], ib:["ribsFalse","ribsFloat"]},
    tabd: {he:"רוחבי בטני", en:"Transversus abdominis", reg:"trunk", deep:1, o:"הרצועה הגבית-מותנית, רכס הכסל ושש הצלעות התחתונות", i:"הקו הלבן ועצם החיק", a:"הגברת הלחץ התוך-בטני, ייצוב עמוד השדרה המותני ותמיכה באיברי הבטן", ob:["ilium","ribsFalse","ribsFloat"], ib:["pubis"]},
    psoas:{he:"מותני-כסלי", en:"Iliopsoas", reg:"low", deep:1, o:"חוליות ודיסקים T12–L5 והמשטח הפנימי של עצם הכסל", i:"התל הקטן (lesser trochanter) של עצם הירך", a:"כפיפה וסיבוב חיצוני של הירך; כשהרגליים מקובעות, כפיפת הגו והגדלת הלורדוזה", ob:["spineT","spineL","ilium"], ib:["femur"]},
    gmax: {he:"עכוז גדול", en:"Gluteus maximus", reg:"low", o:"החלק האחורי של עצם הכסל, עצם העצה ועצם הזנב", i:"ה-iliotibial band, וחלק קטן בעצם הירך", a:"פשיטה וסיבוב חיצוני של הירך; כשהרגליים מקובעות, הטיית אגן לאחור", ob:["ilium","sacrum","coccyx"], ib:["femur"]},
    gmed: {he:"עכוז בינוני", en:"Gluteus medius", reg:"low", o:"החלק החיצוני של עצם הכסל", i:"התל הגדול (greater trochanter) של עצם הירך", a:"הרחקת הירך, סיבוב פנימי (סיבים קדמיים בלבד), ומניעת צניחת האגן בעמידה על רגל אחת", ob:["ilium"], ib:["femur"]},
    tfl:  {he:"מותח הפאציה", en:"Tensor fasciae latae", reg:"low", o:"ASIS (הזיז הקדמי העליון של עצם הכסל)", i:"ה-iliotibial band, ודרכה מתחת ל-lateral condyle של השוקה", a:"הרחקה, כפיפה וסיבוב פנימי של הירך; מסייע בפשיטת הברך", ob:["ilium"], ib:["tibia"]},
    add:  {he:"מקרבי הירך", en:"Hip adductors", reg:"low", o:"עצם החיק (pubis), ושריר אחד גם מעצם השת", i:"הצד הפנימי של עצם הירך לכל אורכה", a:"קירוב הירך; חלקם מסייעים בכפיפה או בפשיטה של הירך, ואחד מסייע בכפיפת הברך ובסיבובה פנימה", ob:["pubis","ischium"], ib:["femur"]},
    ham:  {he:"המסטרינג", en:"Hamstrings", reg:"low", o:"עצם השת (ischium); הדו-ראשי הירכי (biceps femoris) יוצא גם מעצם הירך (femur)", i:"ראש השוקית (fibula) והצד האחורי-פנימי של השוקה", a:"פשיטת הירך וכפיפת הברך; מסייע בהטיית אגן לאחור", ob:["ischium","femur"], ib:["fibula","tibia"]},
    quad: {he:"ארבע-ראשי", en:"Quadriceps femoris", reg:"low", o:"עצם הכסל (ראש ישר) ועצם הירך (שלושת האחרים)", i:"דרך הפיקה לבליטת השוקה (tibial tuberosity)", a:"פשיטת הברך; הראש הישר גם מכופף את הירך, וכשהרגליים מקובעות מטה את האגן לפנים", ob:["ilium","femur"], ib:["patella","tibia"]},
    sart: {he:"חייט", en:"Sartorius", reg:"low", o:"ASIS (הזיז הקדמי העליון של עצם הכסל)", i:"מתחת ל-medial condyle של השוקה", a:"כפיפה, הרחקה וסיבוב חיצוני של הירך; כפיפת הברך, וסיבובה פנימה כשהיא כפופה; כשהרגליים מקובעות מטה את האגן לפנים", ob:["ilium"], ib:["tibia"]},
    gast: {he:"סובך", en:"Gastrocnemius", reg:"low", o:"הקצה התחתון של עצם הירך (שני ה-condyles)", i:"עצם העקב, דרך גיד אכילס", a:"כפיפת הברך וכפיפה כפית בקרסול", ob:["femur"], ib:["tarsals"]},
    sol:  {he:"סוליה", en:"Soleus", reg:"low", o:"החלק האחורי של השוקה והשוקית", i:"עצם העקב, דרך גיד אכילס", a:"כפיפה כפית בקרסול בלבד", ob:["tibia","fibula"], ib:["tarsals"]},
    tib:  {he:"שוקי קדמי", en:"Tibialis anterior", reg:"low", o:"הראש הלטרלי של עצם השוקה", i:"שורש כף הרגל, ליד הבוהן", a:"כפיפה גבית ואינוורסיה בקרסול", ob:["tibia"], ib:["tarsals","metatarsals"]}
  };
  var MORDER = Object.keys(MU);
  /* Movements of each muscle (unit 5), one entry per movement; reviewed against the presentation (15/12/2026).
     j: joint (key of JN). m/en: the movement in Hebrew/English. pl: plane, as the unit-3 presentation assigns it
     (s sagittal, f frontal, t transverse); left out where the presentation gives the movement no plane.
     r: role, left out for a main action; as = assists, rev = reverse action, fn = a function that is not a movement,
     note = only a remark in the presentation. p: the part of the muscle (head/fibres), c: a condition or remark. */
  var JN = {scap:"שכמה", neck:"צוואר", sh:"כתף", elbow:"מרפק", fore:"אמה", wrist:"שורש כף היד", fing:"אצבעות", spine:"עמוד השדרה", lumbar:"עמוד השדרה המותני", abd:"בטן", pelvis:"אגן", hip:"ירך", knee:"ברך", ankle:"קרסול"};
  var PLN = {s:"חיצי", f:"חזיתי", t:"אופקי"};
  var ROLE = {as:"מסייע", rev:"פעולה הפוכה", fn:"תפקיד", note:"הערה במצגת"};
  var MV = {
    trap: [{j:"scap", m:"הרמה", en:"Elevation", pl:"t", p:"עליון"},
      {j:"scap", m:"קירוב", en:"Retraction", pl:"t", p:"עליון"},
      {j:"scap", m:"סיבוב החוצה ולמעלה", en:"Upward rotation", pl:"t", p:"עליון"},
      {j:"neck", m:"פשיטה", en:"Extension", pl:"s", p:"עליון"},
      {j:"scap", m:"קירוב", en:"Retraction", pl:"t", p:"אמצעי", c:"קירוב השכמה תוך הרחקה מהצלעות"},
      {j:"scap", m:"הורדה", en:"Depression", pl:"t", p:"תחתון"},
      {j:"scap", m:"קירוב", en:"Retraction", pl:"t", p:"תחתון"},
      {j:"scap", m:"סיבוב החוצה ולמעלה", en:"Upward rotation", pl:"t", p:"תחתון"}],
    rhom: [{j:"scap", m:"קירוב", en:"Adduction (Retraction)", pl:"t"},
      {j:"scap", m:"הרמה", en:"Elevation", pl:"t"},
      {j:"scap", m:"סיבוב פנימי (פנימה ולמטה)", en:"Medial rotation", pl:"t", c:"ביחידה 3 אותה תנועה נקראת Downward rotation"}],
    lev: [{j:"scap", m:"הרמה", en:"Elevation", pl:"t"},
      {j:"scap", m:"סיבוב פנימי (פנימה ולמטה)", en:"Medial rotation", pl:"t"},
      {j:"neck", m:"פשיטה", en:"Extension", pl:"s", r:"rev", c:"יחד עם הטרפז העליון"}],
    serr: [{j:"scap", m:"הרחקה", en:"Protraction", pl:"t", c:"תוך כדי כך מצמיד את השכמה לצלעות"},
      {j:"scap", m:"סיבוב החוצה ולמעלה", en:"Upward rotation", pl:"t", c:"בעיקר הסיבים שיוצאים מהצלעות העליונות"}],
    delt: [{j:"sh", m:"כפיפה", en:"Flexion", pl:"s", p:"קדמי"},
      {j:"sh", m:"סיבוב פנימי", en:"Internal rotation", pl:"t", p:"קדמי"},
      {j:"sh", m:"קירוב אופקי", en:"Horizontal adduction", pl:"t", p:"קדמי"},
      {j:"sh", m:"הרחקה", en:"Abduction", pl:"f", r:"as", p:"קדמי"},
      {j:"sh", m:"הרחקה", en:"Abduction", pl:"f", p:"אמצעי"},
      {j:"sh", m:"פשיטה", en:"Extension", pl:"s", p:"אחורי"},
      {j:"sh", m:"סיבוב חיצוני", en:"External rotation", pl:"t", p:"אחורי"},
      {j:"sh", m:"הרחקה אופקית", en:"Horizontal abduction", pl:"t", p:"אחורי"},
      {j:"sh", m:"קירוב", en:"Adduction", pl:"f", r:"as", p:"אחורי"}],
    teres: [{j:"sh", m:"סיבוב פנימי", en:"Internal rotation", pl:"t", c:"פועל יחד עם הרחב הגבי באותן תנועות"},
      {j:"sh", m:"פשיטה", en:"Extension", pl:"s", c:"פועל יחד עם הרחב הגבי באותן תנועות"},
      {j:"sh", m:"קירוב", en:"Adduction", pl:"f", c:"פועל יחד עם הרחב הגבי באותן תנועות"}],
    lat: [{j:"sh", m:"פשיטה", en:"Extension", pl:"s"},
      {j:"sh", m:"קירוב", en:"Adduction", pl:"f"},
      {j:"sh", m:"סיבוב פנימי", en:"Internal rotation", pl:"t"},
      {j:"pelvis", m:"הטיה לפנים", en:"Anterior pelvic tilt", r:"rev", c:"כשהידיים מקובעות"}],
    pec: [{j:"sh", m:"קירוב אופקי", en:"Horizontal adduction", pl:"t", p:"כל הראשים"},
      {j:"sh", m:"סיבוב פנימי", en:"Internal rotation", pl:"t", p:"כל הראשים"},
      {j:"sh", m:"קירוב", en:"Adduction", pl:"f", p:"כל הראשים"},
      {j:"sh", m:"כפיפה", en:"Flexion", pl:"s", r:"as", p:"ראש קלביקולרי (עליון)"},
      {j:"sh", m:"פשיטה", en:"Extension", pl:"s", r:"as", p:"ראש בטני (תחתון)", c:"כשהכתף נמצאת בכפיפה מלאה"}],
    bic: [{j:"elbow", m:"כפיפה", en:"Flexion", pl:"s", p:"שני הראשים", c:"פועל במיוחד כשהאמה בסופינציה"},
      {j:"fore", m:"סופינציה", en:"Supination", pl:"t", p:"שני הראשים"},
      {j:"sh", m:"כפיפה", en:"Flexion", pl:"s", r:"as", p:"שני הראשים"}],
    tri: [{j:"elbow", m:"פשיטה", en:"Extension", pl:"s", p:"כל הראשים"},
      {j:"sh", m:"פשיטה", en:"Extension", pl:"s", r:"as", p:"ראש ארוך"}],
    wflex: [{j:"wrist", m:"כפיפה כפית", en:"Palmar flexion", pl:"s"},
      {j:"fing", m:"כפיפה", en:"Finger flexion"},
      {j:"wrist", m:"הטיה לשני הצדדים", en:"Radial / ulnar deviation"},
      {j:"elbow", m:"כפיפה", en:"Flexion", pl:"s", r:"as"}],
    wext: [{j:"wrist", m:"כפיפה גבית", en:"Dorsiflexion", pl:"s"},
      {j:"fing", m:"פשיטה", en:"Finger extension"},
      {j:"wrist", m:"הטיה לשני הצדדים", en:"Radial / ulnar deviation"},
      {j:"elbow", m:"פשיטה (יישור)", en:"Extension", pl:"s", r:"as"}],
    erect: [{j:"spine", m:"פשיטה", en:"Trunk extension", pl:"s", c:"כששני הצדדים עובדים"},
      {j:"spine", m:"כפיפה צידית", en:"Lateral flexion", c:"כשצד אחד עובד, יחד עם שרירי הבטן"},
      {j:"spine", m:"סיבוב", en:"Rotation", pl:"t", c:"יחד עם שרירי הבטן"},
      {j:"pelvis", m:"הטיה לפנים", en:"Anterior pelvic tilt", r:"rev"}],
    rect: [{j:"spine", m:"כפיפה", en:"Flexion", pl:"s", c:"עבודה דו-צדדית"},
      {j:"spine", m:"כפיפה צידית", en:"Lateral flexion", c:"עבודה חד-צדדית"},
      {j:"pelvis", m:"הטיה לאחור", en:"Posterior pelvic tilt", r:"rev", c:"כשבית החזה מקובע"}],
    eobl: [{j:"spine", m:"כפיפה", en:"Flexion", pl:"s", c:"עבודה דו-צדדית"},
      {j:"spine", m:"סיבוב לצד הנגדי", en:"Rotation (opposite side)", pl:"t", c:"האלכסוני השמאלי מסובב את הגו ימינה, ולהפך"},
      {j:"pelvis", m:"הטיה לאחור", en:"Posterior pelvic tilt", r:"rev", c:"כשבית החזה מקובע"}],
    iobl: [{j:"spine", m:"כפיפה", en:"Flexion", pl:"s", c:"עבודה דו-צדדית"},
      {j:"spine", m:"סיבוב לאותו הצד", en:"Rotation (same side)", pl:"t", c:"האלכסוני השמאלי מסובב את הגו שמאלה, ולהפך"}],
    tabd: [{j:"abd", m:"הגברת הלחץ התוך-בטני", en:"Intra-abdominal pressure", r:"fn"},
      {j:"lumbar", m:"ייצוב, ושמירה על לורדוזה תקינה", en:"Lumbar stabilization", r:"fn"},
      {j:"abd", m:"תמיכה באיברים הפנימיים", en:"Organ support", r:"fn"}],
    psoas: [{j:"hip", m:"כפיפה", en:"Flexion", pl:"s"},
      {j:"hip", m:"סיבוב חיצוני", en:"Lateral rotation", pl:"t"},
      {j:"spine", m:"כפיפה", en:"Trunk flexion", pl:"s", r:"rev", c:"כשהרגליים מקובעות"},
      {j:"lumbar", m:"הגדלת הלורדוזה", en:"Increased lumbar lordosis", r:"rev", p:"שריר המותן (Psoas)", c:"כשהרגליים מקובעות: מושך את החוליות לפנים"}],
    gmax: [{j:"hip", m:"פשיטה", en:"Extension", pl:"s"},
      {j:"hip", m:"סיבוב חיצוני", en:"External rotation", pl:"t"},
      {j:"pelvis", m:"הטיה לאחור", en:"Posterior pelvic tilt", r:"rev", c:"כשהרגליים מקובעות"}],
    gmed: [{j:"hip", m:"הרחקה", en:"Abduction", pl:"f"},
      {j:"hip", m:"סיבוב פנימי", en:"Internal rotation", pl:"t", p:"סיבים קדמיים בלבד"},
      {j:"pelvis", m:"ייצוב: מניעת צניחה לצד הנגדי", en:"Pelvic stabilization", r:"rev", c:"בנשיאת משקל על רגל אחת; חולשה גורמת להטיית הגוף לצד השריר החלש"}],
    tfl: [{j:"hip", m:"הרחקה", en:"Abduction", pl:"f"},
      {j:"hip", m:"כפיפה", en:"Flexion", pl:"s"},
      {j:"hip", m:"סיבוב פנימי", en:"Internal rotation", pl:"t"},
      {j:"knee", m:"פשיטה", en:"Extension", pl:"s", r:"as"}],
    add: [{j:"hip", m:"קירוב", en:"Adduction", pl:"f", p:"כל השרירים"},
      {j:"hip", m:"כפיפה", en:"Flexion", pl:"s", r:"as", p:"השרירים שיוצאים מהחיק", c:"כשהירך במצב פשיטה"},
      {j:"hip", m:"פשיטה", en:"Extension", pl:"s", r:"as", p:"השריר שיוצא מהשת", c:"כשהירך במצב כפיפה"},
      {j:"knee", m:"כפיפה", en:"Flexion", pl:"s", r:"as", p:"השריר שנאחז בשוקה"},
      {j:"knee", m:"סיבוב פנימי", en:"Internal rotation", pl:"t", r:"as", p:"השריר שנאחז בשוקה", c:"לפי יחידה 3, סיבוב בברך רק כשהיא כפופה"}],
    ham: [{j:"hip", m:"פשיטה", en:"Extension", pl:"s", p:"כל השרירים"},
      {j:"knee", m:"כפיפה", en:"Flexion", pl:"s", p:"כל השרירים"},
      {j:"pelvis", m:"הטיה לאחור", en:"Posterior pelvic tilt", r:"as", p:"כל השרירים"},
      {j:"knee", m:"סיבוב", en:"Rotation", pl:"t", r:"note", c:"כשהברך כפופה; המצגת לא מפרטת כיוון"}],
    quad: [{j:"knee", m:"פשיטה", en:"Extension", pl:"s", p:"כל הראשים"},
      {j:"hip", m:"כפיפה", en:"Flexion", pl:"s", p:"ראש ישר (Rectus femoris) בלבד"},
      {j:"pelvis", m:"הטיה לפנים", en:"Anterior pelvic tilt", r:"rev", p:"ראש ישר (Rectus femoris) בלבד", c:"כשהרגליים מקובעות"}],
    sart: [{j:"hip", m:"כפיפה", en:"Flexion", pl:"s"},
      {j:"hip", m:"סיבוב חיצוני", en:"Lateral rotation", pl:"t"},
      {j:"hip", m:"הרחקה", en:"Abduction", pl:"f"},
      {j:"knee", m:"כפיפה", en:"Flexion", pl:"s"},
      {j:"knee", m:"סיבוב פנימי", en:"Internal rotation", pl:"t", c:"כשהברך כפופה"},
      {j:"pelvis", m:"הטיה לפנים (APT)", en:"Anterior pelvic tilt", r:"rev", c:"כשהרגליים מקובעות"}],
    gast: [{j:"knee", m:"כפיפה", en:"Flexion", pl:"s"},
      {j:"ankle", m:"כפיפה כפית", en:"Plantar flexion", pl:"s"}],
    sol: [{j:"ankle", m:"כפיפה כפית", en:"Plantar flexion", pl:"s", c:"פועל רק על הקרסול"}],
    tib: [{j:"ankle", m:"כפיפה גבית", en:"Dorsiflexion", pl:"s"},
      {j:"ankle", m:"אינוורסיה", en:"Inversion", pl:"t", c:"ביחידה 3 תחת המישור האופקי; יש ספרות שמשייכת אותה לחזיתי"}]
  };
  MORDER.forEach(function(id){ MU[id].mv = MV[id] || []; });
  /* Muscles marked "enrichment, not for the exam" in the admin page (unit 5 topics, cached by nav.js in localStorage
     "runners.xt"): they stay clickable, with a tag, but the "test yourself" rounds skip them. */
  function xtLoad(m){ var o = {}; try { m = m || JSON.parse(localStorage.getItem("runners.xt") || "{}"); ((m && m["/science/anatomy/unit5/"]) || []).forEach(function(id){ o[id] = 1; }); } catch(e) {} return o; }
  var XT = xtLoad();
  /* and muscles the lecturer emphasised ("runners.et"): a tag only */
  function etLoad(m){ var o = {}; try { m = m || JSON.parse(localStorage.getItem("runners.et") || "{}"); ((m && m["/science/anatomy/unit5/"]) || []).forEach(function(id){ o[id] = 1; }); } catch(e) {} return o; }
  var EM = etLoad();
  document.addEventListener("runners:xt", function(e){ XT = xtLoad(e.detail && e.detail.xt); EM = etLoad(e.detail && e.detail.et); });
  /* The 3D view lives in /3d/: skeleton3d.js (three.js + viewer) and anatomy3d.bin (BodyParts3D, simplified). */
  var D3 = "/3d/", D3V = "5";
  /* Latin/English terms inside Hebrew text: isolate them so the parentheses don't flip. */
  function lt(t){ return t.replace(/([A-Za-z][A-Za-z0-9 .\-–]*[A-Za-z0-9])/g, '<bdi dir="ltr">$1</bdi>'); }

  /* Faint body outline (arm + trunk/leg), person's right side; mirrored. */
  var SKIN = "M104,140 C88,136 76,150 76,176 C75,206 75,236 71,262 C65,292 63,330 67,368 L101,368 C103,330 105,296 105,264 C106,234 108,204 108,174 Z"
    + "M150,98 L140,98 C141,113 138,124 132,130 C123,134 113,136 104,140 L108,174 C102,198 100,216 102,238 C104,258 106,274 104,292 C99,308 95,332 95,358 C95,384 99,412 103,442 C106,472 111,496 113,514 C109,542 109,582 115,614 L119,648 L117,664 L147,664 C146,646 147,620 149,590 C150,560 149,530 148,504 C148,470 149,430 150,380 Z";

  /* One muscle: its paths (pairs, person's right + mirrored left) plus optional fibre/tendon lines. */
  function mg(id, inner, side){
    var m = MU[id];
    return '<g class="mu' + (m.deep ? " deep" : "") + '" data-m="' + id + '" tabindex="0" role="button" aria-label="' + m.he + '">' + inner + '</g>';
  }
  function mp(d){ return pair(d); }
  function fib(d){ return '<path class="mu-fib" d="' + d + '"/><path class="mu-fib" d="' + d + '"' + M + '/>'; }
  /* One side only: r = person's right (viewer's left in the front view). */
  function one(d, mirror){ return '<path d="' + d + '"' + (mirror ? M : '') + '/>'; }

  var BANDS2D = {};
  function musclesFront(){
    var s = "";
    /* deep layer */
    s += mg("psoas", mp("M141,250 C137,270 135,298 135,322 C135,342 132,358 129,374 L122,374 C122,352 124,330 127,310 C129,288 133,268 137,250 Z")
      + mp("M110,308 C118,301 128,304 133,312 L131,348 C125,356 123,362 125,372 L120,370 C116,352 110,332 110,308 Z") + fib("M137,262 L128,368") + fib("M116,314 L124,366"));
    var io = "M104,248 C102,270 104,298 108,318 C118,313 127,306 133,300 L133,252 C124,247 113,245 104,248 Z";
    s += mg("iobl", one(io) + '<path class="mu-fib" d="M108,312 L130,262 M114,314 L132,276 M106,292 L126,252 M120,312 L133,290"/>');
    s += mg("tabd", one(io, true) + '<path class="mu-fib" d="M104,262 L133,262 M104,276 L133,276 M105,290 L133,290 M107,304 L133,304" transform="matrix(-1 0 0 1 300 0)"/>');
    /* superficial layer */
    s += mg("serr", mp("M110,204 L100,210 L106,216 L99,223 L106,229 L100,237 L107,243 L102,251 L110,256 L116,246 L113,232 L115,218 Z") + fib("M101,212 L113,218 M100,225 L113,230 M101,238 L114,242"));
    s += mg("lat", mp("M101,178 C96,202 96,232 101,262 L105,258 C102,236 102,206 105,182 Z"));
    s += mg("rect", mp("M148.4,231 L133,233 C131,262 132,300 136,330 C138,342 141,350 145,357 L148.4,357 Z") + fib("M133.5,256 L148.4,255 M133,280 L148.4,280 M134,304 L148.4,305"));
    s += mg("eobl", mp("M112,226 C104,238 100,258 102,278 C102,292 104,306 106,318 C113,318 121,311 127,303 L132,299 C131,280 131,258 132,237 C126,233 118,229 112,226 Z") + fib("M106,244 L128,292 M103,262 L122,302 M110,232 L131,270"));
    s += mg("pec", mp("M145,139 L145,222 C134,229 118,225 108,207 C104,197 100,185 98,173 L104,168 C108,160 112,150 116,141 C126,137 136,137 145,139 Z") + fib("M140,150 L106,172 M140,178 L106,180 M138,208 L106,188"));
    s += mg("trap", mp("M141,100 C137,112 125,123 106,131 L118,134 C128,132 137,130 143,128 Z"));
    BANDS2D.front = '<g class="mu-bands" data-for="trap" aria-hidden="true"><g class="bd bd-up">' + mp("M141,100 C137,112 125,123 106,131 L118,134 C128,132 137,130 143,128 Z") + '</g>'
      + '<text class="bd-t" data-part="trap:up" x="128" y="122">עליון</text></g>';
    s += mg("delt", mp("M120,134 C104,130 86,136 82,156 C80,175 84,195 90,208 L96,200 C98,180 104,160 112,150 C116,144 120,140 120,134 Z") + fib("M108,136 L92,198 M96,140 L88,190"));
    s += mg("bic", mp("M104,170 C108,188 106,220 98,244 C96,252 94,258 92,266 L88,266 C86,258 86,250 86,242 C84,220 88,190 98,170 Z") + fib("M96,176 L92,258"));
    s += mg("wflex", mp("M100,266 C104,284 100,322 95,360 L86,362 C84,330 82,300 84,272 C90,268 95,266 100,266 Z") + fib("M94,272 L90,356"));
    s += mg("wext", mp("M83,266 C74,278 68,300 69,330 L73,362 L80,361 C79,330 80,300 85,270 Z"));
    s += mg("gmed", mp("M105,300 C99,310 97,330 99,350 L103,352 C103,334 105,318 109,304 Z"));
    s += mg("tfl", mp("M104,322 C98,338 97,362 101,392 L110,392 C110,370 110,344 110,324 Z") + '<path class="mu-band" d="M105,392 L118,514"/><path class="mu-band" d="M105,392 L118,514"' + M + '/>');
    s += mg("add", mp("M128,372 C136,366 144,362 148.4,366 L148.4,384 C146,410 144,436 140,462 C136,440 128,410 120,386 Z") + fib("M146,370 L138,448 M136,370 L132,420"));
    s += mg("quad", mp("M108,370 C100,400 98,440 106,476 C112,490 120,498 126,501 L126,470 C122,440 118,400 114,372 Z")
      + mp("M114,356 C112,380 116,430 124,470 L126,499 L134,499 L134,470 C134,430 128,390 120,356 Z")
      + mp("M132,442 C142,454 147,474 144,497 L137,501 L133,470 Z") + '<path class="mu-band" d="M133,516 L134,530"/><path class="mu-band" d="M133,516 L134,530"' + M + '/>');
    s += mg("sart", mp("M105,321 L112,325 C120,380 138,440 148,498 L146,528 L140,528 L142,500 C132,446 112,384 104,329 Z"));
    s += mg("gast", mp("M143,534 C151,552 152,582 147,606 L143,605 C145,580 143,556 141,538 Z"));
    s += mg("sol", mp("M145,584 C149,602 147,620 143,632 L141,630 C143,612 143,598 143,588 Z"));
    s += mg("tib", mp("M122,533 C118,562 120,600 128,630 L135,648 L139,646 L133,628 C129,600 129,562 129,533 Z"));
    return s;
  }
  function musclesBack(){
    var s = "";
    /* deep layer */
    s += mg("erect", mp("M148.4,340 L139,336 C133,300 131,260 133,220 C135,180 138,150 142,120 L148.4,118 Z") + fib("M143,130 L142,330 M138,180 L137,320"));
    s += mg("lev", mp("M144,100 L149,102 L147,118 C140,126 134,136 130,146 L126,142 C130,128 136,114 144,100 Z"));
    s += mg("rhom", mp("M148.4,128 L148.4,194 C140,201 132,207 125,213 L129,150 C136,140 143,132 148.4,128 Z") + fib("M148,140 L129,160 M148,158 L128,180 M148,176 L126,200"));
    /* superficial layer */
    s += mg("sol", mp("M120,560 C118,590 122,616 130,634 L138,634 C146,616 148,590 146,566 C142,590 138,602 134,606 C128,600 122,584 120,560 Z"));
    s += mg("gast", mp("M124,512 C115,530 115,562 124,594 L132,603 C132,572 132,540 132,512 Z") + mp("M134,512 C146,526 150,560 142,598 L134,604 C134,572 134,540 134,512 Z")
      + '<path class="mu-band" d="M134,602 L134,656"/><path class="mu-band" d="M134,602 L134,656"' + M + '/>');
    s += mg("ham", mp("M129,398 C120,432 114,470 117,508 L121,527 L127,525 L126,500 C127,462 131,430 136,400 Z") + mp("M136,400 C139,432 143,470 145,500 L145,528 L139,529 L138,502 C135,470 131,432 131,402 Z") + fib("M126,410 L120,500 M138,410 L142,500"));
    s += mg("add", mp("M146,382 C148.4,410 147,440 145,462 L141,458 C142,432 142,406 139,394 Z"));
    s += mg("gmed", mp("M106,306 C114,300 126,300 134,304 L128,328 C120,334 112,346 110,360 L102,356 C98,340 100,320 106,306 Z"));
    s += mg("gmax", mp("M146,312 C148.4,330 148.4,350 146,372 C140,388 128,396 112,398 C104,388 102,372 106,360 C114,344 124,330 136,316 C140,312 144,310 146,312 Z") + fib("M144,330 L112,370 M146,352 L114,388 M140,320 L110,358"));
    s += mg("eobl", mp("M102,250 C99,268 100,288 104,304 L110,300 C108,284 107,266 108,250 Z"));
    s += mg("lat", mp("M148.4,190 L148.4,297 C138,299 124,299 112,303 C106,280 102,250 102,220 C102,200 102,186 104,176 L110,178 C116,194 126,200 134,200 C140,198 144,194 148.4,190 Z") + fib("M146,210 L108,188 M146,240 L106,196 M146,272 L104,206"));
    s += mg("teres", mp("M125,205 C117,197 109,187 103,177 L107,171 C115,179 123,189 131,199 Z"));
    s += mg("wflex", mp("M96,270 C101,300 99,332 93,361 L89,360 C93,332 95,302 93,272 Z"));
    s += mg("wext", mp("M86,266 C77,282 72,310 73,340 L75,362 L89,361 C93,330 95,300 93,270 Z") + fib("M84,276 L80,356"));
    s += mg("tri", mp("M104,166 C112,186 110,220 100,250 L94,266 L86,266 C82,250 80,226 82,206 C84,190 88,176 96,168 Z") + fib("M92,180 L90,258 M100,186 L96,246"));
    s += mg("delt", mp("M104,140 C92,140 82,150 82,166 C82,184 86,198 90,208 L96,200 C98,186 104,172 112,160 C118,152 124,152 128,156 C120,146 112,140 104,140 Z") + fib("M118,150 L92,198 M106,146 L88,188"));
    s += mg("trap", mp("M148.4,96 C146,108 142,120 128,128 C116,134 108,136 102,140 L108,146 C118,150 128,156 134,162 C138,190 142,220 148.4,250 Z") + fib("M146,110 L110,140 M146,170 L130,156 M146,220 L136,170"));
    /* the three parts: C7 to the acromion (upper | middle), T4/T5 to the root of the scapular spine (middle | lower) */
    BANDS2D.back = '<g class="mu-bands" data-for="trap" aria-hidden="true">'
      + '<g class="bd bd-up">' + mp("M148.4,96 C146,108 142,120 128,128 C116,134 108,136 102,140 L104,143 L148.4,128 Z") + '</g>'
      + '<g class="bd bd-mid">' + mp("M148.4,128 L104,143 L108,146 C118,150 128,156 134,162 L148.4,168 Z") + '</g>'
      + '<g class="bd bd-low">' + mp("M148.4,168 L134,162 C138,190 142,220 148.4,250 Z") + '</g>'
      + '<g class="bd-ln">' + mp("M148.4,128 L104,143 M148.4,168 L134,162") + '</g>'
      + '<text class="bd-t" data-part="trap:up" x="140" y="121">עליון</text><text class="bd-t" data-part="trap:mid" x="129" y="151">אמצעי</text><text class="bd-t" data-part="trap:low" x="143" y="200">תחתון</text></g>';
    return s;
  }
  function muscleSvg(back){
    return '<svg class="mu-svg ' + (back ? "mu-back" : "mu-front") + '" viewBox="60 0 180 708" role="group" aria-label="' + (back ? "השרירים במבט מאחור" : "השרירים במבט מלפנים") + '">'
      + '<text class="sk-side" x="66" y="22">' + (back ? "שמאל" : "ימין") + '</text><text class="sk-side" x="234" y="22" text-anchor="end">' + (back ? "ימין" : "שמאל") + '</text>'
      + '<g class="mu-skin">' + pair(SKIN) + '</g><g class="mu-bones" aria-hidden="true">' + bones(back).replace(/ tabindex="0" role="button"/g, "") + '</g>'
      + '<g class="mu-all">' + (back ? musclesBack() : musclesFront()) + '</g>' + (BANDS2D[back ? "back" : "front"] || "") + '</svg>';
  }

  /* ---------- styles ---------- */
  var CSS = ""
    + ".sk{--skf:#F4ECDA;--sks:#A89676;--skh:#D9CBAA;--skl:#C2AD80;margin:6px 0 4px;color:var(--ink)}"
    + ":root[data-theme=dark] .sk{--skf:#D8CDB5;--sks:#7C705A;--skh:#BDB194;--skl:#CDBF9F}"
    + "@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sk{--skf:#D8CDB5;--sks:#7C705A;--skh:#BDB194;--skl:#CDBF9F}}"
    + ".sk-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}"
    + ".sk-bar button{font:700 14.5px var(--body);min-height:40px;padding:6px 14px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer}"
    + ".sk-bar button[aria-pressed=true]{background:var(--navy,var(--accent));border-color:var(--navy,var(--accent));color:#fff}"
    + ".sk-bar button:focus-visible,.sk-bone:focus-visible{outline:3px solid var(--accent);outline-offset:2px}"
    + ".sk-grid{display:grid;grid-template-columns:minmax(0,1fr) 150px;gap:8px;align-items:start}"
    + ".sk-stage{position:relative;background:radial-gradient(70% 60% at 50% 35%,color-mix(in srgb,var(--accent) 8%,transparent),transparent 70%),var(--paper);border:1px solid var(--line);border-radius:16px;padding:6px}"
    + ".sk-front{width:100%;max-width:330px;height:auto;display:block;margin:0 auto;touch-action:manipulation}"
    + ".sk-sideview{width:100%;height:auto;display:block;background:var(--paper);border:1px solid var(--line);border-radius:14px}"
    + ".sk svg path,.sk svg rect,.sk svg ellipse{fill:var(--skf);stroke:var(--sks);transition:fill .15s,stroke .15s}.sk svg path:not(.sk-line):not(.sk-lhit):not(.sk-hit),.sk svg rect,.sk svg ellipse{stroke-width:1.1}"
    + ".sk svg .sk-line{fill:none!important;stroke:var(--skl);stroke-linecap:round}.sk svg text{direction:ltr;unicode-bidi:plaintext}.sk svg .sk-lhit{fill:none!important;stroke:transparent!important;stroke-width:11!important;stroke-linecap:round;pointer-events:stroke}"
    + ".sk svg .sk-spine{stroke-dasharray:6 2;stroke-linecap:butt}"
    + ".sk svg .sk-hole{fill:var(--sks)!important;stroke:none;opacity:.55}"
    + ".sk svg .sk-hit{fill:none!important;stroke:transparent!important;stroke-width:14!important;stroke-linecap:round}"
    + ".sk-bone{cursor:pointer;outline:none}"
    + ".sk-bone:hover path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk-bone:hover rect,.sk-bone:hover ellipse:not(.sk-hole){fill:var(--skh)}"
    + ".sk-bone:hover .sk-line:not(.sk-lhit){stroke:var(--skh)!important}"
    + ".sk-bone.on path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk-bone.on rect,.sk-bone.on ellipse:not(.sk-hole){fill:var(--accent);stroke:color-mix(in srgb,var(--accent) 70%,#000)}"
    + ".sk-bone.on .sk-line:not(.sk-lhit){stroke:var(--accent)!important}"
    + ".sk-bone.ok path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk-bone.ok rect,.sk-bone.ok ellipse:not(.sk-hole){fill:#059669;stroke:#065F46}.sk-bone.ok .sk-line:not(.sk-lhit){stroke:#059669!important}"
    + ".sk-bone.bad path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk-bone.bad rect,.sk-bone.bad ellipse:not(.sk-hole){fill:#DC2626;stroke:#7F1D1D}.sk-bone.bad .sk-line:not(.sk-lhit){stroke:#DC2626!important}"
    + ".sk.groups .bone-only .sk-bone[data-g=ax] path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk.groups .bone-only .sk-bone[data-g=ax] rect,.sk.groups .bone-only .sk-bone[data-g=ax] ellipse:not(.sk-hole){fill:#93B4F5}.sk.groups .bone-only .sk-bone[data-g=ax] .sk-line{stroke:#93B4F5}"
    + ".sk.groups .bone-only .sk-bone[data-g=ap] path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk.groups .bone-only .sk-bone[data-g=ap] rect,.sk.groups .bone-only .sk-bone[data-g=ap] ellipse:not(.sk-hole){fill:#F5C27A}.sk.groups .bone-only .sk-bone[data-g=ap] .sk-line{stroke:#F5C27A}"
    + ".sk-legend{display:none;gap:12px;font-size:13.5px;color:var(--muted);margin-top:6px;justify-content:center}.sk.groups .sk-legend{display:flex}"
    + ".sk-legend i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:middle;margin-inline-end:5px}"
    + ".sk-side{font:700 9px var(--body);fill:var(--muted)}.sk-cap{font:800 12px var(--body);fill:var(--ink)}.sk-dir{font:600 10px var(--body);fill:var(--muted)}.sk-rl{font:800 12px var(--body);fill:var(--ink)}.sk-cv{font:italic 600 10.5px var(--body);fill:var(--muted)}"
    + ".sk svg .sk-guide{fill:none!important;stroke:none!important}.sk svg .sk-fuse{fill:none!important;stroke:var(--sks)!important;stroke-width:.8!important}"
    + ".sk-tip{position:absolute;pointer-events:none;transform:translate(-50%,-125%);display:flex;align-items:center;gap:6px;background:var(--ink);color:var(--paper);font:700 14px var(--body);padding:5px 10px;border-radius:8px;white-space:nowrap;opacity:0;transition:opacity .15s;z-index:3}"
    + ".sk-tip.show{opacity:1}.sk-tip .sk-say{pointer-events:auto}.sk-tip .th{font-weight:600;opacity:.85}"
    + ".sk-say{border:0;background:rgba(255,255,255,.18);color:inherit;border-radius:999px;width:30px;height:30px;display:grid;place-items:center;cursor:pointer;font-size:15px;margin-inline-start:2px}"
    + ".sk-say:hover{background:rgba(255,255,255,.32)}.sk-say:focus-visible{outline:2px solid currentColor;outline-offset:1px}.sk-say.on{animation:skPulse 1s ease-in-out infinite}"
    + "@keyframes skPulse{50%{transform:scale(1.12)}}"
    + ".sk-panel .sk-say{background:var(--accent-soft);color:var(--accent);margin-inline-start:8px;vertical-align:middle}"
    + ".sk-panel{margin-top:10px;border:1px solid var(--line);border-inline-start:4px solid var(--accent);border-radius:14px;background:var(--paper);padding:12px 14px;min-height:96px}"
    + ".sk-panel h4{margin:0;font:800 24px var(--display);color:var(--navy,var(--ink));display:flex;align-items:center;gap:6px;flex-wrap:wrap}.sk-panel .he-sub{font-weight:700;font-size:16px;margin-top:2px}.sk-panel .en{color:var(--muted);font-weight:600;font-size:14px}"
    + ".sk-panel .la{direction:ltr;unicode-bidi:isolate;color:var(--muted);font-weight:600;margin-inline-start:6px;font-size:15px}"
    + ".sk-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}"
    + ".sk-chip{font-size:12.5px;font-weight:700;border-radius:999px;padding:2px 10px;background:var(--accent-soft);color:var(--accent)}"
    + ".sk-chip.ap{background:color-mix(in srgb,#D97706 14%,transparent);color:#B45309}"
    + ".sk-chip.xt{background:#8B5CF6;color:#fff}"
    + ".sk-chip.em{background:#F59E0B;color:#1b1400}"
    + ":root[data-theme=dark] .sk-chip.ap{color:#FBBF24}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sk-chip.ap{color:#FBBF24}}"
    + ".sk-panel p{margin:4px 0 0}.sk-hint{color:var(--muted)}"
    /* movement tags (muscle card): colour = plane, as in planes.js; outline only = assists; dashed = reverse action */
    + ".sk{--mv-s:#2C6AD6;--mv-f:#8549CC;--mv-t:#1C9461}"
    + ":root[data-theme=dark] .sk{--mv-s:#82AAFF;--mv-f:#C29CFF;--mv-t:#5ECC93}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sk{--mv-s:#82AAFF;--mv-f:#C29CFF;--mv-t:#5ECC93}}"
    + ".mv-h{font-weight:800;margin:10px 0 0}.mv-g{margin-top:6px}.mv-gl{font-size:12.5px;font-weight:700;color:var(--muted)}.mv-cs{display:flex;flex-wrap:wrap;gap:5px;margin-top:3px}"
    + ".mv-c{font:700 13.5px var(--body);border-radius:999px;padding:3px 10px;border:1.5px solid var(--pc);background:color-mix(in srgb,var(--pc) 13%,transparent);color:var(--pc);cursor:pointer;line-height:1.35}"
    + ".mv-c.pl-s{--pc:var(--mv-s)}.mv-c.pl-f{--pc:var(--mv-f)}.mv-c.pl-t{--pc:var(--mv-t)}.mv-c.pl-n{--pc:var(--muted)}"
    + ".mv-c.r-as,.mv-c.r-note{background:transparent;font-weight:600}.mv-c.r-rev{border-style:dashed;background:transparent}"
    + ".mv-c small{font-weight:600;font-size:11.5px;opacity:.85}.mv-c[aria-pressed=true]{background:var(--pc);color:var(--paper)}"
    + "span.mv-c{cursor:default}.mv-c:focus-visible{outline:3px solid var(--pc);outline-offset:2px}"
    + ".mv-lg{font-size:12.5px;color:var(--muted);margin-top:8px!important}.mv-lg i{font-style:normal;font-weight:800}"
    /* the parts of a muscle (trapezius): bands on the model, and a list in the card */
    + ".mu-bands{display:none;pointer-events:none}.sk.pt-on .mu-bands{display:inline}"
    + ".sk .mu-bands .bd path{stroke:none;transition:opacity .15s}.sk .mu-bands .bd-up path{fill:#F0806E}.sk .mu-bands .bd-mid path{fill:#D93A26}.sk .mu-bands .bd-low path{fill:#9B1C10}"
    + ".sk .mu-bands .bd-ln path{fill:none;stroke:#fff;stroke-width:1.3px!important}"
    + ".sk.pt-f-up .mu-bands .bd:not(.bd-up) path,.sk.pt-f-mid .mu-bands .bd:not(.bd-mid) path,.sk.pt-f-low .mu-bands .bd:not(.bd-low) path{opacity:.25}"
    + ".bd-t{font:800 7px var(--body);fill:#fff;stroke:rgba(40,10,5,.7);stroke-width:1.8px;paint-order:stroke;text-anchor:middle;pointer-events:auto;cursor:pointer;direction:rtl}"
    + ".pt-list{display:grid;gap:6px;margin-top:6px}.pt-b{display:grid;grid-template-columns:auto 1fr;gap:2px 8px;align-items:center;text-align:start;font:inherit;font-size:14px;"
    + "border:1.5px solid var(--line);background:var(--paper);color:var(--ink);border-radius:12px;padding:7px 10px;cursor:pointer}"
    + ".pt-b i{width:14px;height:14px;border-radius:50%;grid-row:span 2}.pt-b b{font-weight:800}.pt-b span{grid-column:2;font-size:13px;color:var(--muted)}"
    + ".pt-b[aria-pressed=true]{border-color:var(--pc);background:color-mix(in srgb,var(--pc) 12%,transparent)}.pt-b:focus-visible{outline:3px solid var(--pc);outline-offset:2px}"
    + ".pt-up{--pc:#E5634F}.pt-mid{--pc:#D93A26}.pt-low{--pc:#9B1C10}.pt-up i{background:#F0806E}.pt-mid i{background:#D93A26}.pt-low i{background:#9B1C10}"
    + ".mv-cnd{font-size:14px;margin-top:8px!important;padding:5px 9px;border-radius:8px;background:var(--accent-soft)}"
    + ".sk-q{font:800 19px var(--display);margin:0 0 4px}.sk-q b{color:var(--accent)}"
    + ".sk-score{font-variant-numeric:tabular-nums;color:var(--muted);font-weight:700}"
    + ".sk-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}"
    + ".sk-list button small{font-weight:400;color:var(--muted);margin-inline-start:6px;font-size:12px}.sk-list button.on small{color:#fff}.sk-list button{font:600 13.5px var(--body);padding:5px 10px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer;min-height:34px}"
    + ".sk-list button.on{background:var(--accent);border-color:var(--accent);color:#fff}"
    + ".sk-again{font:700 15px var(--body);color:#fff;background:var(--accent);border:0;border-radius:999px;padding:8px 18px;cursor:pointer}"
    + ".sk-quizonly{display:none}.sk.quiz .sk-quizonly{display:inline-flex}.sk.quiz .sk-list{display:none}"
    + ".sk{--muf:#C95A4B;--mus:#7A2A22;--muh:#DE7A6A;--skin:color-mix(in srgb,#EDB894 30%,var(--paper));--skins:color-mix(in srgb,#C99474 55%,var(--paper))}"
    + ":root[data-theme=dark] .sk{--muf:#C0594B;--mus:#3B120E;--muh:#D9786A}@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .sk{--muf:#C0594B;--mus:#3B120E;--muh:#D9786A}}"
    + ".sk-sys{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden;margin-bottom:10px}.sk-sys button{font:800 15.5px var(--body);min-height:44px;padding:6px 20px;border:0;background:var(--paper);color:var(--ink);cursor:pointer}"
    + ".sk-sys button[aria-pressed=true]{background:var(--accent);color:#fff}.sk-sys button:focus-visible,.sk-seg button:focus-visible,.mu:focus-visible{outline:3px solid var(--accent);outline-offset:2px}"
    + ".sk-seg{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden}.sk-bar .sk-seg button{border:0;border-radius:0;min-height:38px}"
    + ".sk-bar .sk-seg button[aria-pressed=true]{background:color-mix(in srgb,var(--accent) 16%,var(--paper));color:var(--accent);border-color:transparent}"
    + ".sk.sys-bone .mu-only,.sk.sys-mus .bone-only{display:none!important}.mu-quizonly{display:none!important}.sk.quiz .mu-quizonly{display:inline-flex!important}"
    + ".mu-svg{width:100%;max-width:330px;height:auto;display:block;margin:0 auto;touch-action:manipulation}.sk.view-front .mu-back,.sk.view-back .mu-front{display:none}"
    + ".sk.layer-1 .mu.deep,.sk.layer-2 .mu:not(.deep){display:none}"
    + ".sk .mu-skin path{fill:var(--skin);stroke:var(--skins);stroke-width:1}"
    + ".sk .mu-bones{pointer-events:none;opacity:.8}"
    + ".mu{cursor:pointer;outline:none;transition:opacity .2s}.sk .mu path{fill:var(--muf);stroke:var(--mus);stroke-width:.7!important}"
    + ".sk .mu path.mu-fib{fill:none;stroke:var(--mus);stroke-width:.45!important;opacity:.5;pointer-events:none}.sk .mu path.mu-band{fill:none;stroke:#E9D8BF;stroke-width:3.2!important;stroke-linecap:round}"
    + ".sk .mu:hover path:not(.mu-fib):not(.mu-band){fill:var(--muh)}"
    + ".sk.mu-focus .mu:not(.on):not(.ok):not(.bad){opacity:.2}.sk.mu-focus .mu.on,.sk.mu-focus .mu.ok{opacity:.7}"
    + ".sk .mu.on path:not(.mu-fib):not(.mu-band){fill:#E8432D;stroke:#7F1D1D}"
    + ".sk .mu.ok path:not(.mu-fib):not(.mu-band){fill:#059669;stroke:#065F46}.sk .mu.bad path:not(.mu-fib):not(.mu-band){fill:#7C3AED;stroke:#3B0764}"
    + ".sk .mu-svg .sk-bone.mo path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk .mu-svg .sk-bone.mo rect,.sk .mu-svg .sk-bone.mo ellipse:not(.sk-hole){fill:#3B82F6;stroke:#1E3A8A}.sk .mu-svg .sk-bone.mo .sk-line{stroke:#3B82F6!important}"
    + ".sk .mu-svg .sk-bone.mi path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk .mu-svg .sk-bone.mi rect,.sk .mu-svg .sk-bone.mi ellipse:not(.sk-hole){fill:#F59E0B;stroke:#92400E}.sk .mu-svg .sk-bone.mi .sk-line{stroke:#F59E0B!important}"
    + ".sk.mu-focus .mu-bones{opacity:1}"
    + ".mu-legend{display:flex;gap:14px;justify-content:center;font-size:13.5px;color:var(--muted);margin-top:6px}"
    + ".dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-inline-end:5px;vertical-align:middle}.dot.o{background:#3B82F6}.dot.i{background:#F59E0B}"
    + ".mu-dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 12px;margin:8px 0 0}.mu-dl dt{font-weight:800;white-space:nowrap}.mu-dl dd{margin:0}"
    + ".sk-marks .sk-mark{display:none}.sk.lm .sk-marks .sk-mark{display:inline}.sk .lm-only{display:none}.sk.lm .sk-list .lm-only{display:inline-flex}"
    + ".sk svg .sk-mark .m{fill:#fff;stroke:#2563EB;stroke-width:1.8}.sk svg .sk-mark.jt .m{fill:color-mix(in srgb,#0EA5E9 18%,transparent);stroke:#0284C7;stroke-width:1.8;stroke-dasharray:3 1.6}"
    + ".sk svg .sk-mark .h{fill:transparent;stroke:none}.sk svg .sk-mark:hover .m{stroke-width:2.6}"
    + ".sk svg .sk-mark.on .m{fill:var(--accent);stroke:#fff}.sk svg .sk-mark.ok .m{fill:#059669;stroke:#fff;stroke-dasharray:none}.sk svg .sk-mark.bad .m{fill:#DC2626;stroke:#fff;stroke-dasharray:none}"
    + ".sk-chip.mk{background:color-mix(in srgb,#0EA5E9 14%,transparent);color:#0369A1}"
    + ".sk .bone-only .sk-bone.par path:not(.sk-hit):not(.sk-hole):not(.sk-lhit),.sk .bone-only .sk-bone.par rect,.sk .bone-only .sk-bone.par ellipse:not(.sk-hole){fill:color-mix(in srgb,var(--accent) 30%,var(--skf));stroke:var(--accent)}.sk .bone-only .sk-bone.par .sk-line:not(.sk-lhit){stroke:color-mix(in srgb,var(--accent) 55%,var(--skl))!important}"
    + ".sk-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}.sk-top .sk-sys{margin-bottom:0}"
    + ".sk3d-stage{display:none!important;padding:0!important;overflow:hidden}.sk.d3 .sk3d-stage{display:block!important}.sk.d3 .sk-grid,.sk.d3 .mu-stage,.sk.d3 .view-seg{display:none!important}"
    + ".sk3d-view{height:min(74vh,700px);min-height:420px}@media (max-width:520px){.sk3d-view{height:62vh;min-height:380px}}.sk3d-canvas{display:block;width:100%;height:100%;cursor:grab;touch-action:none}.sk3d-canvas:active{cursor:grabbing}"
    + ".sk3d-bar{position:absolute;top:10px;inset-inline-start:10px;display:flex;gap:6px;z-index:2}.sk3d-bar button{font:700 13px var(--body);min-height:32px;padding:4px 11px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--paper) 88%,transparent);color:var(--ink);cursor:pointer}"
    + ".sk3d-msg{position:absolute;inset:0;display:grid;place-items:center;margin:0;padding:24px;text-align:center;color:var(--muted);font-weight:700}.sk3d-msg[hidden]{display:none}"
    + ".sk3d-help{display:none;margin:6px 0 0;text-align:center;color:var(--muted);font-size:13.5px}.sk.d3 .sk3d-help{display:block}"
    + ".sk-clear{display:none;position:absolute;bottom:10px;left:50%;transform:translateX(-50%);z-index:4;font:800 14px var(--body);min-height:38px;padding:6px 16px;border-radius:999px;border:0;background:var(--ink);color:var(--paper);box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer;white-space:nowrap}"
    + ".sk.has-sel:not(.quiz) .sk-clear{display:inline-flex;align-items:center;gap:6px}.sk-clear:focus-visible,.sk-clear-p:focus-visible{outline:3px solid var(--accent);outline-offset:2px}"
    + ".sk-clear-row{margin:10px 0 0!important}.sk-clear-p{font:700 14px var(--body);min-height:36px;padding:5px 14px;border-radius:999px;border:1px solid var(--line);background:var(--paper);color:var(--ink);cursor:pointer}"
    + ".sk-tip.side{transform:none}.sk-tip.side::after{content:\"\";position:absolute;width:0;height:0;border:6px solid transparent}"
    + ".sk-tip.at-r::after{right:100%;top:var(--ax,50%);margin-top:-6px;border-right-color:var(--ink)}.sk-tip.at-l::after{left:100%;top:var(--ax,50%);margin-top:-6px;border-left-color:var(--ink)}"
    + ".sk-tip.at-t::after{top:100%;left:var(--ax,50%);margin-left:-6px;border-top-color:var(--ink)}.sk-tip.at-b::after{bottom:100%;left:var(--ax,50%);margin-left:-6px;border-bottom-color:var(--ink)}"
    + "@media (max-width:520px){.sk-grid{grid-template-columns:minmax(0,1fr) 118px}.sk-panel h4{font-size:20px}}";

  /* ---------- reading names aloud (Web Speech API) ---------- */
  var canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  /* Voices load asynchronously (notably on iPhone): keep a cached list and refresh it when it changes. */
  var VOICES = [];
  function loadVoices(){ try { var v = speechSynthesis.getVoices(); if (v && v.length) VOICES = v; } catch (e) {} }
  function voice(prefixes){
    if (!VOICES.length) loadVoices();
    for (var i = 0; i < prefixes.length; i++) for (var j = 0; j < VOICES.length; j++) {
      var l = (VOICES[j].lang || "").toLowerCase().replace("_", "-");
      if (l.indexOf(prefixes[i]) === 0) return VOICES[j];
    }
    return null;
  }
  if (canSpeak) { loadVoices(); try { speechSynthesis.addEventListener("voiceschanged", loadVoices); } catch (e) { speechSynthesis.onvoiceschanged = loadVoices; } }
  /* The foreign term shown in the bubble and read aloud: the one in the slide's parentheses, else the course/English term. */
  function term(b){ var t = (b.pr.match(/\(([A-Za-z][^)]*)\)/) || [])[1] || b.en.replace(/ \(.*\)$/, ""); return t.replace(/[\u0590-\u05FF()]/g, "").trim() || b.la; }
  function say(id, btn, text){
    if (!canSpeak) return;
    speechSynthesis.cancel();
    /* Read the term shown in the bubble (as in the presentation) with an English voice; never Hebrew. */
    var u1 = new SpeechSynthesisUtterance(text || term(B[id])), v1 = voice(["en-us", "en-gb", "en"]);
    u1.lang = v1 ? v1.lang : "en-US"; if (v1) { try { u1.voice = v1; } catch (e) {} }
    u1.rate = .85;
    var q = [u1];
    if (btn) { btn.classList.add("on"); q[q.length - 1].onend = q[q.length - 1].onerror = function(){ btn.classList.remove("on"); }; }
    q.forEach(function(u){ speechSynthesis.speak(u); });
  }

  /* ---------- behaviour ---------- */
  function init(root){
    if (root.dataset.init) return; root.dataset.init = "1";
    if (!document.getElementById("skCss")) { var st = document.createElement("style"); st.id = "skCss"; st.textContent = CSS; document.head.appendChild(st); }
    root.className = "sk sys-bone view-front layer-1";
    root.innerHTML = '<div class="sk-top"><div class="sk-sys" role="toolbar" aria-label="מה מציגים">'
      + '<button type="button" data-sys="bone" aria-pressed="true">🦴 שלד</button>'
      + '<button type="button" data-sys="mus" aria-pressed="false">💪 שרירים</button></div>'
      + '<div class="sk-sys" role="toolbar" aria-label="סוג התצוגה"><button type="button" data-dim="2" aria-pressed="true">2D</button>'
      + '<button type="button" data-dim="3" aria-pressed="false">🧊 3D</button></div></div>'
      + '<div class="sk-bar" role="toolbar" aria-label="מצב הסימולטור">'
      + '<button type="button" data-mode="explore" aria-pressed="true">🔍 חקירה</button>'
      + '<button type="button" data-mode="quiz" aria-pressed="false">🎯 בחן את עצמך</button>'
      + '<button type="button" class="bone-only" data-groups aria-pressed="false">צבע לפי שלד הציר / הגפיים</button>'
      + '<button type="button" class="bone-only" data-lm aria-pressed="false">📍 נקודות ומפרקים</button>'
      + '<button type="button" class="sk-quizonly" data-skip>דלג</button></div>'
      + '<div class="sk-bar mu-only" role="toolbar" aria-label="תצוגת השרירים">'
      + '<span class="sk-seg view-seg"><button type="button" data-view="front" aria-pressed="true">מלפנים</button><button type="button" data-view="back" aria-pressed="false">מאחור</button></span>'
      + '<span class="sk-seg"><button type="button" data-layer="1" aria-pressed="true">שכבה שטחית</button><button type="button" data-layer="2" aria-pressed="false">שכבה עמוקה</button></span>'
      + '<span class="sk-seg mu-quizonly"><button type="button" data-qt="name" aria-pressed="true">לפי שם</button><button type="button" data-qt="clue" aria-pressed="false">לפי תיאור</button></span></div>'
      + '<div class="sk-stage sk3d-stage"><div class="sk3d-view"></div><div class="sk3d-bar" role="toolbar" aria-label="זווית מבט">'
      + '<button type="button" data-cam="front">מלפנים</button><button type="button" data-cam="back">מאחור</button><button type="button" data-cam="side">מהצד</button></div>'
      + '<p class="sk3d-msg" hidden></p><div class="sk-tip"></div><button type="button" class="sk-clear" data-clear>✕ ביטול הבחירה</button></div>'
      + '<p class="sk3d-help">גוררים כדי לסובב, צובטים או גוללים כדי להגדיל, וגוררים בשתי אצבעות (או עם הלחצן הימני) כדי להזיז.</p>'
      + '<div class="bone-only"><div class="sk-grid"><div class="sk-stage">' + front() + '<div class="sk-tip"></div><button type="button" class="sk-clear" data-clear>✕ ביטול הבחירה</button></div>' + side() + '</div>'
      + '<div class="sk-legend"><span><i style="background:#93B4F5"></i>שלד הציר</span><span><i style="background:#F5C27A"></i>שלד הגפיים</span></div></div>'
      + '<div class="mu-only"><div class="sk-stage mu-stage">' + muscleSvg(false) + muscleSvg(true) + '<div class="sk-tip"></div><button type="button" class="sk-clear" data-clear>✕ ביטול הבחירה</button></div>'
      + '<div class="mu-legend"><span><i class="dot o"></i>מוצא (Origin)</span><span><i class="dot i"></i>אחיזה (Insertion)</span></div></div>'
      + '<div class="sk-panel" aria-live="polite"></div>'
      + '<div class="sk-list bone-only" aria-label="רשימת העצמות">' + ORDER.map(function(id){ return '<button type="button" data-pick="' + id + '">' + B[id].pr + '</button>'; }).join("")
      + LMORDER.map(function(id){ return '<button type="button" class="lm-only" data-pick="' + id + '">' + B[id].pr + '</button>'; }).join("") + '</div>'
      + '<div class="sk-list mu-only" aria-label="רשימת השרירים">' + MORDER.map(function(id){ return '<button type="button" data-mpick="' + id + '">' + MU[id].he + '<small lang="en">' + MU[id].en + '</small></button>'; }).join("") + '</div>';
    buildVerts(root);
    var panel = root.querySelector(".sk-panel"), stages = root.querySelectorAll(".sk-stage:not(.sk3d-stage)"), tips = root.querySelectorAll(".sk-tip");
    root.querySelectorAll(".sk-bone:not(.sk-mark)").forEach(function(el){ el.setAttribute("data-g", B[el.dataset.b].g === AX ? "ax" : "ap"); });
    var sys = "bone", mode = "explore", view = "front", layer = 1, qt = "name", quiz = null, timer = 0;
    /* 3D view (loaded on demand from /3d/): st3 mirrors the highlights of the 2D drawing. */
    var d3 = false, v3 = null, st3 = {}, loading3 = false, stage3 = root.querySelector(".sk3d-stage"), msg3 = root.querySelector(".sk3d-msg"), tip3 = stage3.querySelector(".sk-tip");
    function sync(){ if (v3) v3.setState(st3); }
    /* The next quiz question comes after a pause; switching mode or system cancels it. */
    function later(ms){ clearTimeout(timer); timer = setTimeout(newQ, ms); }
    function S(){ return sys === "mus" ? MU : B; }
    function deck(){ return sys === "mus" ? MORDER.filter(function(id){ return !XT[id]; }) : root.classList.contains("lm") ? ORDER.concat(LMORDER) : ORDER; }
    function nm(id){ return sys === "mus" ? MU[id].he : B[id].pr; }

    /* ----- highlighting ----- */
    function mark(id, cls){
      var sel = sys === "mus" ? ".mu" : ".bone-only .sk-bone", key = sys === "mus" ? "data-m" : "data-b";
      root.querySelectorAll(sel + "." + cls).forEach(function(e){ e.classList.remove(cls); });
      if (id) root.querySelectorAll(sel + "[" + key + '="' + id + '"]').forEach(function(e){ e.classList.add(cls); });
      st3[cls] = id || null; sync();
    }
    /* A landmark or joint lights up the bone(s) it belongs to. */
    function parts(id){
      root.querySelectorAll(".bone-only .sk-bone.par").forEach(function(e){ e.classList.remove("par"); });
      if (id && B[id] && B[id].of) B[id].of.forEach(function(b){ root.querySelectorAll('.bone-only .sk-bone[data-b="' + b + '"]').forEach(function(e){ e.classList.add("par"); }); });
      st3.par = id && B[id] && B[id].of ? B[id].of : []; sync();
    }
    function clearAll(){ root.classList.remove("has-sel"); ["on","ok","bad"].forEach(function(c){ mark(null, c); }); attach(null); parts(null); tips.forEach(function(t){ t.classList.remove("show"); }); }
    /* Light up the origin (blue) and insertion (orange) bones of a muscle; the other muscles fade. */
    function attach(id){
      root.classList.toggle("mu-focus", !!id);
      var hasP = !!(id && MU[id].parts);
      root.classList.toggle("pt-on", hasP); partSel = null;
      ["up", "mid", "low"].forEach(function(x){ root.classList.remove("pt-f-" + x); });
      st3.band = hasP ? {id: id, part: null} : null;
      bonesFor(id ? MU[id].ob : [], id ? MU[id].ib : []);
    }
    function bonesFor(ob, ib){
      root.querySelectorAll(".mu-svg .sk-bone.mo,.mu-svg .sk-bone.mi").forEach(function(e){ e.classList.remove("mo", "mi"); });
      st3.mo = ob; st3.mi = ib; sync();
      ob.forEach(function(b){ root.querySelectorAll('.mu-svg .sk-bone[data-b="' + b + '"]').forEach(function(e){ e.classList.add("mo"); }); });
      ib.forEach(function(b){ root.querySelectorAll('.mu-svg .sk-bone[data-b="' + b + '"]').forEach(function(e){ e.classList.add("mi"); }); });
    }
    function setView(v){ view = v; root.classList.toggle("view-front", v === "front"); root.classList.toggle("view-back", v === "back");
      root.querySelectorAll("[data-view]").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.view === v)); }); }
    function setLayer(l){ layer = l; root.classList.toggle("layer-1", l === 1); root.classList.toggle("layer-2", l === 2);
      root.querySelectorAll("[data-layer]").forEach(function(b){ b.setAttribute("aria-pressed", String(+b.dataset.layer === l)); }); if (v3) v3.setLayer(l); }
    /* Make a muscle visible: switch to its layer, and to the other view if it isn't drawn in this one. */
    function reveal(id){
      var l = MU[id].deep ? 2 : 1; if (layer !== l) setLayer(l);
      if (!root.querySelector(".mu-" + view + ' .mu[data-m="' + id + '"]')) setView(view === "front" ? "back" : "front");
    }
    function face(id){ if (d3 && v3) v3.face(id); }

    /* ----- panel and bubble ----- */
    function sayBtn(id){ return canSpeak ? '<button type="button" class="sk-say" data-say="' + id + '" aria-label="הקראת השם ' + tterm(id) + '" title="הקראה">🔊</button>' : ''; }
    function tterm(id){ return MU[id] && sys === "mus" ? MU[id].en : term(B[id]); }
    /* Movement tags: grouped by the part of the muscle and the joint, in the order of the presentation.
       A tag with a plane plays the movement (planes.js, loaded on the first click); a tag with a condition shows it. */
    /* A muscle in parts (the trapezius): one button for each part, which lights it up on the model with its origin and insertion. */
    function partsHtml(id){
      var ps = MU[id].parts; if (!ps) return "";
      return '<p class="mv-h">' + (ps.length === 3 ? "שלושה חלקים" : ps.length + " חלקים") + '</p><div class="pt-list">' + ps.map(function(q){
        return '<button type="button" class="pt-b pt-' + q.k + '" data-part="' + id + ':' + q.k + '" aria-pressed="' + String(partSel === q.k) + '">'
          + '<i aria-hidden="true"></i><b>' + q.he + ' <bdi dir="ltr" style="font-weight:600;font-size:12.5px">' + q.en + '</bdi></b>'
          + '<span>מוצא: ' + lt(q.o) + ' · אחיזה: ' + lt(q.i) + '</span></button>';
      }).join("") + '</div>';
    }
    var partSel = null;
    function setPart(id, k){
      partSel = k; var ps = MU[id] && MU[id].parts, q = ps && k ? ps.filter(function(x){ return x.k === k; })[0] : null;
      ["up", "mid", "low"].forEach(function(x){ root.classList.toggle("pt-f-" + x, !!q && x === k); });
      root.querySelectorAll("[data-part]").forEach(function(b){ if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(!!q && b.dataset.part === id + ":" + k)); });
      bonesFor(q ? q.ob : MU[id].ob, q ? q.ib : MU[id].ib);
      st3.band = {id: id, part: q ? k : null}; sync();
    }
    function moves(id){
      var gs = [], by = {};
      MU[id].mv.forEach(function(e, n){ var k = (e.p || "") + "|" + e.j; if (!by[k]) { by[k] = []; gs.push({p: e.p, j: e.j, l: by[k]}); } by[k].push(n); });
      return '<p class="mv-h">תנועות</p>' + gs.map(function(g){
        return '<div class="mv-g"><div class="mv-gl">' + lt([g.p, JN[g.j]].filter(Boolean).join(" · ")) + '</div><div class="mv-cs">' + g.l.map(function(n){
          var e = MU[id].mv[n], play = e.pl && e.r !== "fn", cls = "mv-c pl-" + (e.pl || "n") + (e.r ? " r-" + e.r : "");
          var txt = (e.r === "rev" ? "↺ " : play ? "▶ " : "") + e.m + (e.r && e.r !== "rev" ? ' <small>· ' + ROLE[e.r] + '</small>' : e.r === "rev" ? ' <small>· הפוכה</small>' : "");
          var lab = JN[e.j] + ", " + e.m + (e.pl ? ", מישור " + PLN[e.pl] : "") + (e.r ? ", " + ROLE[e.r] : "");
          return play || e.c ? '<button type="button" class="' + cls + '" data-mv="' + id + ':' + n + '" aria-pressed="false" aria-label="' + lab + '">' + txt + '</button>'
            : '<span class="' + cls + '" title="' + lab + '">' + txt + '</span>';
        }).join("") + '</div></div>';
      }).join("") + '<p class="mv-cnd" hidden></p><div class="mv-p"></div>'
        + '<p class="mv-lg">צבע = מישור: <i style="color:var(--mv-s)">חיצי</i> · <i style="color:var(--mv-f)">חזיתי</i> · <i style="color:var(--mv-t)">אופקי</i>. ▶ = לחצו להדגמה. מסגרת בלבד = מסייע, מקווקו = פעולה הפוכה.</p>';
    }
    var PLV = "20261218a", plQ = null;
    function needPlanes(cb){
      if (window.RTPlanes && window.RTPlanes.move) return cb();
      if (plQ) { plQ.push(cb); return; } plQ = [cb];
      var sc = document.createElement("script"); sc.src = "/planes.js?v=" + PLV;
      sc.onload = function(){ var q = plQ; plQ = null; q.forEach(function(f){ f(); }); };
      sc.onerror = function(){ plQ = null; };
      document.head.appendChild(sc);
    }
    function showMove(btn){
      var pr = btn.dataset.mv.split(":"), id = pr[0], e = MU[id].mv[+pr[1]], on = btn.getAttribute("aria-pressed") !== "true";
      var box = btn.closest(".sk-panel") || panel, cnd = box.querySelector(".mv-cnd"), pl = box.querySelector(".mv-p");
      box.querySelectorAll("[data-mv]").forEach(function(b){ b.setAttribute("aria-pressed", String(on && b === btn)); });
      var note = [e.p, e.c].filter(Boolean).join(": ");
      var pq = MU[id].parts && e.p ? MU[id].parts.filter(function(x){ return x.p === e.p; })[0] : null;
      if (MU[id].parts) setPart(id, on && pq ? pq.k : null);
      if (!on) { cnd.hidden = true; pl.innerHTML = ""; return; }
      var play = e.pl && e.r !== "fn";
      cnd.hidden = !note || play; cnd.innerHTML = lt(note);
      if (!play) { pl.innerHTML = ""; return; }
      pl.innerHTML = '<p class="sk-hint">טוען הדגמה…</p>';
      needPlanes(function(){
        if (btn.getAttribute("aria-pressed") !== "true" || !document.body.contains(pl)) return;
        if (!window.RTPlanes.move(pl, e.j + ":" + e.en, {title: [e.p, JN[e.j], e.m].filter(Boolean).join(" · "), name: e.m + " (" + e.en + ")",
          note: [e.r ? ROLE[e.r] : "", e.c].filter(Boolean).join(": ")})) pl.innerHTML = "";
      });
    }
    function info(id){
      if (sys === "mus") { var m = MU[id];
        return '<h4 class="la-main"><span>' + m.he + '</span>' + sayBtn(id) + '</h4><div class="he-sub"><span class="en" lang="en" dir="ltr">' + m.en + '</span></div>'
          + '<div class="sk-chips"><span class="sk-chip">' + RG[m.reg] + '</span><span class="sk-chip ap">' + (m.deep ? "שכבה עמוקה" : "שכבה שטחית") + '</span>' + (XT[id] ? '<span class="sk-chip xt">✨ העשרה · לא למבחן</span>' : EM[id] ? '<span class="sk-chip em">🎯 דגש של המרצה</span>' : "") + '</div>'
          + '<dl class="mu-dl"><dt><i class="dot o"></i>מוצא</dt><dd>' + lt(m.o) + '</dd><dt><i class="dot i"></i>אחיזה</dt><dd>' + lt(m.i) + '</dd></dl>' + partsHtml(id) + moves(id);
      }
      var b = B[id];
      return '<h4 class="la-main"><span>' + b.pr + '</span>' + sayBtn(id) + '</h4><div class="he-sub"><span class="en">' + (b.la ? 'בלטינית: <bdi lang="la">' + b.la + '</bdi>' : 'באנגלית: <bdi lang="en">' + b.en + '</bdi>') + '</span></div><div class="sk-chips"><span class="sk-chip ' + (b.g === AP ? "ap" : b.mk ? "mk" : "") + '">' + b.g + '</span>'
        + (b.n ? '<span class="sk-chip">' + b.n + '</span>' : '') + (b.ofTxt ? '<span class="sk-chip">' + b.ofTxt + '</span>' : '') + '</div><p>' + b.fact + '</p>';
    }
    /* 3D: the name label goes beside the part (left or right of it, else above or below), never on top of it,
       with a small arrow toward it; it follows the part while the model is turned. */
    var tipId3 = null, tipObj3 = null, hitObj3 = null;
    function place3(){
      var rc = v3 && tipId3 && v3.rect(tipId3, tipObj3);
      if (!rc) { tip3.classList.remove("show"); return; }
      var tw = tip3.offsetWidth, th = tip3.offsetHeight, g = 12, m = 6, cx = (rc.x0 + rc.x1) / 2, cy = (rc.y0 + rc.y1) / 2, x, y, side;
      var clampY = function(v){ return Math.max(m, Math.min(rc.h - th - m, v)); }, clampX = function(v){ return Math.max(m, Math.min(rc.w - tw - m, v)); };
      var room = { r: rc.w - rc.x1 - g - m, l: rc.x0 - g - m, t: rc.y0 - g - m, b: rc.h - rc.y1 - g - m };
      if (room.r >= tw || room.l >= tw) { side = room.r >= room.l ? "r" : "l"; x = side === "r" ? rc.x1 + g : rc.x0 - g - tw; y = clampY(cy - th / 2); }
      else if (room.t >= th || room.b >= th) { side = room.t >= th ? "t" : "b"; y = side === "t" ? rc.y0 - g - th : rc.y1 + g; x = clampX(cx - tw / 2); }
      else { side = "t"; x = clampX(cx - tw / 2); y = m; }
      tip3.className = "sk-tip side at-" + side + " show"; tip3.style.left = x + "px"; tip3.style.top = y + "px";
      /* point the arrow at the part's centre even when the label was pushed back inside the view */
      tip3.style.setProperty("--ax", (side === "r" || side === "l" ? Math.max(8, Math.min(th - 8, cy - y)) : Math.max(10, Math.min(tw - 10, cx - x))) + "px");
    }
    function showTip(id, ev){
      if (d3) {
        tip3.innerHTML = '<span class="tl" lang="en" dir="ltr">' + tterm(id) + '</span>' + sayBtn(id);
        tipId3 = id; tipObj3 = null; place3(); return;   /* the whole part, both sides: the label stays clear of all of it */
      }
      var stage = d3 ? stage3 : stages[sys === "mus" ? 1 : 0], tip = d3 ? tip3 : root.querySelector((sys === "mus" ? ".mu-stage" : ".bone-only .sk-stage") + " .sk-tip"), r = stage.getBoundingClientRect(), x, y;
      if (ev && ev.clientX) { x = ev.clientX - r.left; y = ev.clientY - r.top; }
      else if (d3) { var sp = v3 && v3.screen(id); if (!sp) { tip.classList.remove("show"); return; } x = sp.x; y = sp.y; }
      else { var bb = sys === "mus" ? root.querySelector(".mu-" + view + ' .mu[data-m="' + id + '"]') : root.querySelector('.sk-front .sk-bone[data-b="' + id + '"]');
        if (!bb) { tip.classList.remove("show"); return; } var q = bb.getBoundingClientRect(); x = q.left + q.width / 2 - r.left; y = q.top - r.top + 6; }
      tip.innerHTML = '<span class="tl" lang="en" dir="ltr">' + tterm(id) + '</span>' + sayBtn(id);
      tip.style.left = Math.max(90, Math.min(r.width - 90, x)) + "px"; tip.style.top = Math.max(34, y) + "px"; tip.classList.add("show");
    }
    function explore(id, ev){
      if (sys === "mus") { reveal(id); attach(id); } else parts(id);
      if (!ev) face(id);
      mark(id, "on"); root.classList.add("has-sel"); panel.innerHTML = info(id) + '<p class="sk-clear-row"><button type="button" class="sk-clear-p" data-clear>✕ ביטול הבחירה</button></p>'; showTip(id, ev);
      root.querySelectorAll(".sk-list button").forEach(function(b){ b.classList.toggle("on", (b.dataset.pick || b.dataset.mpick) === id); });
    }

    /* ----- quiz: each round asks every item exactly once, in random order (a shuffled deck) ----- */
    function score(){ return '<p class="sk-score">ניקוד: ' + quiz.right + ' מתוך ' + quiz.asked + '</p>'; }
    function deal(){
      var d = deck().slice();
      for (var i = d.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = d[i]; d[i] = d[j]; d[j] = t; }
      if (quiz.last && d[d.length - 1] === quiz.last && d.length > 1) { var t2 = d[0]; d[0] = d[d.length - 1]; d[d.length - 1] = t2; }
      quiz.deck = d;
    }
    function question(){
      var n = deck().length, t = quiz.target, prog = '<p class="sk-score">שאלה ' + (n - quiz.deck.length) + ' מתוך ' + n + ' · ניקוד: ' + quiz.right + ' מתוך ' + quiz.asked + '</p>';
      if (sys !== "mus") return '<p class="sk-q">איפה נמצא/ת: <b>' + B[t].pr + '</b>?</p><p class="sk-hint">' + (B[t].mk === "lm" ? 'לוחצים על הנקודה (עיגול מלא) בשלד.' : B[t].mk === "jt" ? 'לוחצים על המפרק (טבעת) בשלד.' : 'לוחצים על העצם בשלד' + (d3 ? '. אפשר לסובב ולהגדיל' : /spine|sacrum|coccyx/.test(t) ? ' (אפשר גם במבט מהצד)' : '') + '.') + '</p>' + prog;
      var hint = '<p class="sk-hint">לוחצים על השריר. ' + (d3 ? 'אפשר לסובב את הגוף ולעבור לשכבה העמוקה.' : 'אפשר להחליף מבט (מלפנים / מאחור) ושכבה (שטחית / עמוקה).') + '</p>';
      if (qt === "name") return '<p class="sk-q">איפה נמצא השריר: <b>' + MU[t].he + '</b>?</p>' + hint + prog;
      return '<p class="sk-q">איזה שריר מתאים לתיאור?</p><dl class="mu-dl"><dt><i class="dot o"></i>מוצא</dt><dd>' + lt(MU[t].o) + '</dd><dt><i class="dot i"></i>אחיזה</dt><dd>' + lt(MU[t].i) + '</dd><dt>פעולה</dt><dd>' + lt(MU[t].a) + '</dd></dl>' + hint + prog;
    }
    function newQ(){
      if (!quiz.deck) deal();
      clearAll();
      if (!quiz.deck.length) {
        panel.innerHTML = '<p class="sk-q">🏁 סיימת סבב: כל ' + deck().length + (sys === "mus" ? ' השרירים!' : root.classList.contains("lm") ? ' הפריטים!' : ' העצמות!') + '</p><p class="sk-score">ניקוד: ' + quiz.right + ' מתוך ' + quiz.asked + ' (נכון בניסיון הראשון)</p>'
          + '<p><button type="button" class="sk-again" data-again>סבב חדש</button></p>';
        return;
      }
      quiz.target = quiz.deck.pop(); quiz.last = quiz.target; quiz.tries = 0;
      panel.innerHTML = question();
    }
    function showAnswer(){ if (sys === "mus") { reveal(quiz.target); attach(quiz.target); } else parts(quiz.target); face(quiz.target); mark(quiz.target, "ok"); }
    function answer(id, ev){
      if (!quiz.target) return;
      if (id === quiz.target) {
        if (quiz.tries === 0) quiz.right++; quiz.asked++;
        mark(null, "bad"); mark(id, "ok"); if (sys === "mus") attach(id); else parts(id); showTip(id, ev);
        panel.innerHTML = '<p class="sk-q">✅ נכון!</p>' + info(id) + score();
        quiz.target = null; later(sys === "mus" ? 3600 : 2300);
      } else {
        quiz.tries++; mark(id, "bad"); showTip(id, ev);
        if (quiz.tries >= 2) {
          quiz.asked++; showAnswer();
          panel.innerHTML = '<p class="sk-q">לא בדיוק. לחצת על <bdi>' + nm(id) + '</bdi>.</p><p>התשובה: <bdi><b>' + nm(quiz.target) + '</b></bdi>, מסומן/ת עכשיו בירוק.</p>' + score();
          quiz.target = null; later(3000);
        } else {
          panel.innerHTML = '<p class="sk-q">זה <bdi>' + nm(id) + '</bdi>. נסו שוב.</p>' + question().replace(/<p class="sk-score">[\s\S]*$/, "") + score();
        }
      }
    }
    function pick(id, ev){ if (mode === "quiz") answer(id, ev); else explore(id, ev); }
    function start(){
      clearTimeout(timer); clearAll(); root.querySelectorAll(".sk-list button").forEach(function(b){ b.classList.remove("on"); });
      if (mode === "quiz") { quiz = {right:0, asked:0, target:null}; newQ(); return; }
      quiz = null;
      panel.innerHTML = sys === "mus"
        ? '<p class="sk-q">לוחצים על שריר כדי לראות את השם שלו</p><p class="sk-hint">מקבלים את המוצא, האחיזה והפעולה, והעצמות שהשריר מחובר אליהן נצבעות: מוצא בכחול ואחיזה בכתום. השרירים העמוקים (כמו הרומבואידים, זוקפי הגב והמותני-כסלי) נמצאים ב"שכבה עמוקה". כדי לבחור שריר אחר לוחצים עליו ישר, או על "✕ ביטול הבחירה".</p>'
        : '<p class="sk-q">לוחצים על עצם כדי לראות את השם שלה</p><p class="sk-hint">אפשר גם לבחור מהרשימה למטה. במצב "בחן את עצמך" מקבלים שם של עצם, וצריך למצוא אותה בשלד.</p>';
    }

    /* ----- 2D / 3D ----- */
    function setDim(on){
      d3 = on; root.classList.toggle("d3", on); tips.forEach(function(t){ t.classList.remove("show"); });
      root.querySelectorAll("[data-dim]").forEach(function(b){ b.setAttribute("aria-pressed", String(b.dataset.dim === (on ? "3" : "2"))); });
      if (mode === "quiz" && quiz && quiz.target) panel.innerHTML = question();
      if (on && !v3) load3d();
      if (v3) { v3.resize(); sync(); if (on && (st3.on || st3.ok)) v3.face(st3.on || st3.ok); }
    }
    function load3d(){
      if (loading3) return; loading3 = true; msg3.textContent = "טוען את המודל התלת-ממדי…"; msg3.hidden = false;
      var go = window.SK3D ? Promise.resolve() : new Promise(function(res, rej){ var sc = document.createElement("script"); sc.src = D3 + "skeleton3d.js?v=" + D3V; sc.onload = res; sc.onerror = rej; document.head.appendChild(sc); });
      go.then(function(){
        return window.SK3D.create(stage3.querySelector(".sk3d-view"), { url: D3 + "anatomy3d.bin?v=" + D3V, muscles: MORDER, deep: MORDER.filter(function(m){ return MU[m].deep; }),
          onView: function(){ if (tip3.classList.contains("show")) place3(); },
          onPart: function(id, k){ if (MU[id] && MU[id].parts) setPart(id, partSel === k ? null : k); },
          onPick: function(id, ev, obj){
            hitObj3 = obj || null;
            if (!id) { tip3.classList.remove("show"); if (mode === "explore" && root.classList.contains("has-sel")) start(); return; }
            if ((sys === "mus") !== !!MU[id] || (sys !== "mus" && !B[id])) return;
            pick(id, ev);
          } });
      }).then(function(v){
        v3 = v; msg3.hidden = true; v3.setSys(sys); v3.setLayer(layer); v3.setGroups(root.classList.contains("groups")); v3.setMarks(root.classList.contains("lm")); sync();
        if (st3.on || st3.ok) v3.face(st3.on || st3.ok);
      }).catch(function(err){
        loading3 = false; if (window.console) console.warn("[skeleton 3D]", err);
        msg3.textContent = "התצוגה התלת-ממדית לא נטענה במכשיר הזה. אפשר להמשיך בתצוגה הרגילה (2D).";
        if (auto3) { auto3 = false; setDim(false); }   /* 3D was only the default: fall back to 2D quietly */
      });
    }
    var LMHELP = '<p class="sk-q">נקודות ומפרקים</p><p class="sk-hint">נקודות ציון על עצמות (עיגול מלא) מסומנות בצד ימין של הגוף, ומפרקים (טבעת: הכתף והירך) בצד שמאל. לוחצים על סימון כדי לראות מה הוא. במצב "בחן את עצמך" הם נכנסים גם לשאלות.</p>';
    root.addEventListener("click", function(e){
      var c = function(s){ return e.target.closest && e.target.closest(s); }, el;
      if ((el = c("[data-say]"))) { e.stopPropagation(); say(el.dataset.say, el, sys === "mus" ? MU[el.dataset.say].en : null); return; }
      if ((el = c("[data-part]"))) { var pp = el.dataset.part.split(":"); setPart(pp[0], partSel === pp[1] ? null : pp[1]); return; }
      if ((el = c("[data-mv]"))) { showMove(el); return; }
      if (c(".mv-p")) return;
      if ((el = c(".mu"))) { pick(el.dataset.m, e); return; }
      if ((el = c(".bone-only .sk-bone"))) { pick(el.dataset.b, el.closest(".sk-sideview") ? null : e); return; }
      if ((el = c("[data-pick]")) || (el = c("[data-mpick]"))) { explore(el.dataset.pick || el.dataset.mpick); return; }
      if (c("[data-clear]")) { if (mode === "explore") start(); return; }
      if (c(".sk-stage:not(.sk3d-stage)") && !c(".sk-tip")) { tips.forEach(function(t){ t.classList.remove("show"); }); if (mode === "explore" && root.classList.contains("has-sel")) start(); }
      if ((el = c("[data-dim]"))) { setDim(el.dataset.dim === "3"); return; }
      if ((el = c("[data-cam]"))) { if (v3) { v3.view(el.dataset.cam); tip3.classList.remove("show"); } return; }
      if ((el = c("[data-sys]"))) { if (el.dataset.sys === sys) return; sys = el.dataset.sys; clearAll();
        root.classList.toggle("sys-bone", sys === "bone"); root.classList.toggle("sys-mus", sys === "mus"); if (v3) v3.setSys(sys);
        root.querySelectorAll("[data-sys]").forEach(function(b){ b.setAttribute("aria-pressed", String(b === el)); }); start(); return; }
      if ((el = c("[data-mode]"))) { mode = el.dataset.mode; root.classList.toggle("quiz", mode === "quiz");
        root.querySelectorAll("[data-mode]").forEach(function(b){ b.setAttribute("aria-pressed", String(b === el)); }); start(); return; }
      if ((el = c("[data-view]"))) { setView(el.dataset.view); return; }
      if ((el = c("[data-layer]"))) { setLayer(+el.dataset.layer); return; }
      if ((el = c("[data-qt]"))) { qt = el.dataset.qt; root.querySelectorAll("[data-qt]").forEach(function(b){ b.setAttribute("aria-pressed", String(b === el)); }); if (mode === "quiz") start(); return; }
      if ((el = c("[data-lm]"))) { var lm = root.classList.toggle("lm"); el.setAttribute("aria-pressed", String(lm)); if (v3) v3.setMarks(lm); if (mode === "quiz") start(); else if (lm) panel.innerHTML = LMHELP; else start(); return; }
      if ((el = c("[data-groups]"))) { var on = root.classList.toggle("groups"); el.setAttribute("aria-pressed", String(on)); if (v3) v3.setGroups(on); return; }
      if (c("[data-again]") && quiz) { quiz.right = 0; quiz.asked = 0; quiz.deck = null; deal(); newQ(); return; }
      if (c("[data-skip]") && quiz && quiz.target) { quiz.asked++; var t = quiz.target; showAnswer(); quiz.target = null;
        panel.innerHTML = '<p class="sk-q"><bdi>' + nm(t) + '</bdi> מסומן/ת בירוק.</p>' + score(); later(2200); }
    });
    root.addEventListener("keydown", function(e){
      if (e.key !== "Enter" && e.key !== " ") return; var t = e.target.classList;
      if (t && t.contains("mu")) { e.preventDefault(); pick(e.target.dataset.m); }
      else if (t && t.contains("sk-bone") && e.target.closest(".bone-only")) { e.preventDefault(); pick(e.target.dataset.b); }
    });
    start();
    /* 3D is the default view (Eliran, 18/12/2026), when the device has WebGL; otherwise 2D, as before. */
    var auto3 = false;
    if (webgl()) { auto3 = true; setDim(true); }
    root.addEventListener("click", function(e){ if (e.target.closest && e.target.closest("[data-dim]")) auto3 = false; }, true);
  }
  function webgl(){ try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch(e) { return false; } }
  function scan(){ var el = document.getElementById("skelSim"); if (el && !el.dataset.init) init(el); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan); else scan();
  new MutationObserver(scan).observe(document.documentElement, {childList:true, subtree:true});
})();
