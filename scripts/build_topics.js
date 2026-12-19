/* Builds api/_topics.php: the sub-topics of every chapter (see topics.js), for the admin page ("פרקים בכיתה")
   and for checking marks in api/notyet.php. Unit 5's muscles come from api/_catalog.php (build_catalog.py).
   Run again whenever a chapter's sub-headings change:   node scripts/build_topics.js
   Also prints every topic id, to tag quiz questions with (a 5th element in the chapter quiz, t:[...] in the exam page).
   Needs Playwright + Chrome (in Claude's workspace: /opt/npm-tools/node_modules/playwright and /usr/bin/google-chrome).
   How it works: each page is served locally (without its PHP guard line) and opened in headless Chrome; every chapter
   is rendered with the page's own render(), and RT.sections() (topics.js) lists its sections, exactly as on the site. */
"use strict";
const fs = require("fs"), path = require("path"), http = require("http");
let pw;
try { pw = require("playwright"); } catch (e) { pw = require("/opt/npm-tools/node_modules/playwright"); }

const ROOT = path.resolve(__dirname, "..");
const PAGES = [
  ["branch", "anatomy", "/branch/anatomy/"],
  ["branch", "physiology", "/branch/physiology/"],
  ["branch", "training", "/branch/training/"],
  ["branch", "planning", "/branch/planning/"],
  ["branch", "methodology", "/branch/methodology/"],
  ["branch", "nutrition", "/branch/nutrition/"],
  ["branch", "strength", "/branch/strength/"],
  ["science", "anatomy/unit1", "/science/anatomy/unit1/"],
  ["science", "anatomy/unit3", "/science/anatomy/unit3/"],
  ["science", "anatomy/unit4", "/science/anatomy/unit4/"],
  ["science", "anatomy/unit5", "/science/anatomy/unit5/"],
  ["science", "physiology/unit1", "/science/physiology/unit1/"],
  ["science", "physiology/unit2", "/science/physiology/unit2/"]
];
const TYPES = {".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "application/javascript", ".svg": "image/svg+xml", ".woff": "font/woff", ".png": "image/png", ".jpg": "image/jpeg"};
function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const u = decodeURIComponent(new URL(req.url, "http://x").pathname);
      const m = u.match(/^(\/(?:branch|science)\/.*\/)$/);
      const pg = m && PAGES.find(p => p[2] === m[1]);
      let file = pg ? path.join(ROOT, pg[0] + "_src", pg[1] + ".html.php") : path.join(ROOT, u);
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { rsp.writeHead(404); rsp.end(); return; }
      let body = fs.readFileSync(file);
      if (pg) { const s = body.toString("utf8"); body = Buffer.from(s.slice(s.indexOf("\n") + 1)); }
      rsp.writeHead(200, {"Content-Type": (pg ? TYPES[".html"] : TYPES[path.extname(file)]) || "application/octet-stream"});
      rsp.end(body);
    });
    srv.listen(0, "127.0.0.1", () => res(srv));
  });
}

(async () => {
  const srv = await serve(), port = srv.address().port;
  const browser = await pw.chromium.launch({executablePath: fs.existsSync("/usr/bin/google-chrome") ? "/usr/bin/google-chrome" : undefined, args: ["--no-sandbox"]});
  const ctx = await browser.newContext();
  await ctx.route(/\/api\//, r => r.fulfill({status: 200, contentType: "application/json", body: '{"ok":false}'}));
  await ctx.route(/youtube|google|cloudflare/, r => r.abort());
  /* no marks while listing (so no tags inside the headings) */
  await ctx.addInitScript(() => { try { localStorage.clear(); } catch (e) {} });
  const out = {};
  for (const [, , url] of PAGES) {
    const pg = await ctx.newPage();
    const errs = []; pg.on("pageerror", e => errs.push(e.message));
    await pg.goto(`http://127.0.0.1:${port}${url}`, {waitUntil: "load"});
    await pg.waitForTimeout(300);
    const res = await pg.evaluate(() => {
      const o = {};
      /* `chapters`, `cur` and render() are the page's own (top-level in its script) */
      chapters.forEach(c => {
        cur = c.id; render();
        const s = RT.sections(document.querySelector("#main .stack"), c.id).map(x => ({id: x.id, name: x.title}));
        if (s.length) o[c.id] = s;
      });
      return o;
    });
    out[url] = res;
    const n = Object.values(res).reduce((a, x) => a + x.length, 0);
    console.log(url.padEnd(28), String(n).padStart(4), "topics", errs.length ? "  page errors: " + errs.join(" / ") : "");
    await pg.close();
  }
  await browser.close(); srv.close();
  const php = "<?php\n/* נוצר אוטומטית (scripts/build_topics.js): תתי-הנושאים בכל פרק, {url: {chapterId: [{id, name}]}}. לא לערוך ידנית. */\nreturn json_decode(<<<'JSON'\n"
    + JSON.stringify(out, null, 1) + "\nJSON, true);\n";
  fs.writeFileSync(path.join(ROOT, "api/_topics.php"), php);
  if (process.argv.includes("--list")) for (const u in out) for (const c in out[u]) out[u][c].forEach(t => console.log(u, t.id, t.name));
  console.log(Object.values(out).reduce((a, p) => a + Object.values(p).reduce((b, x) => b + x.length, 0), 0), "topics in all");
})().catch(e => { console.error(e); process.exit(1); });
