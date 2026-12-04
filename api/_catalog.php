<?php
/* נוצר אוטומטית (catalog.py): כל עמודי הנושא עם הפרקים שלהם. משמש את עמוד הניהול לסימון 'עוד לא נלמד בכיתה'. */
return json_decode(<<<'JSON'
[
 {
  "url": "/branch/anatomy/",
  "course": "branch",
  "title": "האנטומיה של הריצה",
  "chapters": [
   {
    "id": "bones",
    "title": "עצמות השלד"
   },
   {
    "id": "joints",
    "title": "מפרקי הגוף"
   },
   {
    "id": "movement",
    "title": "איך מתארים תנועה"
   },
   {
    "id": "muscles",
    "title": "השרירים העיקריים"
   },
   {
    "id": "running",
    "title": "בואו ננתח ריצה"
   }
  ]
 },
 {
  "url": "/branch/physiology/",
  "course": "branch",
  "title": "הפיזיולוגיה של הריצה",
  "chapters": [
   {
    "id": "basics",
    "title": "יסודות: גוף, עבודה ואנרגיה"
   },
   {
    "id": "energy",
    "title": "שלושת מסלולי האנרגיה"
   },
   {
    "id": "heart",
    "title": "הלב והדופק"
   },
   {
    "id": "fibers",
    "title": "השרירים מבפנים: יחידות מוטוריות וסיבים"
   },
   {
    "id": "vo2",
    "title": "צריכת חמצן מרבית (צח״מ)"
   },
   {
    "id": "lactate",
    "title": "סף לקטאט, יעילות מכאנית ותחומי עצימות"
   },
   {
    "id": "together",
    "title": "מחברים הכול: מה קובע ביצוע ואיך משפרים"
   }
  ]
 },
 {
  "url": "/branch/training/",
  "course": "branch",
  "title": "עקרונות תורת האימון",
  "chapters": [
   {
    "id": "factors",
    "title": "גורמי ההישג בספורט"
   },
   {
    "id": "fitness",
    "title": "מרכיבי הכושר הגופני"
   },
   {
    "id": "triangle",
    "title": "משולש הכושר ו-6 היכולות של פרייל"
   },
   {
    "id": "principles",
    "title": "עקרונות האימון"
   },
   {
    "id": "planning",
    "title": "תכנון אימונים ויחידת האימון"
   },
   {
    "id": "warmup",
    "title": "החימום"
   },
   {
    "id": "intensity",
    "title": "הערכת עצימות באימוני סבולת"
   },
   {
    "id": "zones",
    "title": "אזורי אימון (זונים)"
   },
   {
    "id": "continuous",
    "title": "שיטות האימון: אימוני רצף"
   },
   {
    "id": "intervals",
    "title": "אימוני הפוגות (אינטרוולים)"
   },
   {
    "id": "repetitions",
    "title": "שיטת החזרות ובחירת שיטת האימון"
   },
   {
    "id": "technique",
    "title": "טכניקת ריצה"
   },
   {
    "id": "drills",
    "title": "איך משפרים טכניקה: תרגילי ריצה"
   }
  ]
 },
 {
  "url": "/branch/planning/",
  "course": "branch",
  "title": "תכנון אימונים",
  "chapters": [
   {
    "id": "unit",
    "title": "יחידת האימון: ארגון, מטלות ועומס"
   },
   {
    "id": "structure",
    "title": "מבנה יחידת האימון"
   },
   {
    "id": "micro",
    "title": "המחזור השבועי (מיקרוסייקל)"
   },
   {
    "id": "meso",
    "title": "המחזור החודשי (מזוסייקל)"
   },
   {
    "id": "macro",
    "title": "מחזור הפסגה והמחזור השנתי (מאקרוסייקל)"
   }
  ]
 },
 {
  "url": "/branch/methodology/",
  "course": "branch",
  "title": "מתודיקה באימון",
  "chapters": [
   {
    "id": "intro",
    "title": "מהי מתודיקה?"
   },
   {
    "id": "principles",
    "title": "עקרונות דידקטיים ושלבי הלמידה"
   },
   {
    "id": "methods",
    "title": "שיטות הדרכה"
   },
   {
    "id": "coach",
    "title": "המדריך מול הקבוצה"
   },
   {
    "id": "planning",
    "title": "תכנון האימון ובחינת מערך האימון"
   }
  ]
 },
 {
  "url": "/branch/nutrition/",
  "course": "branch",
  "title": "תזונה לרצים",
  "chapters": [
   {
    "id": "basics",
    "title": "יסודות: מה הגוף צריך?"
   },
   {
    "id": "carbfuel",
    "title": "הפחמימות כמקור אנרגיה"
   },
   {
    "id": "during",
    "title": "פחמימות במהלך הפעילות"
   },
   {
    "id": "recovery",
    "title": "פחמימות אחרי האימון"
   },
   {
    "id": "loading",
    "title": "העמסת פחמימות"
   },
   {
    "id": "protein",
    "title": "חלבון: כמה צריך?"
   },
   {
    "id": "protiming",
    "title": "חלבון: מתי לאכול?"
   },
   {
    "id": "proquality",
    "title": "איכות החלבון ומקורותיו"
   },
   {
    "id": "fat",
    "title": "שומנים"
   },
   {
    "id": "fluids",
    "title": "משק הנוזלים"
   },
   {
    "id": "around",
    "title": "סביב האימון: מה אוכלים ומתי"
   },
   {
    "id": "supps",
    "title": "תוספים ומזון ספורט"
   }
  ]
 },
 {
  "url": "/science/anatomy/unit1/",
  "course": "science",
  "title": "יחידה 1: מערכות גוף האדם",
  "chapters": [
   {
    "id": "cell",
    "title": "מבוא: מהאטום ועד האדם, והתא"
   },
   {
    "id": "tissues",
    "title": "רקמות: אפיתל ורקמת חיבור, רצועה וגיד"
   },
   {
    "id": "bone",
    "title": "עצם, סחוס ומפרק סינוביאלי"
   }
  ]
 },
 {
  "url": "/science/anatomy/unit3/",
  "course": "science",
  "title": "יחידות 2–3: מערכת השלד",
  "chapters": [
   {
    "id": "skeleton",
    "title": "מבנה השלד"
   },
   {
    "id": "spine",
    "title": "עמוד השדרה, הדיסק והצלעות"
   },
   {
    "id": "jointtypes",
    "title": "6 סוגי המפרקים"
   },
   {
    "id": "limbjoints",
    "title": "מפרקי הגפיים העליונות והתחתונות"
   },
   {
    "id": "planes",
    "title": "עמידה אנטומית, מישורים ותנועות"
   }
  ]
 },
 {
  "url": "/science/anatomy/unit4/",
  "course": "science",
  "title": "יחידה 4: רקמת השריר",
  "chapters": [
   {
    "id": "mtypes",
    "title": "שלושה סוגי שריר, ותפקידי שרירי השלד"
   },
   {
    "id": "mstructure",
    "title": "מבנה שריר השלד: מהשריר ועד הסרקומר"
   },
   {
    "id": "contraction",
    "title": "מנגנון ההתכווצות"
   },
   {
    "id": "fibers",
    "title": "סיבי שריר: אדומים ולבנים"
   },
   {
    "id": "blood",
    "title": "אספקת דם לשריר"
   },
   {
    "id": "ctypes",
    "title": "דרכי ההתכווצות של השריר"
   }
  ]
 },
 {
  "url": "/science/anatomy/unit5/",
  "course": "science",
  "title": "יחידה 5: שרירים",
  "chapters": [
   {
    "id": "terms",
    "title": "מושגי ייחוס ונקודות אחיזה"
   },
   {
    "id": "girdle",
    "title": "חגורת הכתף: השרירים שמניעים את השכמה"
   },
   {
    "id": "shoulder",
    "title": "שרירי מפרק הכתף"
   },
   {
    "id": "arm",
    "title": "שרירי הזרוע והאמה"
   },
   {
    "id": "trunk",
    "title": "שרירי הגו: זוקפי הגב ושרירי הבטן"
   },
   {
    "id": "hip",
    "title": "שרירי האגן ומפרק הירך"
   },
   {
    "id": "leg",
    "title": "שרירי הירך והשוק"
   },
   {
    "id": "drill",
    "title": "תרגיל זיהוי, כרטיסיות ושאלות חזרה"
   }
  ]
 }
]
JSON, true);
