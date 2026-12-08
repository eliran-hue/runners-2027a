import re, json
names={}
for l in open('/home/claude/3d/parts.txt',encoding='utf8'):
    p=l.rstrip('\n').split('\t')
    if len(p)>=2: names[p[0]]=p[1]
stl=[l.strip() for l in open('/tmp/stl.txt')]
# group rules: (regex on name, group id). Order matters; first match wins.
R=[
 (r'frontal bone|occipital bone|parietal bone|temporal bone|sphenoid bone|zygomatic bone|maxilla|mandible|nasal bone|lacrimal bone|palatine bone|ethmoid|vomer','skull'),
 (r'^atlas$|^axis$|cervical vertebra','spineC'),(r'thoracic vertebra$','spineT'),(r'lumbar vertebra$','spineL'),(r'^sacrum$','sacrum'),
 (r'manubrium|body of sternum|xiphoid','sternum'),
 (r'right (first|second|third|fourth|fifth|sixth|seventh) rib|right (first|second|third|fourth|fifth|sixth|seventh) costal cartilage','ribsTrue'),
 (r'right (eighth|ninth|tenth) rib|^right costal cartilage$','ribsFalse'),(r'right (eleventh|twelfth) rib','ribsFloat'),
 (r'right clavicle','clavicle'),(r'right scapula','scapula'),(r'right humerus','humerus'),(r'right radius','radius'),(r'right ulna$','ulna'),
 (r'right (scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)$','carpals'),(r'metacarpal bone','metacarpals'),
 (r'phalanx of right (thumb|index finger|middle finger|ring finger|little finger)','handPhal'),
 (r'right hip bone','hipbone'),(r'right femur','femur'),(r'right patella','patella'),(r'right tibia$','tibia'),(r'right fibula$','fibula'),
 (r'right (talus|calcaneus|cuboid bone|navicular bone of right foot)|navicular bone of right foot|right (medial|intermediate|lateral) cuneiform','tarsals'),
 (r'right .* metatarsal bone','metatarsals'),(r'phalanx of right (big|second|third|fourth|little) toe','footPhal'),
 # muscles
 (r'trapezius','trap'),(r'right rhomboid','rhom'),(r'right levator scapulae','lev'),(r'right serratus anterior','serr'),(r'deltoid','delt'),
 (r'right teres major','teres'),(r'right latissimus','lat'),(r'pectoralis major','pec'),(r'biceps brachii','bic'),(r'triceps brachii','tri'),
 (r'flexor carpi','wflex'),(r'extensor carpi','wext'),(r'right (iliocostalis|longissimus|spinalis)','erect'),(r'right rectus abdominis','rect'),
 (r'right external oblique','eobl'),(r'right internal oblique','iobl'),(r'right transversus abdominis','tabd'),(r'right (psoas major|iliacus)','psoas'),
 (r'right gluteus maximus','gmax'),(r'right gluteus medius','gmed'),(r'right tensor fasciae latae|right iliotibial tract','tfl'),
 (r'right adductor (longus|brevis|magnus)|right gracilis|right pectineus','add'),(r'biceps femoris|right semitendinosus|right semimembranosus','ham'),
 (r'right rectus femoris|right vastus','quad'),(r'right sartorius','sart'),(r'gastrocnemius|right calcaneal tendon','gast'),(r'right soleus','sol'),(r'right tibialis anterior','tib'),
]
sel={}
for i in stl:
    n=names.get(i,'')
    if 'left' in n or 'intervertebral' in n: continue
    for rx,gid in R:
        if re.search(rx,n): sel[i]=(gid,n); break
json.dump(sel,open('sel.json','w'),indent=0)
from collections import Counter
c=Counter(g for g,_ in sel.values()); print(len(sel)); print(dict(c))
