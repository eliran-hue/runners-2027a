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
  "url": "/branch/strength/",
  "course": "branch",
  "title": "תרגילי כוח לרצים",
  "chapters": [
   {
    "id": "overview",
    "title": "מבט על: התרגילים ואיך מתקדמים"
   },
   {
    "id": "legs",
    "title": "סקוואט, מכרעים ועליות מדרגה"
   },
   {
    "id": "hip",
    "title": "גשר אחורי ודדליפט"
   },
   {
    "id": "calf",
    "title": "עליית בהונות"
   },
   {
    "id": "core",
    "title": "ליבה: פלאנק, פלאנק צידי ו-Hollow hold"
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
    "title": "חגורת הכתף: השרירים שמניעים את השכמה",
    "topics": [
     {
      "id": "trap",
      "name": "טרפז",
      "en": "Trapezius"
     },
     {
      "id": "rhom",
      "name": "רומבואידים",
      "en": "Rhomboids"
     },
     {
      "id": "lev",
      "name": "מרים השכמה",
      "en": "Levator scapulae"
     },
     {
      "id": "serr",
      "name": "משונן קדמי",
      "en": "Serratus anterior"
     }
    ]
   },
   {
    "id": "shoulder",
    "title": "שרירי מפרק הכתף",
    "topics": [
     {
      "id": "delt",
      "name": "דלתא",
      "en": "Deltoid"
     },
     {
      "id": "teres",
      "name": "העגול הגדול",
      "en": "Teres major"
     },
     {
      "id": "lat",
      "name": "רחב גבי",
      "en": "Latissimus dorsi"
     },
     {
      "id": "pec",
      "name": "חזה גדול",
      "en": "Pectoralis major"
     }
    ]
   },
   {
    "id": "arm",
    "title": "שרירי הזרוע והאמה",
    "topics": [
     {
      "id": "bic",
      "name": "דו-ראשי זרועי",
      "en": "Biceps brachii"
     },
     {
      "id": "tri",
      "name": "תלת-ראשי זרועי",
      "en": "Triceps brachii"
     },
     {
      "id": "wflex",
      "name": "מכופפי שורש כף היד",
      "en": "Wrist flexors"
     },
     {
      "id": "wext",
      "name": "פושטי שורש כף היד",
      "en": "Wrist extensors"
     }
    ]
   },
   {
    "id": "trunk",
    "title": "שרירי הגו: זוקפי הגב ושרירי הבטן",
    "topics": [
     {
      "id": "erect",
      "name": "זוקפי הגב",
      "en": "Spinal erectors"
     },
     {
      "id": "rect",
      "name": "ישר בטני",
      "en": "Rectus abdominis"
     },
     {
      "id": "eobl",
      "name": "אלכסוני חיצוני",
      "en": "External oblique"
     },
     {
      "id": "iobl",
      "name": "אלכסוני פנימי",
      "en": "Internal oblique"
     },
     {
      "id": "tabd",
      "name": "רוחבי בטני",
      "en": "Transversus abdominis"
     }
    ]
   },
   {
    "id": "hip",
    "title": "שרירי האגן ומפרק הירך",
    "topics": [
     {
      "id": "psoas",
      "name": "מותני-כסלי",
      "en": "Iliopsoas"
     },
     {
      "id": "gmax",
      "name": "עכוז גדול",
      "en": "Gluteus maximus"
     },
     {
      "id": "gmed",
      "name": "עכוז בינוני",
      "en": "Gluteus medius"
     },
     {
      "id": "tfl",
      "name": "מותח הפאציה",
      "en": "Tensor fasciae latae"
     },
     {
      "id": "add",
      "name": "מקרבי הירך",
      "en": "Hip adductors"
     }
    ]
   },
   {
    "id": "leg",
    "title": "שרירי הירך והשוק",
    "topics": [
     {
      "id": "ham",
      "name": "המסטרינג",
      "en": "Hamstrings"
     },
     {
      "id": "quad",
      "name": "ארבע-ראשי",
      "en": "Quadriceps femoris"
     },
     {
      "id": "sart",
      "name": "חייט",
      "en": "Sartorius"
     },
     {
      "id": "gast",
      "name": "סובך",
      "en": "Gastrocnemius"
     },
     {
      "id": "sol",
      "name": "סוליה",
      "en": "Soleus"
     },
     {
      "id": "tib",
      "name": "שוקי קדמי",
      "en": "Tibialis anterior"
     }
    ]
   },
   {
    "id": "drill",
    "title": "תרגיל זיהוי, כרטיסיות ושאלות חזרה"
   }
  ]
 },
 {
  "url": "/science/physiology/unit1/",
  "course": "science",
  "title": "יחידה 1: מבוא לפיזיולוגיה והומאוסטזיס",
  "chapters": [
   {
    "id": "intro",
    "title": "מהי פיזיולוגיה, ומה היא נותנת למאמן"
   },
   {
    "id": "cell",
    "title": "התא: היחידה החיה הקטנה ביותר"
   },
   {
    "id": "fluids",
    "title": "נוזלים בגוף האדם"
   },
   {
    "id": "homeo",
    "title": "הומאוסטזיס ומערכת הבקרה"
   },
   {
    "id": "thermo",
    "title": "ויסות חום הגוף"
   },
   {
    "id": "adapt",
    "title": "ויסות מול הסתגלות: התגובה של הגוף לאימון"
   },
   {
    "id": "hyper",
    "title": "היפרטרופיה, היפרפלזיה ואטרופיה"
   }
  ]
 },
 {
  "url": "/science/physiology/unit2/",
  "course": "science",
  "title": "יחידה 2: אנרגטיקה ומטבוליזם",
  "chapters": [
   {
    "id": "energy",
    "title": "אנרגיה ויחידת המדידה שלה"
   },
   {
    "id": "balance",
    "title": "המאזן הקלורי"
   },
   {
    "id": "macro",
    "title": "מטבוליזם ואבות המזון"
   },
   {
    "id": "atp",
    "title": "ATP: מטבע האנרגיה של הגוף"
   },
   {
    "id": "atpcp",
    "title": "המסלול האנאירובי אלקטי (ATP-CP)"
   },
   {
    "id": "glyco",
    "title": "המסלול הגליקוליטי: גליקוליזה אנאירובית"
   },
   {
    "id": "lactate",
    "title": "לאקטט, חומציות וסף אנאירובי"
   },
   {
    "id": "aerobic",
    "title": "המסלול האירובי"
   },
   {
    "id": "fatigue",
    "title": "עייפות, תשישות ופיצוי היסף"
   },
   {
    "id": "kids",
    "title": "ילדים, וסיכום המסלולים המטבוליים"
   }
  ]
 }
]
JSON, true);
