// Quadric-error edge-collapse mesh simplification (Garland & Heckbert), threshold-iteration variant.
// Usage: qem in.bin out.bin target_triangles [aggressiveness]
// File format: int32 nV, int32 nF, float64 V[nV*3], int32 F[nF*3]
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <vector>
#include <algorithm>
using namespace std;

struct V3 { double x, y, z; };
static inline V3 operator+(V3 a, V3 b){ return {a.x+b.x, a.y+b.y, a.z+b.z}; }
static inline V3 operator-(V3 a, V3 b){ return {a.x-b.x, a.y-b.y, a.z-b.z}; }
static inline V3 operator*(V3 a, double s){ return {a.x*s, a.y*s, a.z*s}; }
static inline double dot(V3 a, V3 b){ return a.x*b.x + a.y*b.y + a.z*b.z; }
static inline V3 cross(V3 a, V3 b){ return {a.y*b.z-a.z*b.y, a.z*b.x-a.x*b.z, a.x*b.y-a.y*b.x}; }
static inline V3 norm(V3 a){ double l = sqrt(dot(a,a)); return l > 0 ? a*(1.0/l) : a; }

struct Q {
  double m[10];
  Q(){ memset(m, 0, sizeof m); }
  Q(double a, double b, double c, double d){ m[0]=a*a; m[1]=a*b; m[2]=a*c; m[3]=a*d; m[4]=b*b; m[5]=b*c; m[6]=b*d; m[7]=c*c; m[8]=c*d; m[9]=d*d; }
  double det(int a11,int a12,int a13,int a21,int a22,int a23,int a31,int a32,int a33) const {
    return m[a11]*m[a22]*m[a33] + m[a13]*m[a21]*m[a32] + m[a12]*m[a23]*m[a31]
         - m[a13]*m[a22]*m[a31] - m[a11]*m[a23]*m[a32] - m[a12]*m[a21]*m[a33];
  }
  Q operator+(const Q& o) const { Q r; for (int i=0;i<10;i++) r.m[i]=m[i]+o.m[i]; return r; }
  Q& operator+=(const Q& o){ for (int i=0;i<10;i++) m[i]+=o.m[i]; return *this; }
};
struct Tri { int v[3]; double err[4]; int deleted, dirty; V3 n; };
struct Vert { V3 p; int tstart, tcount; Q q; int border; };
struct Ref { int tid, tvertex; };

static vector<Tri> T; static vector<Vert> Vs; static vector<Ref> R;

