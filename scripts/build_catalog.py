# Builds api/_catalog.php: every topic page with chapters (address, course, title, chapters [id, title, topics?]).
# Run again whenever chapters are added, removed or renamed.
import re,os,json
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
pages=[('branch','anatomy','/branch/anatomy/'),('branch','physiology','/branch/physiology/'),('branch','training','/branch/training/'),('branch','planning','/branch/planning/'),('branch','methodology','/branch/methodology/'),('branch','nutrition','/branch/nutrition/'),('branch','strength','/branch/strength/'),
       ('science','anatomy/unit1','/science/anatomy/unit1/'),('science','anatomy/unit3','/science/anatomy/unit3/'),('science','anatomy/unit4','/science/anatomy/unit4/'),('science','anatomy/unit5','/science/anatomy/unit5/'),
       ('science','physiology/unit1','/science/physiology/unit1/'),('science','physiology/unit2','/science/physiology/unit2/')]
out=[]
for area,src,url in pages:
    s=open(f'{root}/{area}_src/{src}.html.php').read()
    h1=re.search(r'<h1>([^<]*)',s).group(1).strip()
    # each chapter object opens with {id:"..." and has a title:"..." field (with other fields like unit: possibly before it)
    ch=re.findall(r'\{id:"([a-z0-9_-]+)",(?:[a-z]+:"[^"]*",)*?title:"([^"]*)"',s)
    chapters=[{'id':i,'title':t} for i,t in ch]
    # Topics inside a chapter (can be marked "enrichment, not for the exam" in the admin page).
    # For now: muscle cards, mus("id") in pages with a muscle table const M={id:{he:"..",en:".."}} (unit 5).
    if 'function mus(' in s:
        names={m.group(1):(m.group(2),m.group(3)) for m in re.finditer(r'^([a-z0-9]+):\{he:"([^"]*)",en:"([^"]*)"',s,re.M)}
        starts=[(m.group(1),m.start()) for m in re.finditer(r'\{id:"([a-z0-9_-]+)",(?:[a-z]+:"[^"]*",)*?title:"',s)]
        for k,(cid,pos) in enumerate(starts):
            blk=s[pos:starts[k+1][1] if k+1<len(starts) else len(s)]
            ids=[]
            for m in re.finditer(r'mus\("([a-z0-9]+)"',blk):
                if m.group(1) not in ids: ids.append(m.group(1))
            c=next(c for c in chapters if c['id']==cid)
            if ids: c['topics']=[{'id':i,'name':names[i][0],'en':names[i][1]} for i in ids]
    out.append({'url':url,'course':'branch' if area=='branch' else 'science','title':h1,'chapters':chapters})
php="<?php\n/* נוצר אוטומטית (catalog.py): כל עמודי הנושא עם הפרקים שלהם. משמש את עמוד הניהול לסימון 'עוד לא נלמד בכיתה'. */\nreturn json_decode(<<<'JSON'\n" + json.dumps(out,ensure_ascii=False,indent=1) + "\nJSON, true);\n"
open(f'{root}/api/_catalog.php','w').write(php)
for p in out: print(p['url'],len(p['chapters']))
print(sum(len(p['chapters']) for p in out),'chapters,',sum(len(c.get('topics',[])) for p in out for c in p['chapters']),'topics')
