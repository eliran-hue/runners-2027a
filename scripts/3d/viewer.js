/* 3D view for the skeleton & muscle simulator (skeleton.js loads this file on demand).
   Model: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan; simplified for the web.
   The packed model (anatomy3d.bin) holds the right side and the midline; the left side is mirrored here. */
import { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, BufferGeometry, BufferAttribute,
  MeshStandardMaterial, Mesh, Group, Raycaster, Vector2, Vector3, Box3, Color, Sprite, SpriteMaterial, CanvasTexture, SRGBColorSpace } from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const C = {
  bone: 0xEFE6D2, boneMus: 0xE6DCC4, mus: 0xC4574A, musDeep: 0xB24A52,
  onBone: 0x2563EB, onMus: 0xEF3B24, ok: 0x059669, bad: 0xDC2626, badMus: 0x7C3AED,
  mo: 0x3B82F6, mi: 0xF59E0B, par: 0x93B4F5, ax: 0x93B4F5, ap: 0xF5C27A
};
/* Muscles drawn in parts when selected (the trapezius: upper / middle / lower, as in unit 5). The parts are split by two
   lines on the back, in model coordinates (mm; y up, x = side, |x| from the midline): C7 to the acromion (upper | middle),
   and T4/T5 to the root of the scapular spine, then along the spine to the acromion (middle | lower). */
const BANDS = {
  trap: { keys: ["up", "mid", "low"], names: ["עליון", "אמצעי", "תחתון"], cols: [0xF0806E, 0xD93A26, 0x9B1C10] }
};
const BAND_GLSL = `
  float ax = abs(vBP.x);
  float y1 = 1394.0 - 0.2216 * ax;
  float y2 = ax < 65.0 ? 1284.0 + 0.523 * ax : 1318.0 + 0.382 * (ax - 65.0);
  float k = vBP.y > y1 ? 0.0 : (vBP.y > y2 ? 1.0 : 2.0);
  vec3 bc = k < 0.5 ? uBC0 : (k < 1.5 ? uBC1 : uBC2);
  float f = (uBFocus < -0.5 || abs(k - uBFocus) < 0.5) ? 1.0 : 0.25;
  diffuseColor.rgb = mix(vec3(0.86, 0.83, 0.80), bc, f);
  float e = min(abs(vBP.y - y1), abs(vBP.y - y2));
  if (e < 2.2) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0), 0.9);`;
function bandMaterial(u) {
  const mat = new MeshStandardMaterial({ color: C.mus, roughness: 0.62, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vBP;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvBP = (modelMatrix * vec4(transformed, 1.0)).xyz;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vBP;\nuniform float uBand, uBFocus;\nuniform vec3 uBC0, uBC1, uBC2;")
      .replace("#include <color_fragment>", "#include <color_fragment>\nif (uBand > 0.5) {" + BAND_GLSL + "\n}");
  };
  return mat;
}
function bandOf(id, x, y) {   /* the same split as BAND_GLSL, for placing the labels */
  const ax = Math.abs(x), y1 = 1394 - 0.2216 * ax, y2 = ax < 65 ? 1284 + 0.523 * ax : 1318 + 0.382 * (ax - 65);
  return y > y1 ? 0 : y > y2 ? 1 : 2;
}
function labelTex(text, col) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 96; const g = c.getContext("2d");
  g.fillStyle = "#" + col.toString(16).padStart(6, "0"); g.strokeStyle = "#ffffff"; g.lineWidth = 8;
  g.beginPath(); g.roundRect(8, 8, 240, 80, 40); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.font = "800 50px Assistant, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.direction = "rtl";
  g.fillText(text, 128, 52);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
}
const BONES_AX = new Set(["skull", "spineC", "spineT", "spineL", "sacrum", "coccyx", "sternum", "ribsTrue", "ribsFalse", "ribsFloat"]);

