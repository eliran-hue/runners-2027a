/* The 3D renderer of the planes demos (planes.js): three.js draws the scene that planes.js builds for every frame.
   planes.js keeps all the motion and camera logic (pose(), poseM(), VIEW, MOVES); this file only draws primitives:
     caps   [{a, b, r, hl}]      limbs and neck: a cylinder with a sphere at each end (cm, y up, z forward, x+ = the figure's left)
     balls  [{c, r, hl}]         hand when there is no palm plate
     plates [{q, n, box, hl}]    palm (q = 4 corners, n = palm side) or foot (box = thickness, the q face is the sole)
     rings  [[p, p, ...], ...]   the trunk, as horizontal rings from the shoulders down to the pelvis
     head   {c, r, nose}
     scap   [[p, p, p], ...]     shoulder blades; spine [a, b] (dashed)
     plane  {q} | null           the plane, a translucent quad in the plane colour
     trace  [[p, ...], ...]      dashed path of the hand / foot over the cycle
   cam = [yaw, pitch, zoom, cx, cy, cz], as Cam() in planes.js: the frame is 360 x 300 units at zoom 1.
   Build: esbuild planes3d.js --bundle --minify --format=iife --legal-comments=eof --outfile=../../3d/planes3d.js (three r187). */
import {
  Scene, PerspectiveCamera, WebGLRenderer, Mesh, Group, CylinderGeometry, SphereGeometry, CircleGeometry, BufferGeometry,
  Float32BufferAttribute, MeshLambertMaterial, MeshBasicMaterial, LineDashedMaterial, LineBasicMaterial, Line, LineLoop,
  HemisphereLight, DirectionalLight, Color, Vector3, Quaternion, DoubleSide, FrontSide, BackSide
} from "three";

const D2R = Math.PI / 180, FOV = 20, UP = new Vector3(0, 1, 0);

