# המודל התלת-ממדי של הסימולטור

הקבצים שהאתר מגיש נמצאים ב-`/3d/`:

- `anatomy3d.bin`: העצמות ו-28 השרירים של יחידה 5, מוקטנים לכ-74 אלף משולשים. נשמרים רק הצד הימני וקו האמצע; הצד השמאלי נוצר בדפדפן כתמונת מראה.
- `skeleton3d.js`: התצוגה (three.js r187 + `viewer.js`), בקובץ אחד מוקטן. `skeleton.js` טוען אותו רק כשלוחצים על "3D".

## מקור ורישיון

המודל מבוסס על BodyParts3D, © The Database Center for Life Science, ברישיון CC BY-SA 2.1 Japan
(https://creativecommons.org/licenses/by-sa/2.1/jp/deed.en). הקובץ `anatomy3d.bin` הוא עיבוד שלו (הקטנה, איחוד חלקים,
חלוקת עצם האגן לכסל, שת וחיק, ותוספת קטנה לעצם הזנב, שחסרה במקור), ולכן גם הוא ברישיון CC BY-SA 2.1 Japan.
את קבצי ה-STL לקחנו מ-https://github.com/Kevin-Mattheus-Moerman/BodyParts3D. three.js ברישיון MIT.

## בנייה מחדש

1. `select.py`: בוחר את קבצי ה-STL (צד ימין וקו אמצע) ומשייך כל אחד למזהה של עצם או שריר בסימולטור.
2. `g++ -O2 -o qem qem.cpp`: מקטין רשתות (quadric edge collapse).
3. `build.py`: מקטין כל קבוצה לפי היעד שלה, מחלק את עצם האגן ואורז הכול ל-`anatomy3d.bin`.
4. `esbuild viewer.js --bundle --minify --format=iife --legal-comments=eof --outfile=skeleton3d.js` (עם three r187 ב-node_modules).

הנתיבים בסקריפטים מכוונים לתיקיות עבודה מקומיות, וצריך לעדכן אותם לפני הרצה. אחרי בנייה מחדש מעלים את `D3V` ב-`skeleton.js`.

## הדגמות המישורים בתלת-ממד (`planes3d.js`)

`/3d/planes3d.js` מצייר בתלת-ממד את ההדגמות של `planes.js` (ההדגמה המלאה ונגן התנועה בסימולטור). המקור: `scripts/3d/planes3d.js` (three.js r187).
בנייה: `esbuild planes3d.js --bundle --minify --format=iife --legal-comments=eof --outfile=../../3d/planes3d.js` (עם three r187 ב-node_modules).
אחרי בנייה מחדש מעלים את `P3V` ב-`planes.js` (ואת גרסת `planes.js` בעמודים שטוענים אותו, ואת `PLV` ב-`skeleton.js`).

