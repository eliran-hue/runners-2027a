import numpy as np, json, struct, sys, os
S='/home/claude/3d/bp3d/assets/BodyParts3D_data/stl/'
sel=json.load(open('sel.json'))
def read_stl(p):
    b=open(p,'rb').read()
    if b[:5]==b'solid' and b'facet' in b[:400]:
        vs=[list(map(float,l.split()[1:4])) for l in b.decode('latin1').splitlines() if l.strip().startswith('vertex')]
        V=np.array(vs,np.float64)
    else:
        n=struct.unpack('<I',b[80:84])[0]
        a=np.frombuffer(b,dtype=np.dtype([('n','<f4',3),('v','<f4',(3,3)),('a','<u2')]),count=n,offset=84)
        V=a['v'].reshape(-1,3).astype(np.float64)
    return V
def weld(V):
    k=np.round(V*1000).astype(np.int64)
    u,inv=np.unique(k,axis=0,return_inverse=True)
    W=np.zeros((len(u),3)); np.add.at(W,inv.ravel(),V); c=np.bincount(inv.ravel()); W/=c[:,None]
    return W, inv.reshape(-1,3)
def cluster(V,F,cell):
    k=np.floor(V/cell).astype(np.int64)
    u,inv=np.unique(k,axis=0,return_inverse=True); inv=inv.ravel()
    W=np.zeros((len(u),3)); np.add.at(W,inv,V); W/=np.bincount(inv)[:,None]
    G=inv[F]
    ok=(G[:,0]!=G[:,1])&(G[:,1]!=G[:,2])&(G[:,0]!=G[:,2]); G=G[ok]
    s=np.sort(G,axis=1); _,keep=np.unique(s,axis=0,return_index=True); G=G[np.sort(keep)]
    used=np.unique(G); remap=-np.ones(len(W),np.int64); remap[used]=np.arange(len(used))
    return W[used], remap[G]
if __name__=='__main__':
    stats=[]
    tot0=tot1=0
    for i,(g,n) in sel.items():
        V=read_stl(S+i+'.stl'); W,F=weld(V); tot0+=len(F)
        stats.append((i,g,n,len(F),W.min(0).round(),W.max(0).round()))
    print('total tris',tot0)
    import collections
    agg=collections.defaultdict(int)
    for s in stats: agg[s[1]]+=s[3]
    print(sorted(agg.items(),key=lambda x:-x[1]))
    allmin=np.min([s[4] for s in stats],0); allmax=np.max([s[5] for s in stats],0); print('bbox',allmin,allmax)
    for s in stats:
        if s[1] in('sternum','spineT','sacrum','skull'): print(s[2],s[4],s[5])