/* Marker pictures: lm = filled dot (landmark on a bone), jt = dashed ring (joint); one texture per state. */
const MK = { normal: ["#ffffff", "#2563EB"], on: ["#2563EB", "#ffffff"], ok: ["#059669", "#ffffff"], bad: ["#DC2626", "#ffffff"] };
const texCache = {};
function mkTex(kind, state) {
  const key = kind + state; if (texCache[key]) return texCache[key];
  const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d"), col = MK[state];
  g.lineWidth = 14;
  if (kind === "lm") { g.beginPath(); g.arc(64, 64, 40, 0, Math.PI * 2); g.fillStyle = col[0]; g.fill(); g.strokeStyle = col[1]; g.stroke(); }
  else {
    g.beginPath(); g.arc(64, 64, 46, 0, Math.PI * 2); g.fillStyle = state === "normal" ? "rgba(14,165,233,.28)" : col[0]; g.fill();
    g.setLineDash(state === "normal" ? [20, 9] : []); g.strokeStyle = state === "normal" ? "#0284C7" : col[1]; g.stroke();
  }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return (texCache[key] = t);
}
function parse(buf) {
  const dv = new DataView(buf), jl = dv.getUint32(0, true);
  const man = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, jl)));
  let off = 4 + jl; const out = [];
  const pad = (n) => (n + 3) & ~3;
  for (const p of man.parts) {
    const q = new Int16Array(buf, off, p.v * 3); off += pad(p.v * 6);
    const idx = p.i32 ? new Uint32Array(buf, off, p.t * 3) : new Uint16Array(buf, off, p.t * 3); off += pad(p.t * 3 * (p.i32 ? 4 : 2));
    const pos = new Float32Array(p.v * 3), mn = man.min, sc = man.scale;
    for (let i = 0; i < p.v; i++) {
      const x = (q[i * 3] + 32767) * sc[0] + mn[0], y = (q[i * 3 + 1] + 32767) * sc[1] + mn[1], z = (q[i * 3 + 2] + 32767) * sc[2] + mn[2];
      pos[i * 3] = x - man.x0; pos[i * 3 + 1] = z; pos[i * 3 + 2] = -y;   /* to y-up, centred on the midline, front = +z */
    }
    out.push({ id: p.id, mirror: !!p.m, pos, idx });
  }
  out.marks = (man.marks || []).map((m) => ({ id: m.id, k: m.k, s: m.s || 1, p: m.p.map((q) => [q[0] - man.x0, q[2], -q[1]]) }));
  return out;
}
function geom(pos, idx, mirror) {
  const g = new BufferGeometry();
  if (mirror) {
    const p = pos.slice(); for (let i = 0; i < p.length; i += 3) p[i] = -p[i];
    const ix = idx.slice(); for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
    g.setAttribute("position", new BufferAttribute(p, 3)); g.setIndex(new BufferAttribute(ix, 1));
  } else { g.setAttribute("position", new BufferAttribute(pos, 3)); g.setIndex(new BufferAttribute(idx, 1)); }
  g.computeVertexNormals(); g.computeBoundingSphere();
  return g;
}