static double verr(const Q& q, double x, double y, double z){
  return q.m[0]*x*x + 2*q.m[1]*x*y + 2*q.m[2]*x*z + 2*q.m[3]*x + q.m[4]*y*y + 2*q.m[5]*y*z + 2*q.m[6]*y + q.m[7]*z*z + 2*q.m[8]*z + q.m[9];
}
static double cerr(int a, int b, V3& p){
  Q q = Vs[a].q + Vs[b].q; bool border = Vs[a].border && Vs[b].border;
  double e = 0, d = q.det(0,1,2,1,4,5,2,5,7);
  if (d != 0 && !border){
    p.x = -1/d*(q.det(1,2,3,4,5,6,5,7,8));
    p.y =  1/d*(q.det(0,2,3,1,5,6,2,7,8));
    p.z = -1/d*(q.det(0,1,3,1,4,6,2,5,8));
    e = verr(q, p.x, p.y, p.z);
  } else {
    V3 p1 = Vs[a].p, p2 = Vs[b].p, p3 = (p1+p2)*0.5;
    double e1 = verr(q,p1.x,p1.y,p1.z), e2 = verr(q,p2.x,p2.y,p2.z), e3 = verr(q,p3.x,p3.y,p3.z);
    e = min(e1, min(e2, e3));
    if (e1 == e) p = p1; if (e2 == e) p = p2; if (e3 == e) p = p3;
  }
  return e;
}
static bool flipped(V3 p, int i0, int i1, Vert& v0, vector<int>& del){
  for (int k = 0; k < v0.tcount; k++){
    Tri& t = T[R[v0.tstart+k].tid]; if (t.deleted) continue;
    int s = R[v0.tstart+k].tvertex, id1 = t.v[(s+1)%3], id2 = t.v[(s+2)%3];
    if (id1 == i1 || id2 == i1){ del[k] = 1; continue; }
    V3 d1 = norm(Vs[id1].p - p), d2 = norm(Vs[id2].p - p);
    if (fabs(dot(d1, d2)) > 0.999) return true;
    V3 n = norm(cross(d1, d2)); del[k] = 0;
    if (dot(n, t.n) < 0.2) return true;
  }
  return false;
}
static void upd_tris(int i0, Vert& v, vector<int>& del, int& dt){
  V3 p;
  for (int k = 0; k < v.tcount; k++){
    Ref r = R[v.tstart+k]; Tri& t = T[r.tid]; if (t.deleted) continue;
    if (del[k]){ t.deleted = 1; dt++; continue; }
    t.v[r.tvertex] = i0; t.dirty = 1;
    t.err[0] = cerr(t.v[0], t.v[1], p); t.err[1] = cerr(t.v[1], t.v[2], p); t.err[2] = cerr(t.v[2], t.v[0], p);
    t.err[3] = min(t.err[0], min(t.err[1], t.err[2]));
    R.push_back(r);
  }
}
static void upd_mesh(int it){
  if (it > 0){ int dst = 0; for (size_t i = 0; i < T.size(); i++) if (!T[i].deleted) T[dst++] = T[i]; T.resize(dst); }
  for (auto& v : Vs){ v.tstart = 0; v.tcount = 0; }
  for (auto& t : T) for (int j = 0; j < 3; j++) Vs[t.v[j]].tcount++;
  int ts = 0; for (auto& v : Vs){ v.tstart = ts; ts += v.tcount; v.tcount = 0; }
  R.resize(T.size()*3);
  for (size_t i = 0; i < T.size(); i++) for (int j = 0; j < 3; j++){ Vert& v = Vs[T[i].v[j]]; R[v.tstart+v.tcount].tid = i; R[v.tstart+v.tcount].tvertex = j; v.tcount++; }
  if (it == 0){
    vector<int> vc, vi;
    for (auto& v : Vs) v.border = 0;
    for (size_t i = 0; i < Vs.size(); i++){
      Vert& v = Vs[i]; vc.clear(); vi.clear();
      for (int k = 0; k < v.tcount; k++){
        Tri& t = T[R[v.tstart+k].tid];
        for (int j = 0; j < 3; j++){
          int id = t.v[j], o = 0;
          while (o < (int)vc.size()){ if (vi[o] == id) break; o++; }
          if (o == (int)vc.size()){ vc.push_back(1); vi.push_back(id); } else vc[o]++;
        }
      }
      for (size_t j = 0; j < vc.size(); j++) if (vc[j] == 1) Vs[vi[j]].border = 1;
    }
    for (auto& v : Vs) v.q = Q();
    for (auto& t : T){
      V3 p0 = Vs[t.v[0]].p, n = norm(cross(Vs[t.v[1]].p - p0, Vs[t.v[2]].p - p0)); t.n = n;
      for (int j = 0; j < 3; j++) Vs[t.v[j]].q += Q(n.x, n.y, n.z, -dot(n, p0));
    }
    V3 p;
    for (auto& t : T){
      for (int j = 0; j < 3; j++) t.err[j] = cerr(t.v[j], t.v[(j+1)%3], p);
      t.err[3] = min(t.err[0], min(t.err[1], t.err[2]));
    }
  }
}
static void compact(){
  int dst = 0; for (auto& v : Vs) v.tcount = 0;
  for (size_t i = 0; i < T.size(); i++) if (!T[i].deleted){ T[dst++] = T[i]; for (int j = 0; j < 3; j++) Vs[T[i].v[j]].tcount = 1; }
  T.resize(dst); dst = 0;
  for (auto& v : Vs) if (v.tcount){ v.tstart = dst; Vs[dst].p = v.p; dst++; }
  for (auto& t : T) for (int j = 0; j < 3; j++) t.v[j] = Vs[t.v[j]].tstart;
  Vs.resize(dst);
}
int main(int argc, char** argv){
  if (argc < 4){ fprintf(stderr, "usage\n"); return 1; }
  FILE* f = fopen(argv[1], "rb"); int nv, nf; if (fread(&nv,4,1,f)!=1 || fread(&nf,4,1,f)!=1) return 2;
  vector<double> vb(nv*3); vector<int> fb(nf*3);
  if (fread(vb.data(),8,nv*3,f) != (size_t)nv*3 || fread(fb.data(),4,nf*3,f) != (size_t)nf*3) return 3; fclose(f);
  Vs.resize(nv); for (int i = 0; i < nv; i++){ Vs[i].p = {vb[i*3], vb[i*3+1], vb[i*3+2]}; Vs[i].border = 0; }
  T.resize(nf); for (int i = 0; i < nf; i++){ for (int j = 0; j < 3; j++) T[i].v[j] = fb[i*3+j]; T[i].deleted = 0; T[i].dirty = 0; }
  int target = atoi(argv[3]); double agg = argc > 4 ? atof(argv[4]) : 7.0;
  int dt = 0; vector<int> d0, d1; int tc = T.size();
  for (int it = 0; it < 120; it++){
    if (tc - dt <= target) break;
    if (it % 5 == 0) upd_mesh(it);
    for (auto& t : T) t.dirty = 0;
    double thr = 0.000000001 * pow(double(it+3), agg);
    for (size_t i = 0; i < T.size(); i++){
      Tri& t = T[i];
      if (t.err[3] > thr || t.deleted || t.dirty) continue;
      for (int j = 0; j < 3; j++){
        if (t.err[j] < thr){
          int i0 = t.v[j], i1 = t.v[(j+1)%3]; Vert& v0 = Vs[i0]; Vert& v1 = Vs[i1];
          if (v0.border != v1.border) continue;
          V3 p; cerr(i0, i1, p);
          d0.resize(v0.tcount); d1.resize(v1.tcount);
          if (flipped(p, i0, i1, v0, d0)) continue;
          if (flipped(p, i1, i0, v1, d1)) continue;
          v0.p = p; v0.q = v1.q + v0.q;
          int ts = R.size();
          upd_tris(i0, v0, d0, dt); upd_tris(i0, v1, d1, dt);
          int tcn = R.size() - ts;
          if (tcn <= v0.tcount){ if (tcn) memcpy(&R[v0.tstart], &R[ts], tcn*sizeof(Ref)); }
          else v0.tstart = ts;
          v0.tcount = tcn;
          break;
        }
      }
      if (tc - dt <= target) break;
    }
  }
  compact();
  f = fopen(argv[2], "wb"); nv = Vs.size(); nf = T.size(); fwrite(&nv,4,1,f); fwrite(&nf,4,1,f);
  for (auto& v : Vs){ double a[3] = {v.p.x, v.p.y, v.p.z}; fwrite(a,8,3,f); }
  for (auto& t : T) fwrite(t.v,4,3,f);
  fclose(f); return 0;
}