function make(stage) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) { return null; }
  const canvas = renderer.domElement;
  canvas.className = "pla-cv";
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene(), camera = new PerspectiveCamera(FOV, 360 / 300, 5, 5000);
  const hemi = new HemisphereLight(0xffffff, 0x8899aa, 1.9), sun = new DirectionalLight(0xffffff, 1.6);
  scene.add(hemi, sun, sun.target);

  /* materials; colours come from the CSS variables of the demo, so light / dark mode and the plane colour follow the page */
  const M = {
    body: new MeshLambertMaterial(), hl: new MeshLambertMaterial(),
    palm: new MeshLambertMaterial({ side: FrontSide }), back: new MeshLambertMaterial({ side: BackSide }),
    scap: new MeshLambertMaterial({ side: DoubleSide, transparent: true, opacity: .9 }),
    nose: new MeshLambertMaterial(),
    plane: new MeshBasicMaterial({ transparent: true, opacity: .2, side: DoubleSide, depthWrite: false }),
    edge: new LineBasicMaterial({ transparent: true, opacity: .75 }),
    trace: new LineDashedMaterial({ dashSize: 3.2, gapSize: 2.6, transparent: true, opacity: .95 }),
    spine: new LineDashedMaterial({ dashSize: 2.2, gapSize: 2.2 }),
    gnd: new MeshBasicMaterial({ transparent: true, opacity: .1, depthWrite: false })
  };
  let cssKey = "";
  function colours() {
    const cs = getComputedStyle(stage), g = (n) => cs.getPropertyValue(n).trim();
    const k = [g("--pl-near"), g("--c"), g("--pl-palm"), g("--pl-edge"), g("--pl-far")].join("|");
    if (k === cssKey) return; cssKey = k;
    const [near, c, palm, edge, far] = k.split("|").map((s) => new Color(s || "#55657A"));
    M.body.color.copy(near); M.back.color.copy(near); M.hl.color.copy(c); M.scap.color.copy(c);
    M.palm.color.copy(palm); M.nose.color.copy(far);
    M.plane.color.copy(c); M.edge.color.copy(c); M.trace.color.copy(c); M.spine.color.copy(edge); M.gnd.color.copy(near);
  }

  /* pools: meshes are made once and reused every frame */
  const CYL = new CylinderGeometry(1, 1, 1, 20, 1, true), SPH = new SphereGeometry(1, 20, 14);
  function pool(makeOne) { const list = []; let n = 0;
    return { next() { if (n === list.length) { const m = makeOne(); scene.add(m); list.push(m); } const m = list[n++]; m.visible = true; return m; },
             begin() { n = 0; }, end() { for (let i = n; i < list.length; i++) list[i].visible = false; } }; }
  const cyl = pool(() => new Mesh(CYL, M.body)), sph = pool(() => new Mesh(SPH, M.body));
  const dyn = pool(() => { const g = new Group(); g.add(new Mesh(new BufferGeometry(), M.body), new Mesh(new BufferGeometry(), M.palm)); return g; });
  const lines = pool(() => new Line(new BufferGeometry(), M.trace));

  const torso = new Mesh(new BufferGeometry(), M.body); scene.add(torso);
  const plane = new Mesh(new BufferGeometry(), M.plane); plane.renderOrder = 10; scene.add(plane);
  const planeEdge = new LineLoop(new BufferGeometry(), M.edge); planeEdge.renderOrder = 11; scene.add(planeEdge);
  const gnd = new Mesh(new CircleGeometry(38, 40), M.gnd); gnd.rotation.x = -Math.PI / 2; gnd.position.set(0, .05, 4); gnd.renderOrder = 1; scene.add(gnd);

  const va = new Vector3(), vb = new Vector3(), q = new Quaternion();
  function V(p) { return new Vector3(p[0], p[1], p[2]); }
  function cap(a, b, r, mat) {
    va.set(a[0], a[1], a[2]); vb.set(b[0], b[1], b[2]);
    const len = va.distanceTo(vb), c = cyl.next();
    c.material = mat; c.position.copy(va).add(vb).multiplyScalar(.5);
    if (len > 1e-6) { q.setFromUnitVectors(UP, vb.clone().sub(va).divideScalar(len)); c.quaternion.copy(q); }
    c.scale.set(r, Math.max(len, 1e-3), r);
    for (const p of [va, vb]) { const s = sph.next(); s.material = mat; s.position.copy(p); s.scale.setScalar(r); }
  }
  function ball(c, r, mat) { const s = sph.next(); s.material = mat; s.position.set(c[0], c[1], c[2]); s.scale.setScalar(r); }
  function setGeo(geo, pos, idx) {
    geo.setAttribute("position", new Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }
  /* a quad whose front faces n */
  function quadIdx(qd, n, o) {
    const e1 = V(qd[1]).sub(V(qd[0])), e2 = V(qd[2]).sub(V(qd[0])), nn = e1.cross(e2);
    const fwd = nn.dot(V(n)) >= 0;
    return fwd ? [o, o + 1, o + 2, o, o + 2, o + 3] : [o, o + 2, o + 1, o, o + 3, o + 2];
  }
  function plate(pl, hl) {
    const g = dyn.next(), body = g.children[0], face = g.children[1];
    const n = pl.n, off = 0.15;
    if (pl.box) {   /* foot: a box from the sole (q) to q + box, and the sole itself on the q side */
      const top = pl.q.map((p) => [p[0] + pl.box[0], p[1] + pl.box[1], p[2] + pl.box[2]]), pos = [], all = pl.q.concat(top);
      all.forEach((p) => pos.push(p[0], p[1], p[2]));
      const idx = [];
      const faces = [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];
      const cen = V(all.reduce((a, p) => [a[0] + p[0] / 8, a[1] + p[1] / 8, a[2] + p[2] / 8], [0, 0, 0]));
      faces.forEach((f) => {   /* wind every face outwards */
        const a = V(all[f[0]]), b = V(all[f[1]]), c = V(all[f[2]]), nn = b.clone().sub(a).cross(c.clone().sub(a));
        const out = nn.dot(a.clone().sub(cen)) > 0;
        idx.push(...(out ? [f[0], f[1], f[2], f[0], f[2], f[3]] : [f[0], f[2], f[1], f[0], f[3], f[2]]));
      });
      body.material = hl ? M.hl : M.body; setGeo(body.geometry, pos, idx);
    } else {
      const pos = []; pl.q.forEach((p) => pos.push(p[0], p[1], p[2]));
      body.material = hl ? M.hl : M.back; setGeo(body.geometry, pos, quadIdx(pl.q, n, 0));
    }
    const fp = []; pl.q.forEach((p) => fp.push(p[0] + n[0] * off, p[1] + n[1] * off, p[2] + n[2] * off));
    face.material = M.palm; setGeo(face.geometry, fp, quadIdx(pl.q, n, 0));
  }
  function tri(t) {
    const g = dyn.next(), body = g.children[0], face = g.children[1];
    const pos = []; t.forEach((p) => pos.push(p[0], p[1], p[2]));
    body.material = M.scap; setGeo(body.geometry, pos, [0, 1, 2]);
    face.geometry.setIndex([]); face.geometry.setAttribute("position", new Float32BufferAttribute([], 3));
  }
  function line(pts, mat) {
    const l = lines.next(); l.material = mat;
    const pos = []; pts.forEach((p) => pos.push(p[0], p[1], p[2]));   /* a new attribute every time: setFromPoints keeps the old length */
    l.geometry.setAttribute("position", new Float32BufferAttribute(pos, 3)); l.geometry.computeBoundingSphere();
    l.computeLineDistances(); l.renderOrder = 12;
  }
  function trunk(rings) {   /* rings top to bottom, the same number of points each, closed at both ends */
    const pos = [], idx = [], N = rings[0].length, R = rings.length;
    rings.forEach((r) => r.forEach((p) => pos.push(p[0], p[1], p[2])));
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < N; j++) {
      const a = i * N + j, b = i * N + (j + 1) % N, c = (i + 1) * N + j, d = (i + 1) * N + (j + 1) % N;
      idx.push(a, b, c, b, d, c);   /* outward, for rings that go counter-clockwise seen from above (x = cos, z = sin) */
    }
    [0, R - 1].forEach((i, k) => {   /* caps */
      const r = rings[i], cx = r.reduce((s, p) => s + p[0], 0) / N, cy = r.reduce((s, p) => s + p[1], 0) / N, cz = r.reduce((s, p) => s + p[2], 0) / N;
      const ci = pos.length / 3; pos.push(cx, cy, cz);
      for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N; if (k === 0) idx.push(ci, b, a); else idx.push(ci, a, b); }
    });
    setGeo(torso.geometry, pos, idx);
  }

  let W = 0, H = 0;
  function size() {
    const w = canvas.clientWidth || stage.clientWidth || 360, h = canvas.clientHeight || Math.round(w * 300 / 360);
    if (w !== W || h !== H) { W = w; H = h; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  }
  function aim(vw) {   /* the same view as Cam(vw) in planes.js, with a slight perspective */
    const th = vw[0] * D2R, ph = vw[1] * D2R, ct = Math.cos(th), sn = Math.sin(th), cp = Math.cos(ph), sp = Math.sin(ph);
    const up = new Vector3(sp * sn, cp, -sp * ct), back = new Vector3(-cp * sn, sp, cp * ct);
    const c = new Vector3(vw[3], vw[4], vw[5]), hWorld = 300 / vw[2];
    const aspect = W / Math.max(1, H), fitH = Math.max(hWorld, (360 / vw[2]) / aspect);   /* keep the whole 360 x 300 frame in view */
    const dist = fitH / 2 / Math.tan(FOV / 2 * D2R);
    camera.position.copy(c).addScaledVector(back, dist); camera.up.copy(up); camera.lookAt(c);
    camera.near = Math.max(1, dist - 600); camera.far = dist + 600; camera.updateProjectionMatrix();
    sun.position.copy(c).addScaledVector(back, 400).addScaledVector(up, 300).add(new Vector3(-150, 0, 0)); sun.target.position.copy(c);
  }

  function render(s, vw) {
    size(); colours(); aim(vw);
    cyl.begin(); sph.begin(); dyn.begin(); lines.begin();
    s.caps.forEach((k) => cap(k.a, k.b, k.r, k.hl ? M.hl : M.body));
    s.balls.forEach((b) => ball(b.c, b.r, b.hl ? M.hl : M.body));
    s.plates.forEach((p) => plate(p, p.hl));
    trunk(s.rings);
    ball(s.head.c, s.head.r, M.body);
    if (s.head.nose) ball(s.head.nose, 2.4, M.nose);
    (s.scap || []).forEach(tri);
    if (s.spine) line(s.spine, M.spine);
    (s.trace || []).forEach((t) => line(t, M.trace));
    plane.visible = planeEdge.visible = !!s.plane;
    if (s.plane) {
      const pos = []; s.plane.q.forEach((p) => pos.push(p[0], p[1], p[2]));
      setGeo(plane.geometry, pos, [0, 1, 2, 0, 2, 3]);
      planeEdge.geometry.setFromPoints(s.plane.q.map(V));
    }
    cyl.end(); sph.end(); dyn.end(); lines.end();
    renderer.render(scene, camera);
  }
  /* screen position (in the 360 x 300 frame of the SVG) of a world point, for the plane label */
  function project(p) {
    const v = V(p).project(camera);
    return [(v.x + 1) / 2 * 360, (1 - v.y) / 2 * 300];
  }
  function dispose() {
    renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) {}
    canvas.remove();
  }
  return { canvas, render, project, dispose };
}

window.RTPlanes3D = { make };
