# Adds landmark / joint marker positions (original BodyParts3D frame) to the header of anatomy3d.bin.
import numpy as np, json, struct
from decim import read_stl, weld, S
def load(i): W,_=weld(read_stl(S+i+'.stl')); return W
scap=load('FMA13395'); hum=load('FMA23130'); clav=load('FMA13322'); tib=load('FMA24477'); fem=load('FMA24474'); man_=load('FMA7486')
def near(V,p,k=40): d=np.linalg.norm(V-p,axis=1); return V[np.argsort(d)[:k]].mean(0)
def ext(V,score,k=40): return V[np.argsort(score)[-k:]].mean(0)   # mean of the k vertices with the highest score
# right side: x<0 is lateral, larger x is medial; y<0 anterior; z up
hh=hum[hum[:,2]>hum[:,2].max()-45]; head=hh[hh[:,0]>np.percentile(hh[:,0],50)].mean(0)       # humeral head (medial part of the top)
glen=near(scap,head,60)
acro=ext(scap,-scap[:,0]*0.6+scap[:,2],50)
clat=ext(clav,-clav[:,0],40); cmed=ext(clav,clav[:,0],40)
tt=tib[tib[:,2]>tib[:,2].max()-28]; latC=ext(tt,-tt[:,0],40); medC=ext(tt,tt[:,0],40)
band=tib[(tib[:,2]<tib[:,2].max()-35)&(tib[:,2]>tib[:,2].max()-75)]; tub=ext(band,-band[:,1],30)
low=tib[tib[:,2]<tib[:,2].min()+30]; mall=ext(low,low[:,0],30)
fl=fem[fem[:,2]<fem[:,2].min()+35]; fLat=ext(fl,-fl[:,0],40); fMed=ext(fl,fl[:,0],40)
ft=fem[fem[:,2]>fem[:,2].max()-60]; fhead=ft[ft[:,0]>np.percentile(ft[:,0],70)]; fhc=fhead.mean(0)
stc=scap.mean(0)+np.array([0,-12,0])
def L(p): p=np.array(p,float); return p.tolist()
b=open('anatomy3d.bin','rb').read(); n=struct.unpack('<I',b[:4])[0]; man=json.loads(b[4:4+n]); rest=b[4+n:]
x0=man['x0']
def M(p): p=np.array(p,float).copy(); p[0]=2*x0-p[0]; return p.tolist()   # mirror to the person's left
man['marks']=[
 {'id':'acromion','k':'lm','p':[L(acro)]},{'id':'glenoid','k':'lm','p':[L(glen+(glen-head)*0.15)]},
 {'id':'latCond','k':'lm','p':[L(latC)]},{'id':'medCond','k':'lm','p':[L(medC)]},
 {'id':'femCond','k':'lm','p':[L(fLat),L(fMed)]},{'id':'tibTub','k':'lm','p':[L(tub)]},{'id':'medMall','k':'lm','p':[L(mall)]},
 {'id':'jGH','k':'jt','p':[M((head+glen)/2)]},{'id':'jAC','k':'jt','p':[M((acro+clat)/2)]},{'id':'jSC','k':'jt','p':[M(cmed)]},
 {'id':'jST','k':'jt','p':[M(stc)],'s':2.2},{'id':'jHip','k':'jt','p':[M(fhc)],'s':1.3}]
for m in man['marks']: print(m['id'],[np.round(q,1).tolist() for q in m['p']])
js=json.dumps(man,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4)
open('anatomy3d.bin','wb').write(struct.pack('<I',len(js))+js+rest)
