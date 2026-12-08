import numpy as np, json, struct
from decim import read_stl, weld, cluster, S, sel
T={'skull':5000,'spineC':1800,'spineT':3600,'spineL':2000,'sacrum':1000,'sternum':700,'ribsTrue':3000,'ribsFalse':1200,'ribsFloat':400,
 'clavicle':400,'scapula':1400,'humerus':1200,'radius':500,'ulna':600,'carpals':640,'metacarpals':500,'handPhal':1100,'hipbone':2400,'femur':1400,
 'patella':300,'tibia':1000,'fibula':500,'tarsals':1200,'metatarsals':500,'footPhal':900,
 'trap':2000,'rhom':800,'lev':600,'serr':2000,'delt':1500,'teres':500,'lat':2200,'pec':1500,'bic':1000,'tri':1500,'wflex':1000,'wext':1000,
 'erect':2500,'rect':1200,'eobl':2400,'iobl':1800,'tabd':1800,'psoas':1200,'gmax':1600,'gmed':1000,'tfl':1200,'add':1800,'ham':1800,'quad':2600,
 'sart':700,'gast':1500,'sol':1000,'tib':700}
def area(V,F):
    a=V[F[:,1]]-V[F[:,0]]; b=V[F[:,2]]-V[F[:,0]]; return 0.5*np.linalg.norm(np.cross(a,b),axis=1).sum()
import subprocess, os, tempfile
def simplify(V,F,target):
    if len(F)<=target: return V,F
    fi=tempfile.mktemp(); fo=fi+'o'
    with open(fi,'wb') as f:
        f.write(struct.pack('<ii',len(V),len(F))); f.write(V.astype('<f8').tobytes()); f.write(F.astype('<i4').tobytes())
    subprocess.run(['./qem',fi,fo,str(target)],check=True)
    b=open(fo,'rb').read(); nv,nf=struct.unpack('<ii',b[:8])
    W=np.frombuffer(b,'<f8',nv*3,8).reshape(-1,3).copy(); G=np.frombuffer(b,'<i4',nf*3,8+nv*24).reshape(-1,3).astype(np.int64)
    os.remove(fi); os.remove(fo); return W,G
parts={}
for i,(g,n) in sel.items():
    V=read_stl(S+i+'.stl'); W,F=weld(V); parts[i]=(g,n,W,F,area(W,F))
groups={}
for i,(g,n,W,F,a) in parts.items(): groups.setdefault(g,[]).append(i)
out=[]  # (id, mirror, V, F)
for g,ids in groups.items():
    ag=sum(parts[i][4] for i in ids)
    Vs=[];Fs=[];off=0;mir=None
    for i in ids:
        _,n,W,F,a=parts[i]
        t=max(60,int(T[g]*a/ag)); W2,F2=simplify(W,F,t)
        m='right' in n
        if mir is None: mir=m
        if m!=mir:  # midline part inside a mirrored group (none expected) -> keep separate
            out.append((g,m,W2,F2)); continue
        Vs.append(W2); Fs.append(F2+off); off+=len(W2)
    out.append((g,mir,np.vstack(Vs),np.vstack(Fs)))
    print(g, 'mirror' if mir else 'mid', sum(len(f) for f in Fs), 'tris')
# split hip bone into ilium / ischium / pubis around the acetabulum (femoral head centre)
fem=[o for o in out if o[0]=='femur'][0][2]
top=fem[fem[:,2]>fem[:,2].max()-50]; med=top[top[:,0]>np.median(top[:,0])]; ac=med.mean(0)
print('acetabulum ~',ac.round(1))
k=[j for j,o in enumerate(out) if o[0]=='hipbone'][0]; g,mir,V,F=out.pop(k)
C=V[F].mean(1)
lab=np.where(C[:,2]>ac[2]+6,'ilium',np.where(C[:,1]<ac[1]-4,'pubis','ischium'))
for name in ('ilium','ischium','pubis'):
    G=F[lab==name]; used=np.unique(G); rm=-np.ones(len(V),int); rm[used]=np.arange(len(used))
    out.append((name,True,V[used],rm[G])); print(name,len(G))
# coccyx: a small tapered spike below the sacrum apex
sac=[o for o in out if o[0]=='sacrum'][0][2]; low=sac[sac[:,2]<sac[:,2].min()+12]; apex=low.mean(0)
rings=[];N=8
for s,(dz,dy,r) in enumerate([(0,0,7),(-10,-4,5.5),(-19,-9,4),(-26,-14,2.5)]):
    for q in range(N):
        a=2*np.pi*q/N; rings.append(apex+[r*np.cos(a),dy+r*np.sin(a)*.7,dz])
rings.append(apex+[0,-18,-31]); P=np.array(rings); Fc=[]
for s in range(3):
    for q in range(N):
        a=s*N+q;b=s*N+(q+1)%N;c=a+N;d=b+N; Fc+= [[a,c,b],[b,c,d]]
tip=len(P)-1
for q in range(N): Fc.append([3*N+q,tip,3*N+(q+1)%N])
for q in range(1,N-1): Fc.append([0,q+1,q])
out.append(('coccyx',False,P,np.array(Fc)))
# midline for mirroring
mids=[o[2] for o in out if not o[1] and o[0] in ('sternum','spineT','spineL','sacrum')]
x0=float(np.mean([(m[:,0].min()+m[:,0].max())/2 for m in mids])); print('x0',x0)
# to y-up: X=x, Y=z, Z=-y
allV=np.vstack([o[2] for o in out]); mn=allV.min(0); mx=allV.max(0)
# include mirrored extent
mn[0]=min(mn[0],2*x0-mx[0]); mx[0]=max(mx[0],2*x0-mn[0])
sc=(mx-mn)/65534.0
man={'x0':x0,'min':mn.tolist(),'scale':sc.tolist(),'axes':'x,z,-y','parts':[]}
blobs=[]; pos=0
def pad4(b): return b+b'\0'*((4-len(b)%4)%4)
for g,mir,V,F in out:
    q=np.round((V-mn)/sc-32767).astype(np.int16).tobytes()
    i32=len(V)>65535; idx=(F.astype(np.uint32) if i32 else F.astype(np.uint16)).tobytes()
    q=pad4(q); idx=pad4(idx)
    man['parts'].append({'id':g,'m':int(mir),'v':len(V),'t':len(F),'i32':int(i32)})
    blobs+= [q,idx]
js=json.dumps(man,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4)
data=struct.pack('<I',len(js))+js+b''.join(blobs)
open('anatomy3d.bin','wb').write(data)
print('tris',sum(o[3].shape[0] for o in out),'verts',sum(len(o[2]) for o in out),'bytes',len(data))
