<?php
/* נוצר אוטומטית (scripts/build_topics.js): תתי-הנושאים בכל פרק, {url: {chapterId: [{id, name}]}}. לא לערוך ידנית. */
return json_decode(<<<'JSON'
{
 "/branch/anatomy/": {
  "bones": [
   {
    "id": "bones~hxdidw",
    "name": "מה תפקיד השלד? 6 תפקידים"
   },
   {
    "id": "bones~ci45en",
    "name": "4 סוגי עצמות"
   },
   {
    "id": "bones~1fsi953",
    "name": "איך בנויה עצם ארוכה?"
   },
   {
    "id": "bones~tpy24n",
    "name": "206 עצמות, בשתי קבוצות"
   },
   {
    "id": "bones~1n9ubk",
    "name": "חגורת האגן"
   },
   {
    "id": "bones~hh0s08",
    "name": "הרגל: 3 חלקים ו-3 מפרקים"
   },
   {
    "id": "bones~1bw0izj",
    "name": "איך הריצה משפיעה על העצמות? חוק וולף"
   }
  ],
  "joints": [
   {
    "id": "joints~1pslunn",
    "name": "מה זה מפרק?"
   },
   {
    "id": "joints~zltpsz",
    "name": "מפרק הירך"
   },
   {
    "id": "joints~ainn2j",
    "name": "מפרק הברך"
   },
   {
    "id": "joints~r8faiw",
    "name": "רצועות הברך"
   },
   {
    "id": "joints~kjx4de",
    "name": "מניסקוסים"
   },
   {
    "id": "joints~1nodxxx",
    "name": "מפרק הקרסול"
   },
   {
    "id": "joints~10e4upi",
    "name": "רצועות הקרסול"
   }
  ],
  "movement": [
   {
    "id": "movement~1cfwvcy",
    "name": "אגוניסט ואנטגוניסט"
   },
   {
    "id": "movement~ffe7y9",
    "name": "3 מישורי תנועה"
   },
   {
    "id": "movement~1v1xhas",
    "name": "3 סוגי כיווץ שריר"
   }
  ],
  "running": [
   {
    "id": "running~zltpsz",
    "name": "מפרק הירך"
   },
   {
    "id": "running~ainn2j",
    "name": "מפרק הברך"
   }
  ]
 },
 "/branch/physiology/": {
  "basics": [
   {
    "id": "basics~1ctj1hi",
    "name": "מה זה בכלל?"
   },
   {
    "id": "basics~9ly9fg",
    "name": "למה מאמן צריך את זה?"
   },
   {
    "id": "basics~axek43",
    "name": "3 המערכות שמשתתפות בריצה"
   },
   {
    "id": "basics~1pqs91q",
    "name": "עבודה, אנרגיה והספק"
   },
   {
    "id": "basics~1r3gz9y",
    "name": "טיפוסי מאמץ"
   },
   {
    "id": "basics~m52vdm",
    "name": "ATP: \"המטבע\" של השריר"
   }
  ],
  "energy": [
   {
    "id": "energy~11xjl7m",
    "name": "3 \"מטענים\" ל-ATP"
   },
   {
    "id": "energy~1iv3jjz",
    "name": "1. מסלול ATP-CP (קראטין פוספט)"
   },
   {
    "id": "energy~15kgi8t",
    "name": "2. גליקוליזה אנאירובית ולקטאט"
   },
   {
    "id": "energy~1xswdfw",
    "name": "3. המסלול האירובי"
   },
   {
    "id": "energy~1ut5ith",
    "name": "שומן במסלול האירובי"
   },
   {
    "id": "energy~1y0346y",
    "name": "שומן או פחמימות? תלוי בעצימות"
   },
   {
    "id": "energy~kbyzlz",
    "name": "מי עובד מתי?"
   },
   {
    "id": "energy~fmgrb0",
    "name": "טבלת סיכום: 3 המסלולים"
   }
  ],
  "heart": [
   {
    "id": "heart~1x37fz6",
    "name": "3 מדדים של הלב"
   },
   {
    "id": "heart~2jegbr",
    "name": "דופק במנוחה"
   },
   {
    "id": "heart~bch6em",
    "name": "דופק במאמץ מדורג ודופק מרבי"
   },
   {
    "id": "heart~ix6z4g",
    "name": "מה אימון אירובי משנה בלב?"
   },
   {
    "id": "heart~8qly36",
    "name": "הדופק ככלי לקביעת עצימות"
   },
   {
    "id": "heart~1ug3h74",
    "name": "למה זה משנה? משה ודוד"
   },
   {
    "id": "heart~l8v7rb",
    "name": "נוסחת קרבונן, שלב אחר שלב"
   },
   {
    "id": "heart~jlka1f",
    "name": "מחשבון: התרגיל מהמצגת"
   }
  ],
  "fibers": [
   {
    "id": "fibers~1ue1x4e",
    "name": "היחידה המוטורית"
   },
   {
    "id": "fibers~1pdv5h4",
    "name": "חוק \"הכול או לא כלום\""
   },
   {
    "id": "fibers~vjin7b",
    "name": "2 סוגי סיבים"
   },
   {
    "id": "fibers~p1vot2",
    "name": "כמה מכל סוג?"
   },
   {
    "id": "fibers~1p0j9b8",
    "name": "מה ריצה ארוכה עושה לסיבים?"
   }
  ],
  "vo2": [
   {
    "id": "vo2~177rrwh",
    "name": "מה זה צח״מ?"
   },
   {
    "id": "vo2~xl2dji",
    "name": "איך מודדים? מבדק מדורג במעבדה"
   },
   {
    "id": "vo2~1ebas2i",
    "name": "הצח״מ בודק 3 מערכות בבת אחת"
   },
   {
    "id": "vo2~sz85xp",
    "name": "כמה זמן אפשר להחזיק צח״מ?"
   },
   {
    "id": "vo2~1k0rzek",
    "name": "שתי נוסחאות לחישוב"
   },
   {
    "id": "vo2~2jfd2c",
    "name": "ערכים של צח״מ"
   }
  ],
  "lactate": [
   {
    "id": "lactate~257fzq",
    "name": "סף לקטאט"
   },
   {
    "id": "lactate~1j9gdk9",
    "name": "עקומות של רצים שונים"
   },
   {
    "id": "lactate~17uoaxz",
    "name": "יעילות מכאנית Running Economy"
   },
   {
    "id": "lactate~18ha0rn",
    "name": "מה משפיע על היעילות?"
   },
   {
    "id": "lactate~a4k9wk",
    "name": "\"מצב יציב\" Steady state"
   },
   {
    "id": "lactate~1jghqrw",
    "name": "4 תחומי העצימות Intensity Domains"
   }
  ],
  "together": [
   {
    "id": "together~1hk2hty",
    "name": "3 הגורמים, ואיך הם מתחברים"
   },
   {
    "id": "together~dsxg4k",
    "name": "מה זה אומר אצל רצי מרתון עילית?"
   },
   {
    "id": "together~khq1rs",
    "name": "איך משפרים כל גורם"
   },
   {
    "id": "together~16leirw",
    "name": "צח״מ"
   },
   {
    "id": "together~257fzq",
    "name": "סף לקטאט"
   },
   {
    "id": "together~1tf109k",
    "name": "יעילות מכאנית"
   },
   {
    "id": "together~eq2hwi",
    "name": "שני המנבאים הכי טובים"
   },
   {
    "id": "together~19y5f7e",
    "name": "מה כל מקצה דורש"
   }
  ]
 },
 "/branch/training/": {
  "factors": [
   {
    "id": "factors~1ndszs1",
    "name": "4 גורמי ההישג"
   },
   {
    "id": "factors~114s0y9",
    "name": "איך הם בנויים: פירמידה"
   },
   {
    "id": "factors~d0tckb",
    "name": "בריצות ארוכות"
   },
   {
    "id": "factors~34bu40",
    "name": "כמה כל גורם משפיע?"
   }
  ],
  "fitness": [
   {
    "id": "fitness~mutx54",
    "name": "מושגי יסוד"
   },
   {
    "id": "fitness~1bncxhg",
    "name": "3 מרכיבי היסוד"
   },
   {
    "id": "fitness~1kjlbw",
    "name": "סבולת"
   },
   {
    "id": "fitness~i1o6se",
    "name": "כוח"
   },
   {
    "id": "fitness~14dcds1",
    "name": "מהירות"
   },
   {
    "id": "fitness~1ydhgm0",
    "name": "גמישות"
   },
   {
    "id": "fitness~2cof0k",
    "name": "מרכיבים נוספים"
   },
   {
    "id": "fitness~9faxfq",
    "name": "במובן הצר ובמובן הרחב"
   },
   {
    "id": "fitness~1u7vo2g",
    "name": "כושר כללי וכושר ייחודי"
   }
  ],
  "triangle": [
   {
    "id": "triangle~u6d4h3",
    "name": "משולש הכושר הגופני"
   },
   {
    "id": "triangle~1h8cmw7",
    "name": "המשולש של פרייל לענפי הסבולת"
   },
   {
    "id": "triangle~9c58j3",
    "name": "6 היכולות, ואיך מאמנים אותן (לפי פרייל)"
   },
   {
    "id": "triangle~rq7pd4",
    "name": "מה חשוב לדעת על כל יכולת"
   },
   {
    "id": "triangle~9adl9t",
    "name": "סיכום: משולש פרייל ומגדל העצימות"
   }
  ],
  "principles": [
   {
    "id": "principles~1fcackj",
    "name": "מה משפיע על היכולת הגופנית?"
   },
   {
    "id": "principles~32n2b4",
    "name": "4 משתני האימון"
   },
   {
    "id": "principles~1n6fova",
    "name": "9 עקרונות האימון"
   },
   {
    "id": "principles~phvjuc",
    "name": "פיצוי יסף, שלב אחר שלב"
   }
  ],
  "planning": [
   {
    "id": "planning~j7w0xg",
    "name": "שכבות התכנון"
   },
   {
    "id": "planning~hcg5oc",
    "name": "יחידת האימון"
   },
   {
    "id": "planning~z59jwh",
    "name": "מבנים אפשריים ליחידת אימון"
   },
   {
    "id": "planning~gom0y8",
    "name": "דרישות בתכנון יחידת אימון"
   }
  ],
  "warmup": [
   {
    "id": "warmup~1boxflq",
    "name": "מה זה החימום?"
   },
   {
    "id": "warmup~5lhpvu",
    "name": "4 מטרות החימום"
   },
   {
    "id": "warmup~1cdnda9",
    "name": "1. איך החימום משפר את הביצוע"
   },
   {
    "id": "warmup~12ibjt0",
    "name": "אנרגיה מהר יותר"
   },
   {
    "id": "warmup~mdbm8d",
    "name": "שריר חזק ומהיר יותר"
   },
   {
    "id": "warmup~1trtuy0",
    "name": "2–4. פציעות, לב, ראש"
   },
   {
    "id": "warmup~svnt8b",
    "name": "איך מתחממים"
   }
  ],
  "intensity": [
   {
    "id": "intensity~j1qbwg",
    "name": "תזכורת קצרה"
   },
   {
    "id": "intensity~u6syqx",
    "name": "משתני האימון באימוני סבולת"
   },
   {
    "id": "intensity~6z23vl",
    "name": "3 דרכים למדוד עצימות"
   },
   {
    "id": "intensity~1w2zkk2",
    "name": "1. רמת לקטאט בדם"
   },
   {
    "id": "intensity~zhuqon",
    "name": "2. סולם בורג RPE – Rating of Perceived Exertion"
   },
   {
    "id": "intensity~897qih",
    "name": "3. דופק"
   },
   {
    "id": "intensity~wcjs59",
    "name": "הכול ביחד: מד עצימות משולב"
   }
  ],
  "zones": [
   {
    "id": "zones~1ya3qy",
    "name": "6 אזורי האימון"
   },
   {
    "id": "zones~1rkhq5o",
    "name": "כמה זמן בכל זון?"
   },
   {
    "id": "zones~1buo6x9",
    "name": "המחקר מאוניברסיטת מדריד"
   },
   {
    "id": "zones~16yqsa6",
    "name": "החלוקה לפי אורך התחרות"
   },
   {
    "id": "zones~apj5dl",
    "name": "איך מוצאים את הזונים: טסט 30 דקות"
   },
   {
    "id": "zones~1mkwzba",
    "name": "סיכום חזותי: טסט 30 דקות"
   },
   {
    "id": "zones~1xcqwnb",
    "name": "מחשבון זונים לפי טסט 30 דקות"
   }
  ],
  "continuous": [
   {
    "id": "continuous~19z7l05",
    "name": "3 שיטות לפיתוח סבולת"
   },
   {
    "id": "continuous~l331ep",
    "name": "רצף נרחב (עצימות נמוכה)"
   },
   {
    "id": "continuous~y1tol1",
    "name": "סחף לבבי Cardiac Drift"
   },
   {
    "id": "continuous~iq2xd4",
    "name": "רצף עצים (עצימות גבוהה, \"טמפו\")"
   },
   {
    "id": "continuous~1km9z6e",
    "name": "פרטלק (רצף בקצב משתנה)"
   },
   {
    "id": "continuous~184koko",
    "name": "רצף מתגבר Progression"
   }
  ],
  "intervals": [
   {
    "id": "intervals~1821k0",
    "name": "מה זה אימון הפוגות"
   },
   {
    "id": "intervals~ogc39b",
    "name": "\"הנשק היעיל בארסנל\""
   },
   {
    "id": "intervals~ff4cw5",
    "name": "איך קובעים קצב, יחס ואופי מנוחה"
   },
   {
    "id": "intervals~3bne83",
    "name": "הפוגות נרחב (חזרות ארוכות)"
   },
   {
    "id": "intervals~ihp516",
    "name": "הפוגות עצים (חזרות קצרות)"
   },
   {
    "id": "intervals~1hhktgu",
    "name": "הפוגות נרחב מול הפוגות עצים"
   },
   {
    "id": "intervals~sutdm7",
    "name": "וריאציות באימוני הפוגות"
   },
   {
    "id": "intervals~1g2nf9y",
    "name": "דוגמאות לאימוני הפוגות באצטדיון"
   },
   {
    "id": "intervals~1q67rg1",
    "name": "רמת הלקטאט לפי סוג ההפוגות"
   },
   {
    "id": "intervals~1404s9o",
    "name": "כללים לביצוע אימוני הפוגות"
   }
  ],
  "repetitions": [
   {
    "id": "repetitions~d3sdab",
    "name": "שיטת החזרות"
   },
   {
    "id": "repetitions~1inemfm",
    "name": "מבנה יחידת האימון: החלק המרכזי (לפי פרייל, 2010)"
   },
   {
    "id": "repetitions~n4yt4b",
    "name": "איזו שיטה מפתחת איזה מרכיב כושר (לפי פרייל)"
   },
   {
    "id": "repetitions~tvtyrr",
    "name": "ההיררכיה של שיטות האימון"
   }
  ],
  "technique": [
   {
    "id": "technique~mrbz41",
    "name": "קצת על הריצה"
   },
   {
    "id": "technique~drfjrs",
    "name": "ממה בנויה מהירות הריצה?"
   },
   {
    "id": "technique~13lgdq8",
    "name": "4 הגורמים הקריטיים בטכניקת הריצה"
   },
   {
    "id": "technique~md7mck",
    "name": "1. יציבת ריצה (מנח גוף)"
   },
   {
    "id": "technique~2iar2k",
    "name": "2. קצב צעדים (Cadence)"
   },
   {
    "id": "technique~1ggilya",
    "name": "למה קצב צעדים גבוה עוזר?"
   },
   {
    "id": "technique~qfr0ql",
    "name": "שני מחקרים: מה קורה כשמשנים את הקצב ב-10%?"
   },
   {
    "id": "technique~113l6yj",
    "name": "3. העתק אנכי"
   },
   {
    "id": "technique~19c3y0",
    "name": "4. נקודת מפגש הרגל בקרקע"
   },
   {
    "id": "technique~pdsswr",
    "name": "למה זה חשוב: זמן מגע בקרקע"
   },
   {
    "id": "technique~10qikiv",
    "name": "לראות את זה בעיניים"
   },
   {
    "id": "technique~p3mlt3",
    "name": "טכניקת ריצה ויעילות מכאנית"
   },
   {
    "id": "technique~tqxpzq",
    "name": "המקרה של פולה ראדקליף"
   },
   {
    "id": "technique~1kx8hkn",
    "name": "האם מאמנים יכולים לזהות יעילות מהצד?"
   }
  ],
  "drills": [
   {
    "id": "drills~3pm1z4",
    "name": "אז איך משפרים?"
   },
   {
    "id": "drills~9yt87c",
    "name": "מה המטרה של תרגילי הריצה?"
   },
   {
    "id": "drills~dobhj4",
    "name": "8 תרגילי הריצה"
   },
   {
    "id": "drills~d95vun",
    "name": "סרטונים"
   },
   {
    "id": "drills~bm0265",
    "name": "יישום תרגילי הריצה באימון"
   },
   {
    "id": "drills~tvyh2y",
    "name": "המינון"
   },
   {
    "id": "drills~1e3ck70",
    "name": "איך מגוונים"
   },
   {
    "id": "drills~1go4upr",
    "name": "לקריאה נוספת"
   }
  ]
 },
 "/branch/planning/": {
  "unit": [
   {
    "id": "unit~m6mytf",
    "name": "ממה בנויה תוכנית אימונים"
   },
   {
    "id": "unit~eu3mnr",
    "name": "הגדרות"
   },
   {
    "id": "unit~134lybo",
    "name": "1. צורת ארגון יחידת האימון"
   },
   {
    "id": "unit~19zcr5w",
    "name": "2. המטלות האימוניות"
   },
   {
    "id": "unit~he4si9",
    "name": "3. העומס האימוני"
   }
  ],
  "structure": [
   {
    "id": "structure~1anpow",
    "name": "שלושה חלקים"
   },
   {
    "id": "structure~1uvvpmy",
    "name": "החלק המכין"
   },
   {
    "id": "structure~f0xblx",
    "name": "החלק המרכזי"
   },
   {
    "id": "structure~1fsg3ie",
    "name": "מה מאמנים לפני מה בחלק המרכזי?"
   },
   {
    "id": "structure~o44qvp",
    "name": "שילוב כמה יכולות באותו אימון: מה הולך עם מה?"
   },
   {
    "id": "structure~tvc72t",
    "name": "החלק המסיים"
   },
   {
    "id": "structure~1n2o6m6",
    "name": "אימוני מפתח Key workouts"
   },
   {
    "id": "structure~1nfymmu",
    "name": "איך כותבים יחידת אימון"
   }
  ],
  "micro": [
   {
    "id": "micro~1ej1aad",
    "name": "מה זה מחזור שבועי"
   },
   {
    "id": "micro~pozlgy",
    "name": "סוגי המחזורים השבועיים (לפי איסורין ופרייל)"
   },
   {
    "id": "micro~k4raxm",
    "name": "הגליות במחזור השבועי"
   },
   {
    "id": "micro~1u9qla9",
    "name": "מחזור שבועי להתאוששות"
   },
   {
    "id": "micro~i0nie8",
    "name": "אילו מרכיבי כושר מאמנים בכל תקופה"
   },
   {
    "id": "micro~w5u9uy",
    "name": "אז איך מתכננים מחזור שבועי?"
   },
   {
    "id": "micro~chf51u",
    "name": "דוגמה: שבוע בתקופת בסיס 3 (רץ מתחיל, 10 ק״מ)"
   },
   {
    "id": "micro~g73uje",
    "name": "הרחבה: השבוע של רצי העילית"
   }
  ],
  "meso": [
   {
    "id": "meso~al0ium",
    "name": "מה זה מחזור חודשי (מחזור ביניים)"
   },
   {
    "id": "meso~1t6e54t",
    "name": "עקרונות התכנון"
   },
   {
    "id": "meso~2waqei",
    "name": "5 דרכים להעלות עומס: דוגמאות"
   },
   {
    "id": "meso~ci6v30",
    "name": "1. משך: מרחק הריצה הארוכה"
   },
   {
    "id": "meso~j1f2ww",
    "name": "2. משך: כמות החזרות"
   },
   {
    "id": "meso~uvyyli",
    "name": "3. משך: אורך כל חזרה"
   },
   {
    "id": "meso~9z0h9i",
    "name": "4. עצימות: קצב הריצה באימון ההפוגות"
   },
   {
    "id": "meso~12i9usv",
    "name": "5. תדירות (דחיסות): קיצור המנוחה בין החזרות"
   },
   {
    "id": "meso~kemorr",
    "name": "עקרונות להעלאת עומס לכל מרכיב כושר"
   },
   {
    "id": "meso~1i6pri8",
    "name": "דוגמאות לחודש אימונים"
   },
   {
    "id": "meso~171r2m5",
    "name": "בסיס 3, רץ מתחיל, 10 ק״מ"
   },
   {
    "id": "meso~1d9tsqo",
    "name": "הכנה לחצי מרתון ראשון (50 דק׳ ב-10 ק״מ), בסיס 2"
   },
   {
    "id": "meso~1djizpb",
    "name": "בסיס 3, ריצת 10 ק״מ"
   }
  ],
  "macro": [
   {
    "id": "macro~j79l8q",
    "name": "מה זה מחזור פסגה"
   },
   {
    "id": "macro~xbwv4k",
    "name": "תקופות האימון בשנה (לפי פרייל, 2009)"
   },
   {
    "id": "macro~v4327i",
    "name": "שלבים בתכנון מחזור פסגה"
   },
   {
    "id": "macro~8bhnwb",
    "name": "דוגמה: 18 שבועות לשיא אישי ב-10 ק״מ"
   },
   {
    "id": "macro~10bn9c9",
    "name": "דוגמה: 20 שבועות מ-0 ל-5 ק״מ"
   }
  ]
 },
 "/branch/methodology/": {
  "intro": [
   {
    "id": "intro~wgqz9a",
    "name": "ההגדרה"
   },
   {
    "id": "intro~1pjb4a0",
    "name": "9 המטלות של המדריך"
   },
   {
    "id": "intro~1tovulf",
    "name": "דוגמה מהמצגת: 3 × 30 מ׳ עקבים לישבן"
   }
  ],
  "principles": [
   {
    "id": "principles~1oqghc4",
    "name": "5 העקרונות הדידקטיים"
   },
   {
    "id": "principles~1xgyrkz",
    "name": "מהסבר לאימון: 3 שלבים"
   },
   {
    "id": "principles~xrpvl2",
    "name": "4 עקרונות הלמידה"
   },
   {
    "id": "principles~e1zwhs",
    "name": "השלבים המתודיים"
   },
   {
    "id": "principles~1dv42l1",
    "name": "התפתחות הסגנון: 3 שלבים בטכניקה"
   }
  ],
  "methods": [
   {
    "id": "methods~1ugofrh",
    "name": "3 שיטות ההדרכה"
   },
   {
    "id": "methods~1jmv821",
    "name": "1. הדגמה"
   },
   {
    "id": "methods~yty0hw",
    "name": "2. הדרכה מילולית"
   },
   {
    "id": "methods~1rri5qf",
    "name": "3. הדרכה ידנית"
   }
  ],
  "coach": [
   {
    "id": "coach~lx8eo5",
    "name": "עמדת המדריך: עקרון שר״ש"
   },
   {
    "id": "coach~1e60sis",
    "name": "טכניקת מסירת המידע"
   },
   {
    "id": "coach~doz8lc",
    "name": "5 נקודות לתפקוד המאמן"
   }
  ],
  "planning": [
   {
    "id": "planning~13nnv4i",
    "name": "נקודות למתודיקת האימון"
   },
   {
    "id": "planning~13m6rd5",
    "name": "8 שאלות לבחינת מערך האימון"
   },
   {
    "id": "planning~1y31n98",
    "name": "לקריאת העשרה"
   }
  ]
 },
 "/branch/nutrition/": {
  "basics": [
   {
    "id": "basics~1l69htm",
    "name": "ההמלצות התזונתיות הכלליות למבוגר"
   },
   {
    "id": "basics~idgnco",
    "name": "צרכי הספורטאי: מה משתנה?"
   },
   {
    "id": "basics~1rdz6kj",
    "name": "כמה אנרגיה? לפי רמת הפעילות"
   },
   {
    "id": "basics~14lzb68",
    "name": "רכיבי התזונה"
   },
   {
    "id": "basics~1su8pbz",
    "name": "סוגי הפחמימות"
   }
  ],
  "carbfuel": [
   {
    "id": "carbfuel~1rzcr37",
    "name": "כמה פחמימות מאוחסנות בגוף?"
   },
   {
    "id": "carbfuel~o8n7xe",
    "name": "היחס בין פחמימות לשומן בזמן מאמץ"
   },
   {
    "id": "carbfuel~k2gusj",
    "name": "העצימות קובעת כמה מהר הגליקוגן נגמר"
   },
   {
    "id": "carbfuel~95pp38",
    "name": "פחמימות בתזונה ← גליקוגן ← סיבולת"
   },
   {
    "id": "carbfuel~1vop275",
    "name": "כמה פחמימות ממלאות את המאגרים?"
   },
   {
    "id": "carbfuel~1k1c4yv",
    "name": "\"פגיעה בקיר\": דלדול מאגרי הגליקוגן"
   }
  ],
  "during": [
   {
    "id": "during~1oake1m",
    "name": "למה לאכול תוך כדי?"
   },
   {
    "id": "during~46w9bk",
    "name": "ההמלצות של יוקנדרופ"
   },
   {
    "id": "during~1kmxnm0",
    "name": "עדכון 2026: לפי עצימות ומשך"
   },
   {
    "id": "during~g6l8nc",
    "name": "למה מעל 90 גרם לשעה רק לאולטרה או לאופניים?"
   },
   {
    "id": "during~13r3a3n",
    "name": "אוכל או מזון טכני?"
   },
   {
    "id": "during~8csqfw",
    "name": "תנאי סביבה"
   }
  ],
  "recovery": [
   {
    "id": "recovery~1qzun7l",
    "name": "כמה זמן לחכות?"
   },
   {
    "id": "recovery~1q7931m",
    "name": "כמה זמן לוקח להתאושש ממרתון?"
   },
   {
    "id": "recovery~rqs69u",
    "name": "אסטרטגיות בסיום האימון"
   },
   {
    "id": "recovery~yvpxqm",
    "name": "דוגמה: לפני ואחרי, לאדם במשקל 70 ק״ג"
   }
  ],
  "loading": [
   {
    "id": "loading~1mu16vj",
    "name": "הפחמימות לפי מסמך העמדה של ה-ACSM"
   },
   {
    "id": "loading~kujqb7",
    "name": "מה זו העמסת פחמימות?"
   },
   {
    "id": "loading~1w9bkb8",
    "name": "הגישה הקלאסית מול הגישות המודרניות"
   },
   {
    "id": "loading~1fniqny",
    "name": "למה כל כך הרבה פחמימות בהעמסה?"
   },
   {
    "id": "loading~103f54q",
    "name": "אסטרטגיות בפחמימות לפי ה-ACSM"
   }
  ],
  "protein": [
   {
    "id": "protein~1310u0d",
    "name": "חלבונים: אבני הבניין של הגוף"
   },
   {
    "id": "protein~9589po",
    "name": "חומצות אמינו: שתי קבוצות"
   },
   {
    "id": "protein~1v4piu",
    "name": "למה חלבון, ולמה אצל רץ?"
   },
   {
    "id": "protein~65qcix",
    "name": "כמה חלבון במנה אחת?"
   },
   {
    "id": "protein~1jc7ksq",
    "name": "אז האם המחקרים על \"מנת ההגשה\" נכונים?"
   },
   {
    "id": "protein~12g9kou",
    "name": "כמה ביום? הנתונים על רצים"
   },
   {
    "id": "protein~vbp0xh",
    "name": "הסקירה החדשה ביותר: חלבון לספורטאי סיבולת (2025)"
   }
  ],
  "protiming": [
   {
    "id": "protiming~1a8l8lv",
    "name": "פירמידת החשיבות"
   },
   {
    "id": "protiming~sd4olp",
    "name": "לפני האימון"
   },
   {
    "id": "protiming~2szdzt",
    "name": "במהלך הפעילות?"
   },
   {
    "id": "protiming~1kjlib6",
    "name": "מייד אחרי הפעילות: \"חלון הזדמנויות\"?"
   },
   {
    "id": "protiming~131veie",
    "name": "12 השעות שאחרי האימון: איך לחלק?"
   },
   {
    "id": "protiming~1j91am7",
    "name": "חלבון לפני השינה?"
   },
   {
    "id": "protiming~1d076kq",
    "name": "רק 10%–13% מהחלבון מגיע לשריר!"
   }
  ],
  "proquality": [
   {
    "id": "proquality~1h63egl",
    "name": "האם כל החלבונים איכותיים?"
   },
   {
    "id": "proquality~18gq6eq",
    "name": "חומצות אמינו חיוניות, לאוצין, ליזין ומתיונין"
   },
   {
    "id": "proquality~13ppkxk",
    "name": "מה אפשר לעשות עם חלבון צמחי?"
   },
   {
    "id": "proquality~10bxhpo",
    "name": "כמויות חלבון רצויות: לפי מה?"
   },
   {
    "id": "proquality~110ogbi",
    "name": "מקורות חלבון"
   },
   {
    "id": "proquality~15p6zg",
    "name": "כמה חלבון יש במזונות השונים?"
   }
  ],
  "fat": [
   {
    "id": "fat~6tpcol",
    "name": "מה הם שומנים (Lipids)?"
   },
   {
    "id": "fat~6aqmvo",
    "name": "6 התפקידים של השומנים בגוף"
   },
   {
    "id": "fat~13yl1dp",
    "name": "השומנים כמקור אנרגיה: דוגמה"
   },
   {
    "id": "fat~f8h07q",
    "name": "שומן ומאמץ: כמה לאכול?"
   }
  ],
  "fluids": [
   {
    "id": "fluids~17e2xyx",
    "name": "אב המזון הכי חשוב: מים!"
   },
   {
    "id": "fluids~1ffhc4c",
    "name": "התייבשות וירידה ביכולת הגופנית"
   },
   {
    "id": "fluids~30gmut",
    "name": "האם שתיתי מספיק? טבלת צבע השתן"
   },
   {
    "id": "fluids~l77bd7",
    "name": "מיום נכון (החזרת נוזלים אחרי מאמץ)"
   },
   {
    "id": "fluids~1d420fx",
    "name": "למה הידרציה חשובה?"
   },
   {
    "id": "fluids~vvlx8j",
    "name": "בסביבה חמה: נוזלים, פחמימות ואלקטרוליטים"
   }
  ],
  "around": [
   {
    "id": "around~ckwczj",
    "name": "מה אוכלים אחרי? דוגמאות"
   },
   {
    "id": "around~qkqnl",
    "name": "איך מונעים בעיות עיכול בזמן מאמץ?"
   }
  ],
  "supps": [
   {
    "id": "supps~4su70t",
    "name": "פירמידת תזונת הספורט"
   },
   {
    "id": "supps~r5kagz",
    "name": "משקאות ספורט (איזוטוניים) וג׳לים"
   },
   {
    "id": "supps~9ofzll",
    "name": "קפאין ופעילות ארוכה"
   },
   {
    "id": "supps~1det37m",
    "name": "מלחים"
   },
   {
    "id": "supps~gzbb4d",
    "name": "מגנזיום?"
   },
   {
    "id": "supps~1me23c6",
    "name": "ברזל"
   }
  ]
 },
 "/branch/strength/": {
  "overview": [
   {
    "id": "overview~5nbwnb",
    "name": "מה יש במפגש"
   },
   {
    "id": "overview~10uzwfu",
    "name": "הטבלה המלאה"
   }
  ],
  "legs": [
   {
    "id": "legs~56fqa2",
    "name": "סקוואט עם משקל גוףBodyweight squat"
   },
   {
    "id": "legs~qk1muy",
    "name": "מכרעיםLunges"
   },
   {
    "id": "legs~6275ky",
    "name": "עליות מדרגהStep-up"
   }
  ],
  "hip": [
   {
    "id": "hip~vqd0n9",
    "name": "גשר אחוריGlute bridge"
   },
   {
    "id": "hip~1ua2w8s",
    "name": "דדליפטDeadlift · Hip hinge"
   }
  ],
  "calf": [
   {
    "id": "calf~eoimd6",
    "name": "עליית בהונותCalf raise"
   }
  ],
  "core": [
   {
    "id": "core~1bhkgqy",
    "name": "פלאנק / \"בננה\"Plank"
   },
   {
    "id": "core~plpytw",
    "name": "פלאנק צידיSide plank"
   },
   {
    "id": "core~r2ml4z",
    "name": "Hollow hold"
   }
  ]
 },
 "/science/anatomy/unit1/": {
  "cell": [
   {
    "id": "cell~vkctin",
    "name": "מה זו אנטומיה?"
   },
   {
    "id": "cell~1wbuahn",
    "name": "רמות הארגון של הגוף"
   },
   {
    "id": "cell~13cv48x",
    "name": "התא"
   },
   {
    "id": "cell~17oy695",
    "name": "ממה בנוי תא?"
   }
  ],
  "tissues": [
   {
    "id": "tissues~12pcba4",
    "name": "סוגי רקמות"
   },
   {
    "id": "tissues~9vyepi",
    "name": "מה קובע את התכונות של רקמה?"
   },
   {
    "id": "tissues~1f7yre1",
    "name": "רקמת אפיתל"
   },
   {
    "id": "tissues~1uv1r3m",
    "name": "רקמת חיבור"
   },
   {
    "id": "tissues~123lh13",
    "name": "רצועה וגיד"
   },
   {
    "id": "tissues~1rpljvr",
    "name": "איבר הגיד של גולג׳י GTO"
   }
  ],
  "bone": [
   {
    "id": "bone~1tpp8lz",
    "name": "מבנה העצם"
   },
   {
    "id": "bone~1v1itk0",
    "name": "עצם ספוגית לעומת דחוסה"
   },
   {
    "id": "bone~u6v1kh",
    "name": "תאי העצם"
   },
   {
    "id": "bone~6ioz4f",
    "name": "שימור העצם: חוק וולף"
   },
   {
    "id": "bone~elv6np",
    "name": "סחוס Cartilage"
   },
   {
    "id": "bone~10pofxj",
    "name": "מפרק סינוביאלי Synovial Joint"
   },
   {
    "id": "bone~gl0vhi",
    "name": "סיכום רקמות החיבור"
   }
  ]
 },
 "/science/anatomy/unit3/": {
  "skeleton": [
   {
    "id": "skeleton~1j5ht6w",
    "name": "🦴 סימולטור שלד ושרירים"
   },
   {
    "id": "skeleton~jc4znz",
    "name": "שתי חלוקות"
   },
   {
    "id": "skeleton~bk5hlk",
    "name": "חיבור לאנטומיה בקורס הענפי"
   }
  ],
  "spine": [
   {
    "id": "spine~168xsud",
    "name": "עמוד השדרה"
   },
   {
    "id": "spine~19jakx8",
    "name": "הקשתות"
   },
   {
    "id": "spine~i2giud",
    "name": "החוליה Vertebra"
   },
   {
    "id": "spine~18u3sba",
    "name": "הדיסק הבין-חולייתי Discus intervertebralis"
   },
   {
    "id": "spine~19hexcb",
    "name": "הצלעות ועצם החזה (סטרנום)"
   }
  ],
  "jointtypes": [
   {
    "id": "jointtypes~m840k0",
    "name": "הצורה קובעת את התנועה"
   }
  ],
  "limbjoints": [
   {
    "id": "limbjoints~1ibpxdz",
    "name": "גפיים עליונות"
   },
   {
    "id": "limbjoints~1m7vl10",
    "name": "מפרק הכתף Shoulder joint"
   },
   {
    "id": "limbjoints~1xpbrca",
    "name": "מפרק המרפק Elbow joint"
   },
   {
    "id": "limbjoints~13mxgmb",
    "name": "מפרקי היד Hand joints"
   },
   {
    "id": "limbjoints~14e7y29",
    "name": "גפיים תחתונות"
   },
   {
    "id": "limbjoints~g2aetg",
    "name": "האגן ומפרקיו"
   },
   {
    "id": "limbjoints~ta1qfu",
    "name": "מפרק הירך Hip joint"
   },
   {
    "id": "limbjoints~gzt1l2",
    "name": "מפרק הברך Knee joint"
   },
   {
    "id": "limbjoints~1fshwq4",
    "name": "מפרקי כף הרגל Foot joints"
   },
   {
    "id": "limbjoints~17o5sk4",
    "name": "נקודות ציון בעצמות"
   },
   {
    "id": "limbjoints~1mofulg",
    "name": "השכמה Scapula"
   },
   {
    "id": "limbjoints~r57rsr",
    "name": "המרפק Elbow"
   },
   {
    "id": "limbjoints~1mrk04n",
    "name": "הברך Knee"
   }
  ],
  "planes": [
   {
    "id": "planes~1963mnf",
    "name": "עמידה אנטומית"
   },
   {
    "id": "planes~lujqs1",
    "name": "3 המישורים"
   },
   {
    "id": "planes~g1oeb0",
    "name": "מישור חיצי Sagittal"
   },
   {
    "id": "planes~2k1w19",
    "name": "מישור חזיתי Frontal"
   },
   {
    "id": "planes~19vb3kq",
    "name": "מישור אופקי Transverse"
   },
   {
    "id": "planes~1ocs9ti",
    "name": "תנועות מיוחדות"
   }
  ]
 },
 "/science/anatomy/unit4/": {
  "mtypes": [
   {
    "id": "mtypes~1heiubu",
    "name": "שלושה סוגי רקמת שריר"
   },
   {
    "id": "mtypes~c19y78",
    "name": "עוד על שריר הלב"
   },
   {
    "id": "mtypes~3150ep",
    "name": "ממה בנוי שריר השלד?"
   },
   {
    "id": "mtypes~jvpwk4",
    "name": "התפקידים של שרירי השלד"
   },
   {
    "id": "mtypes~19v0lvc",
    "name": "חיבור לריצה"
   }
  ],
  "mstructure": [
   {
    "id": "mstructure~1p6o0om",
    "name": "צורות של שרירים"
   },
   {
    "id": "mstructure~36kh6m",
    "name": "שלוש עטיפות של רקמת חיבור"
   },
   {
    "id": "mstructure~1gnkb3c",
    "name": "מהשריר ועד הסרקומר"
   },
   {
    "id": "mstructure~1k3o1xi",
    "name": "סיב השריר"
   },
   {
    "id": "mstructure~1y96cis",
    "name": "מה יש בסיב שריר?"
   }
  ],
  "contraction": [
   {
    "id": "contraction~119g0rk",
    "name": "הסרקומר"
   },
   {
    "id": "contraction~gy31f0",
    "name": "תיאוריית החלקת הסיבים"
   },
   {
    "id": "contraction~i0p93v",
    "name": "מאיפה מגיעה הפקודה?"
   },
   {
    "id": "contraction~1knlvv4",
    "name": "שלב אחר שלב"
   }
  ],
  "fibers": [
   {
    "id": "fibers~1vs3so1",
    "name": "מולד או נרכש?"
   },
   {
    "id": "fibers~19v0lvc",
    "name": "חיבור לריצה"
   }
  ],
  "blood": [
   {
    "id": "blood~1r8yiyw",
    "name": "הצורך"
   },
   {
    "id": "blood~8k485a",
    "name": "מה קורה לזרימה כשהשריר עובד?"
   },
   {
    "id": "blood~92o9iu",
    "name": "קשר ליחידה 1"
   }
  ],
  "ctypes": [
   {
    "id": "ctypes~dvqqns",
    "name": "שלוש דרכים להתכווץ"
   },
   {
    "id": "ctypes~19v0lvc",
    "name": "חיבור לריצה"
   }
  ]
 },
 "/science/anatomy/unit5/": {
  "terms": [
   {
    "id": "terms~1jkl6qw",
    "name": "איך לומדים את היחידה"
   },
   {
    "id": "terms~1o78uhf",
    "name": "💪 סימולטור שלד ושרירים"
   },
   {
    "id": "terms~vostll",
    "name": "מושגי ייחוס לעמידה אנטומית"
   },
   {
    "id": "terms~m94m1h",
    "name": "נקודות אחיזת השרירים"
   },
   {
    "id": "terms~w2yo90",
    "name": "\"פעולה הפוכה\""
   },
   {
    "id": "terms~16vag6x",
    "name": "מפת השרירים"
   }
  ],
  "girdle": [
   {
    "id": "girdle~mzryjt",
    "name": "תנועות השכמה"
   }
  ],
  "shoulder": [
   {
    "id": "shoulder~1ghlpfi",
    "name": "Rotator cuff: השרירים המסובבים"
   }
  ],
  "trunk": [
   {
    "id": "trunk~1n8b8yg",
    "name": "שרירי הבטן: כללי"
   },
   {
    "id": "trunk~drd0h4",
    "name": "מרובע מותני Quadratus lumborum"
   }
  ],
  "hip": [
   {
    "id": "hip~acd0gs",
    "name": "רצפת האגן"
   },
   {
    "id": "hip~19v0lvc",
    "name": "חיבור לריצה"
   }
  ],
  "leg": [
   {
    "id": "leg~19v0lvc",
    "name": "חיבור לריצה"
   }
  ],
  "drill": [
   {
    "id": "drill~1wmygcf",
    "name": "איך זה עובד"
   }
  ]
 },
 "/science/physiology/unit1/": {
  "intro": [
   {
    "id": "intro~dqihds",
    "name": "פיזיולוגיה ופיזיולוגיה של המאמץ"
   },
   {
    "id": "intro~r889ie",
    "name": "מה הבנת הפיזיולוגיה מאפשרת למאמן?"
   },
   {
    "id": "intro~1to0xe3",
    "name": "מהאטום ועד האדם"
   },
   {
    "id": "intro~1jz8787",
    "name": "ארבעה סוגי רקמות"
   }
  ],
  "cell": [
   {
    "id": "cell~10megz4",
    "name": "מה זה תא?"
   },
   {
    "id": "cell~d3j76y",
    "name": "סוגי תאים"
   },
   {
    "id": "cell~loez2l",
    "name": "תא שריר"
   },
   {
    "id": "cell~v6w916",
    "name": "מבנה התא"
   },
   {
    "id": "cell~1w5u01e",
    "name": "האברונים ותפקידם"
   },
   {
    "id": "cell~ivus76",
    "name": "קרום התא (הממברנה)"
   }
  ],
  "fluids": [
   {
    "id": "fluids~an1f3m",
    "name": "כמה מים יש בגוף?"
   },
   {
    "id": "fluids~f1qwas",
    "name": "מערכות פתוחות"
   },
   {
    "id": "fluids~118cfrp",
    "name": "מעבר נוזלים וגזים דרך קרומים"
   }
  ],
  "homeo": [
   {
    "id": "homeo~xhy9mf",
    "name": "מה זה הומאוסטזיס?"
   },
   {
    "id": "homeo~1uhag9d",
    "name": "שלושת המרכיבים של מערכת הבקרה"
   },
   {
    "id": "homeo~y92s5r",
    "name": "מעגל הבקרה"
   },
   {
    "id": "homeo~1xm7ln5",
    "name": "דוגמה: רמת הגלוקוז בדם"
   }
  ],
  "thermo": [
   {
    "id": "thermo~ebrz0k",
    "name": "טמפרטורת הגוף"
   },
   {
    "id": "thermo~fmhwdq",
    "name": "דרכי ויסות החום בגוף"
   },
   {
    "id": "thermo~1erp7o7",
    "name": "ההיפותלמוס: מרכז בקרת החום"
   }
  ],
  "adapt": [
   {
    "id": "adapt~1ik5fj2",
    "name": "תהליכי ויסות ותהליכי הסתגלות"
   },
   {
    "id": "adapt~15s691h",
    "name": "תגובות התא לאימון גופני"
   },
   {
    "id": "adapt~tag94h",
    "name": "עומס"
   },
   {
    "id": "adapt~17vxn1o",
    "name": "איזה עומס מביא לשיפור?"
   },
   {
    "id": "adapt~1xrisjx",
    "name": "הסתגלות לאימונים אירוביים"
   }
  ],
  "hyper": [
   {
    "id": "hyper~6k0oji",
    "name": "היפרטרופיה"
   },
   {
    "id": "hyper~162bpxt",
    "name": "כמה מהר זה קורה?"
   },
   {
    "id": "hyper~175rycv",
    "name": "תאי לוויין"
   },
   {
    "id": "hyper~8gdcc9",
    "name": "היפרפלזיה"
   },
   {
    "id": "hyper~5l390r",
    "name": "אטרופיה"
   }
  ]
 },
 "/science/physiology/unit2/": {
  "energy": [
   {
    "id": "energy~te5cri",
    "name": "מהי אנרגיה?"
   },
   {
    "id": "energy~1pza2b9",
    "name": "אספקת אנרגיה בשריר"
   },
   {
    "id": "energy~14o13o0",
    "name": "למה התא צריך אנרגיה?"
   },
   {
    "id": "energy~4yfpbs",
    "name": "הקילו-קלוריה"
   }
  ],
  "balance": [
   {
    "id": "balance~1g7qe0m",
    "name": "קצב חילוף החומרים הבסיסי"
   },
   {
    "id": "balance~1tumurt",
    "name": "מחשבון BMR"
   },
   {
    "id": "balance~1akdk8h",
    "name": "ממה מורכבת ההוצאה היומית?"
   },
   {
    "id": "balance~1agxu2q",
    "name": "העלות הקלורית של רקמות"
   },
   {
    "id": "balance~1tpiz7o",
    "name": "מאזן חיובי ומאזן שלילי"
   }
  ],
  "macro": [
   {
    "id": "macro~vxk51w",
    "name": "מה זה מטבוליזם?"
   },
   {
    "id": "macro~6e389d",
    "name": "קטבוליזם ואנבוליזם"
   },
   {
    "id": "macro~19yrwdi",
    "name": "צימוד תהליכים"
   },
   {
    "id": "macro~f1hbag",
    "name": "שלושת אבות המזון"
   },
   {
    "id": "macro~c7usiv",
    "name": "המסלול של אבות המזון בגוף"
   }
  ],
  "atp": [
   {
    "id": "atp~6bshd",
    "name": "מולקולת ATP"
   },
   {
    "id": "atp~pc0kwo",
    "name": "פירוק מולקולת ATP"
   },
   {
    "id": "atp~1297dbx",
    "name": "מה ATP מניע בתא?"
   },
   {
    "id": "atp~zzxpti",
    "name": "כשהדרישה לאנרגיה עולה"
   },
   {
    "id": "atp~wr3638",
    "name": "שלושת המסלולים"
   }
  ],
  "atpcp": [
   {
    "id": "atpcp~1j70unf",
    "name": "שני שלבים, 10 שניות"
   },
   {
    "id": "atpcp~pizqec",
    "name": "שלב 1: ה-ATP הזמין"
   },
   {
    "id": "atpcp~17x01b7",
    "name": "שלב 2: פירוק מולקולת ה-CP"
   },
   {
    "id": "atpcp~1h2m9gm",
    "name": "מאפייני המסלול"
   }
  ],
  "glyco": [
   {
    "id": "glyco~1ftkke2",
    "name": "התהליך: מגלוקוז ללאקטט"
   },
   {
    "id": "glyco~l2tskz",
    "name": "מתי המסלול הזה דומיננטי?"
   },
   {
    "id": "glyco~1h2m9gm",
    "name": "מאפייני המסלול"
   },
   {
    "id": "glyco~6in7ou",
    "name": "תוצרי הלוואי"
   },
   {
    "id": "glyco~1ynbupu",
    "name": "התפתחות העייפות"
   }
  ],
  "lactate": [
   {
    "id": "lactate~7pq2n6",
    "name": "ריכוז לאקטט בדם"
   },
   {
    "id": "lactate~4z9kr",
    "name": "דרכים להקטין את רמת החומציות בתא"
   },
   {
    "id": "lactate~wjdpza",
    "name": "סף אנאירובי (OBLA)"
   }
  ],
  "aerobic": [
   {
    "id": "aerobic~rspwo8",
    "name": "שלושה שלבים"
   },
   {
    "id": "aerobic~14ppv6i",
    "name": "שלב 1: גליקוליזה"
   },
   {
    "id": "aerobic~jjl2m2",
    "name": "שלב 2: מעגל קרבס"
   },
   {
    "id": "aerobic~pdw17u",
    "name": "שלב 3: שרשרת הנשימה"
   },
   {
    "id": "aerobic~piaimu",
    "name": "סיכום: כמה ATP מגלוקוז אחד?"
   },
   {
    "id": "aerobic~1s3hd73",
    "name": "שילוב שומנים בתהליך האירובי"
   },
   {
    "id": "aerobic~bmr6zs",
    "name": "שילוב חלבונים בתהליך האירובי"
   },
   {
    "id": "aerobic~1hzal2k",
    "name": "מאפייני המסלול האירובי"
   }
  ],
  "fatigue": [
   {
    "id": "fatigue~1achag1",
    "name": "עייפות והתאוששות"
   },
   {
    "id": "fatigue~kz2db5",
    "name": "עייפות מטבולית"
   },
   {
    "id": "fatigue~bd58bx",
    "name": "תשישות"
   },
   {
    "id": "fatigue~1p4gk7h",
    "name": "פיצוי היסף"
   }
  ],
  "kids": [
   {
    "id": "kids~g2ejvh",
    "name": "מסלולים מטבוליים בילדים"
   },
   {
    "id": "kids~17mlzvq",
    "name": "סיכום: מטבע האנרגיה"
   },
   {
    "id": "kids~xuum4k",
    "name": "סיכום: הגליקוליזה והצומת של הפירובט"
   },
   {
    "id": "kids~15yvikp",
    "name": "סיכום: אנאירובי מול אירובי"
   },
   {
    "id": "kids~fk4loe",
    "name": "טבלת הסיכום: שלושת המסלולים"
   }
  ]
 }
}
JSON, true);