export function create(el, opts) {
  const muscles = new Set(opts.muscles || []), deep = new Set(opts.deep || []);
  let renderer;
  try { renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: !!opts.keep }); }
  catch (e) { return Promise.reject(e); }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const canvas = renderer.domElement; canvas.className = "sk3d-canvas"; el.appendChild(canvas);
  const scene = new Scene(), camera = new PerspectiveCamera(28, 1, 10, 20000);
  scene.add(new HemisphereLight(0xffffff, 0x8C7B66, 1.25));
  const key = new DirectionalLight(0xffffff, 1.7); key.position.set(0.4, 0.6, 1); camera.add(key); scene.add(camera);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.12; controls.rotateSpeed = 0.8; controls.screenSpacePanning = true;
  const root = new Group(); scene.add(root);
  const byId = {}; const all = [];
  const marks = []; let showMarks = false;
  const bandU = { uBand: { value: 0 }, uBFocus: { value: -1 }, uBC0: { value: new Color() }, uBC1: { value: new Color() }, uBC2: { value: new Color() } };
  const bandLabels = [];
  let sys = "bone", layer = 1, st = {}, groups = false, raf = 0, center = new Vector3(), dist = 3000;

  function render() { raf = 0; controls.update(); renderer.render(scene, camera); if (opts.onView) opts.onView(); }
  function req() { if (!raf) raf = requestAnimationFrame(render); }
  controls.addEventListener("change", req);
  function size() {
    const w = el.clientWidth || 300, h = el.clientHeight || 500;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); req();
  }
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(size) : null; if (ro) ro.observe(el); else window.addEventListener("resize", size);

  function view(name) {
    const d = dist, t = center;
    const dir = name === "back" ? [0, 0, -1] : name === "side" ? [-1, 0, 0] : name === "side2" ? [1, 0, 0] : [0, 0, 1];
    camera.position.set(t.x + dir[0] * d, t.y + d * 0.04, t.z + dir[2] * d); controls.target.copy(t); camera.up.set(0, 1, 0); controls.update(); req();
  }
  function paint() {
    const focus = sys === "mus" && !!(st.on || st.ok) && !st.quizHide;
    for (const m of all) {
      const id = m.userData.id, isM = muscles.has(id);
      let vis = isM ? (sys === "mus" && (layer === 1 || deep.has(id))) : true;
      m.visible = vis; if (!vis) continue;
      let col = isM ? (deep.has(id) ? C.musDeep : C.mus) : (sys === "mus" ? C.boneMus : (groups ? (BONES_AX.has(id) ? C.ax : C.ap) : C.bone));
      let op = 1;
      if (!isM && (st.par || []).indexOf(id) >= 0) col = C.par;
      if (!isM && (st.mo || []).indexOf(id) >= 0) col = C.mo;
      if (!isM && (st.mi || []).indexOf(id) >= 0) col = C.mi;
      if (id === st.on) col = isM ? C.onMus : C.onBone;
      if (id === st.ok) col = C.ok;
      if (id === st.bad) col = isM ? C.badMus : C.bad;
      if (isM && focus) op = (id === st.on || id === st.ok) ? 0.55 : (id === st.bad ? 0.8 : 0.14);
      if (m.userData.band && st.band && st.band.id === id) op = Math.max(op, 0.9);   /* the parts must be easy to see */
      const mat = m.material; mat.color.setHex(col);
      const tr = op < 1; if (mat.transparent !== tr) { mat.transparent = tr; mat.needsUpdate = true; }
      mat.opacity = op; mat.depthWrite = !tr;
      m.renderOrder = tr ? 2 : 0;
    }
    const bd = sys === "mus" && st.band && BANDS[st.band.id] ? st.band : null;
    bandU.uBand.value = bd ? 1 : 0;
    if (bd) { const B = BANDS[bd.id]; bandU.uBFocus.value = B.keys.indexOf(bd.part); [0, 1, 2].forEach((i) => bandU["uBC" + i].value.setHex(B.cols[i])); }
    for (const l of bandLabels) {
      l.visible = !!bd && bd.id === l.userData.of;
      if (l.visible) l.material.opacity = bd.part && bd.part !== l.userData.part ? 0.45 : 1;
    }
    for (const s of marks) {
      const id = s.userData.id; s.visible = showMarks && sys === "bone"; if (!s.visible) continue;
      const state = id === st.ok ? "ok" : id === st.bad ? "bad" : id === st.on ? "on" : "normal";
      if (s.userData.state !== state) { s.material.map = mkTex(s.userData.k, state); s.material.needsUpdate = true; s.userData.state = state; }
    }
    req();
  }

  /* click (not drag) picks the nearest visible part; faded muscles are skipped so the bones behind them can be clicked */
  const ray = new Raycaster(), v2 = new Vector2(); let down = null;
  canvas.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY]; });
  canvas.addEventListener("pointerup", (e) => {
    if (!down) return; const moved = Math.hypot(e.clientX - down[0], e.clientY - down[1]); down = null; if (moved > 6) return;
    const r = canvas.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(v2, camera);
    const bh = ray.intersectObjects(bandLabels.filter((s) => s.visible), false);
    if (bh.length) { if (opts.onPart) opts.onPart(bh[0].object.userData.of, bh[0].object.userData.part); return; }
    const mh = ray.intersectObjects(marks.filter((s) => s.visible), false);
    if (mh.length) { if (opts.onPick) opts.onPick(mh[0].object.userData.id, e, mh[0].object); return; }
    /* faded muscles stay clickable, so another muscle can be picked straight away */
    const hits = ray.intersectObjects(all.filter((m) => m.visible && (m.material.opacity > 0.3 || muscles.has(m.userData.id))), false);
    if (opts.onPick) opts.onPick(hits.length ? hits[0].object.userData.id : null, e, hits.length ? hits[0].object : null);
  });

  return fetch(opts.url).then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.arrayBuffer(); }).then((buf) => {
    const parsed = parse(buf);
    for (const p of parsed) {
      const sides = p.mirror ? [false, true] : [false];
      for (const mir of sides) {
        const banded = !!BANDS[p.id];
        const mesh = new Mesh(geom(p.pos, p.idx, mir), banded ? bandMaterial(bandU) : new MeshStandardMaterial({ color: C.bone, roughness: 0.62, metalness: 0 }));
        mesh.userData.id = p.id; mesh.userData.band = banded; root.add(mesh); all.push(mesh); (byId[p.id] = byId[p.id] || []).push(mesh);
      }
    }
    const box = new Box3().setFromObject(root); box.getCenter(center);
    /* a label on the back of each part (the side that is stored, x < 0), at the middle of its back-facing points */
    for (const p of parsed) {
      const B = BANDS[p.id]; if (!B) continue;
      const sum = B.keys.map(() => [0, 0, 0, 0]);
      for (let i = 0; i < p.pos.length; i += 3) {
        const x = p.pos[i], y = p.pos[i + 1], z = p.pos[i + 2]; if (z > 30) continue;
        const k = bandOf(p.id, x, y), s = sum[k]; s[0] += x; s[1] += y; s[2] += z; s[3]++;
      }
      B.keys.forEach((k, i) => {
        const s = sum[i]; if (!s[3]) return;
        const sp = new Sprite(new SpriteMaterial({ map: labelTex(B.names[i], B.cols[i]), transparent: true }));
        sp.scale.set(88, 33, 1); sp.position.set(s[0] / s[3], s[1] / s[3], s[2] / s[3] - 16); sp.renderOrder = 12; sp.visible = false;
        sp.userData = { of: p.id, part: k }; scene.add(sp); bandLabels.push(sp);
      });
    }
    for (const m of parsed.marks) for (const q of m.p) {
      const sp = new Sprite(new SpriteMaterial({ map: mkTex(m.k, "normal"), depthTest: false, transparent: true }));
      const sz = (m.k === "lm" ? 30 : 42) * Math.sqrt(m.s); sp.scale.set(sz, sz, 1); sp.position.set(q[0], q[1], q[2]); sp.renderOrder = 10; sp.visible = false;
      sp.userData = { id: m.id, k: m.k, state: "normal" }; scene.add(sp); marks.push(sp); (byId[m.id] = byId[m.id] || []).push(sp);
    }
    const h = box.max.y - box.min.y; dist = (h / 2) / Math.tan((camera.fov * Math.PI / 180) / 2) * 1.12;
    camera.near = dist / 50; camera.far = dist * 10; camera.updateProjectionMatrix();
    controls.minDistance = dist * 0.15; controls.maxDistance = dist * 2.2;
    size(); view("front"); paint();
    return {
      setSys(s) { sys = s; paint(); },
      setLayer(l) { layer = l; paint(); },
      setGroups(g) { groups = g; paint(); },
      setMarks(on) { showMarks = on; paint(); },
      setState(s) { st = s || {}; paint(); },
      view,
      has(id) { return !!byId[id]; },
      /* turn the model so the part faces the viewer (used when it is picked from the list) */
      face(id) {
        const ms = byId[id]; if (!ms || ms[0].isSprite) return;   /* markers are drawn on top, so no need to turn */
        const b = new Box3(); ms.forEach((m) => b.expandByObject(m));
        const c = new Vector3(); b.getCenter(c);
        const fromFront = camera.position.z > center.z;
        if (c.z < center.z - 35 && fromFront) view("back"); else if (c.z > center.z + 10 && !fromFront) view("front");
      },
      screen(id) {   /* where to put the name bubble */
        const ms = byId[id]; if (!ms) return null; const b = new Box3(); ms.forEach((m) => b.expandByObject(m));
        const c = new Vector3(); b.getCenter(c); c.project(camera); const r = canvas.getBoundingClientRect();
        return { x: (c.x + 1) / 2 * r.width, y: (1 - c.y) / 2 * r.height };
      },
      /* the part's outline on screen (canvas pixels), so the name label can sit beside it rather than on it */
      rect(id, only) {
        const ms = only ? [only] : byId[id]; if (!ms) return null;
        const r = canvas.getBoundingClientRect(), v = new Vector3(), b = new Box3();
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const m of ms) {
          if (!m.visible) continue;
          b.setFromObject(m);
          for (let i = 0; i < 8; i++) {
            v.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).project(camera);
            const x = (v.x + 1) / 2 * r.width, y = (1 - v.y) / 2 * r.height;
            x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
          }
        }
        return x0 === Infinity ? null : { x0, y0, x1, y1, w: r.width, h: r.height };
      },
      resize: size,
      destroy() { if (ro) ro.disconnect(); renderer.dispose(); canvas.remove(); }
    };
  });
}
window.SK3D = { create };
