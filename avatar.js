// A small stylized 3D figure of me, built from primitives with three.js.
// Reads scroll/cursor state from window.__stage (set by the page script).
import * as THREE from './vendor/three.module.min.js';

const canvas = document.getElementById('scene');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = window.__stage || {};

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { console.warn('WebGL unavailable', e); }

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  const CAM_DIST = 10.5, LOOK_Y = 1.5;
  camera.position.set(0, 1.9, CAM_DIST);
  camera.lookAt(0, LOOK_Y, 0);

  /* ---------- light: warm key, cool rim, soft fill ---------- */
  scene.add(new THREE.HemisphereLight(0xdfe6ff, 0x1a1410, 0.9));
  const key = new THREE.DirectionalLight(0xffe2c4, 2.4);
  key.position.set(3.5, 5.5, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -2.5, right: 2.5, top: 4, bottom: -1, near: 1, far: 20 });
  key.shadow.radius = 6;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fb4ff, 2.2);
  rim.position.set(-4, 3.5, -4);
  scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0xffd9b3, 1.1);
  rim2.position.set(4, 2, -3);
  scene.add(rim2);

  /* ---------- materials ---------- */
  const M = (color, roughness = 0.7, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness: 0, ...extra });
  const skin = M(0xcf9a78, 0.6);
  const skinDark = M(0xc48d6b, 0.62);
  const hair = M(0x17120f, 0.55);
  const dark = M(0x1c1612, 0.6);
  const white = M(0xf7f5f0, 0.35);
  const pupil = M(0x1a1310, 0.25);
  const lip = M(0x9e6352, 0.6);
  const jeans = M(0x34405a, 0.85);
  const shoe = M(0xe9e6df, 0.6);
  const sole = M(0x3a3632, 0.8);
  const frameMat = new THREE.MeshPhysicalMaterial({ color: 0xc9c2e6, roughness: 0.18, metalness: 0, transparent: true, opacity: 0.88, clearcoat: 1, clearcoatRoughness: 0.15 });
  const lens = new THREE.MeshPhysicalMaterial({ color: 0xeef0ff, roughness: 0.05, transparent: true, opacity: 0.14, side: THREE.DoubleSide });

  // T-shirt: white with the grey dotted chevron band from my favourite tee
  function shirtTexture() {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#f3f1ec'; g.fillRect(0, 0, 1024, 512);
    const vOff = x => { const u = x / 1024, d = Math.min(u, 1 - u); return Math.max(0, 1 - d / 0.26) * 120; };
    const dots = (y0, y1, col) => {
      g.fillStyle = col;
      for (let x = 0; x < 1024; x += 12) for (let y = y0; y < y1; y += 12) {
        g.beginPath(); g.arc(x + ((y / 12) % 2) * 6, y + vOff(x), 3.3, 0, Math.PI * 2); g.fill();
      }
    };
    dots(150, 222, '#b9b6b2');
    g.fillStyle = '#c9c6c2'; for (let x = 0; x < 1024; x += 2) { g.fillRect(x, 236 + vOff(x), 2, 7); g.fillRect(x, 252 + vOff(x), 2, 4); }
    dots(268, 420, '#bfbcb8');
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  }
  const shirt = M(0xffffff, 0.8, { map: shirtTexture() });
  const sleeve = M(0xf2f0eb, 0.8);

  const mesh = (geo, mat, parent, pos = [0, 0, 0], rot = [0, 0, 0], scl = [1, 1, 1]) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(...pos); m.rotation.set(...rot); m.scale.set(...scl);
    m.castShadow = true; m.receiveShadow = true;
    parent.add(m); return m;
  };
  const group = (parent, pos = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...pos); parent.add(g); return g; };
  const sphere = (r, w = 32, h = 24) => new THREE.SphereGeometry(r, w, h);
  const capsule = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 20);

  /* ---------- figure ---------- */
  const root = group(scene);
  const body = group(root);

  // base: a thin disc with a warm edge, and a soft contact shadow
  const base = mesh(new THREE.CylinderGeometry(0.92, 0.96, 0.07, 64), M(0x121722, 0.5), root, [0, -0.04, 0]);
  base.castShadow = false;
  mesh(new THREE.TorusGeometry(0.94, 0.008, 8, 96), new THREE.MeshBasicMaterial({ color: 0xffd9b3, transparent: true, opacity: 0.35 }), root, [0, 0.0, 0], [Math.PI / 2, 0, 0]).castShadow = false;
  const shadowCatcher = new THREE.Mesh(new THREE.CircleGeometry(0.9, 48), new THREE.ShadowMaterial({ opacity: 0.45 }));
  shadowCatcher.rotation.x = -Math.PI / 2; shadowCatcher.position.y = 0.002; shadowCatcher.receiveShadow = true; root.add(shadowCatcher);

  // legs + shoes
  for (const s of [-1, 1]) {
    mesh(capsule(0.165, 0.34), jeans, body, [s * 0.18, 0.44, 0]);
    mesh(capsule(0.12, 0.2), shoe, body, [s * 0.19, 0.12, 0.06], [Math.PI / 2, 0, 0], [1.05, 1, 0.85]);
    mesh(new THREE.BoxGeometry(0.25, 0.04, 0.46), sole, body, [s * 0.19, 0.03, 0.06]);
  }
  mesh(new THREE.CylinderGeometry(0.36, 0.35, 0.22, 40), jeans, body, [0, 0.73, 0], [0, 0, 0], [1, 1, 0.74]);

  // torso
  const torso = group(body, [0, 0.8, 0]);
  mesh(new THREE.CylinderGeometry(0.43, 0.39, 0.74, 48, 1, false), shirt, torso, [0, 0.37, 0], [0, 0, 0], [1, 1, 0.72]);
  mesh(new THREE.SphereGeometry(0.43, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), sleeve, torso, [0, 0.74, 0], [0, 0, 0], [1, 0.36, 0.72]);
  mesh(new THREE.TorusGeometry(0.14, 0.028, 10, 28), sleeve, torso, [0, 0.86, 0.01], [Math.PI / 2, 0, 0], [1.1, 0.8, 1]);

  // arms: shoulder -> upper arm -> elbow -> forearm -> hand
  function arm(side) {
    const sh = group(torso, [side * 0.42, 0.68, 0]);
    mesh(capsule(0.135, 0.14), sleeve, sh, [side * 0.02, -0.1, 0]);
    mesh(capsule(0.092, 0.24), skin, sh, [0, -0.28, 0]);
    const el = group(sh, [0, -0.44, 0]);
    mesh(capsule(0.088, 0.24), skin, el, [0, -0.15, 0]);
    const hand = group(el, [0, -0.35, 0]);
    mesh(sphere(0.11), skin, hand, [0, 0, 0], [0, 0, 0], [0.9, 1.05, 0.75]);
    mesh(capsule(0.04, 0.06), skin, hand, [side * -0.09, 0.02, 0.05], [0, 0, side * 0.6]);
    return { sh, el, hand };
  }
  const armL = arm(-1), armR = arm(1); // armR = on screen right

  // head
  const neck = group(torso, [0, 0.84, 0]);
  mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.24, 20), skin, neck, [0, 0.06, 0]);
  const head = group(neck, [0, 0.62, 0.02]);
  const skull = mesh(sphere(0.62, 48, 36), skin, head, [0, 0, 0], [0, 0, 0], [0.95, 1.06, 0.95]);
  for (const s of [-1, 1]) mesh(sphere(0.12), skin, head, [s * 0.59, -0.02, 0], [0, 0, 0], [0.45, 1, 0.75]);

  // eyes (scaled for blinking)
  const eyes = [];
  for (const s of [-1, 1]) {
    const e = group(head, [s * 0.2, 0.03, 0.5]);
    mesh(sphere(0.085, 24, 16), white, e, [0, 0, 0], [0, 0, 0], [1.1, 0.95, 0.55]);
    const p = mesh(sphere(0.052, 20, 14), pupil, e, [0, -0.005, 0.035], [0, 0, 0], [1, 1, 0.6]);
    mesh(sphere(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }), e, [0.018, 0.018, 0.068]);
    eyes.push({ g: e, p });
    // eyebrows: a little furrowed, one raised (like the photo)
    mesh(capsule(0.028, 0.15), hair, head, [s * 0.21, s > 0 ? 0.2 : 0.185, 0.54], [0, 0, Math.PI / 2 + s * (s > 0 ? 0.18 : 0.08)]);
  }

  // glasses: two rounded-rect frames, lenses, bridge, temples
  function roundedRect(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s;
  }
  const glasses = group(head, [0, 0.03, 0.6]);
  for (const s of [-1, 1]) {
    const outer = roundedRect(0.34, 0.25, 0.06), inner = roundedRect(0.27, 0.18, 0.04);
    outer.holes.push(inner);
    const fg = new THREE.ExtrudeGeometry(outer, { depth: 0.035, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 8 });
    fg.translate(0, 0, -0.02);
    mesh(fg, frameMat, glasses, [s * 0.205, 0, 0], [0, s * -0.12, 0]);
    mesh(new THREE.ShapeGeometry(roundedRect(0.27, 0.18, 0.04)), lens, glasses, [s * 0.205, 0, -0.005], [0, s * -0.12, 0]).castShadow = false;
    const temple = mesh(new THREE.BoxGeometry(0.03, 0.035, 0.56), frameMat, glasses, [s * 0.4, 0.05, -0.3], [0, s * 0.18, 0]);
  }
  mesh(new THREE.BoxGeometry(0.08, 0.03, 0.03), frameMat, glasses, [0, 0.05, 0.02]);

  // nose, mustache, lip, goatee
  mesh(sphere(0.075, 20, 16), skinDark, head, [0, -0.12, 0.6], [0, 0, 0], [1, 1.15, 0.9]);
  mesh(sphere(0.04, 12, 10), skinDark, head, [-0.05, -0.17, 0.58]);
  mesh(sphere(0.04, 12, 10), skinDark, head, [0.05, -0.17, 0.58]);
  const stache = group(head, [0, -0.255, 0.565]);
  mesh(capsule(0.032, 0.16), dark, stache, [0, 0, 0], [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) mesh(capsule(0.026, 0.06), dark, stache, [s * 0.12, -0.035, -0.02], [0, s * -0.35, s * -0.9]);
  mesh(sphere(0.07, 20, 12), lip, head, [0, -0.315, 0.545], [0, 0, 0], [1.3, 0.4, 0.5]);
  mesh(sphere(0.055, 16, 12), dark, head, [0, -0.43, 0.49], [0, 0, 0], [1.1, 0.75, 0.55]);

  // hair: a displaced cap set high (so the forehead shows) + rounded clumps swept up and to one side
  const capGeo = new THREE.SphereGeometry(0.66, 64, 32, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const pos = capGeo.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const n = v.clone().normalize();
    v.addScaledVector(n, 0.025 * Math.sin(n.x * 15 + n.z * 4) * Math.cos(n.z * 11 - n.y * 6) + 0.06 * Math.max(0, n.y));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  capGeo.computeVertexNormals();
  const hairG = group(head, [0, 0.05, -0.03]);
  mesh(capGeo, hair, hairG, [0, 0, 0], [-0.62, 0, 0], [0.99, 1.02, 1.03]);
  for (const s of [-1, 1]) mesh(sphere(0.3, 24, 16), hair, hairG, [s * 0.46, 0.0, -0.2], [0, 0, s * 0.2], [0.33, 0.8, 1.05]);
  const clump = new THREE.CapsuleGeometry(0.075, 0.17, 6, 12);
  const rnd = (() => { let q = 23; return () => (q = (q * 16807) % 2147483647) / 2147483647; })();
  const Y = new THREE.Vector3(0, 1, 0), sweep = new THREE.Vector3(-0.45, 0.75, -0.35).normalize();
  for (let i = 0; i < 110; i++) {
    // points on the upper scalp, biased toward the front
    const az = (rnd() * 2 - 1) * Math.PI * 0.95, polar = 0.15 + rnd() * 0.85;
    const n = new THREE.Vector3(Math.sin(az) * Math.sin(polar), Math.cos(polar), Math.cos(az) * Math.sin(polar)).normalize();
    if (n.y < 0.3 || (n.z < -0.3 && n.y < 0.55)) continue;
    const front = Math.max(0, n.z);
    const jit = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.7);
    const dir = n.clone().multiplyScalar(0.55).add(sweep.clone().multiplyScalar(0.8 + front * 0.6)).add(jit).normalize();
    const big = rnd() < 0.3 ? 1.35 : 1;
    const m = mesh(clump, hair, hairG, [0, 0, 0], [0, 0, 0], [(1.1 + rnd() * 0.5) * big, (0.65 + rnd() * 0.4 + front * 0.3) * big, 0.75 * big]);
    m.quaternion.setFromUnitVectors(Y, dir);
    m.rotateY(rnd() * Math.PI);
    m.position.copy(n.multiplyScalar(0.6 + front * 0.03)).addScaledVector(dir, 0.1);
  }
  /* ---------- poses ---------- */
  // [shoulder x,y,z, elbow x,y,z] for the screen-right arm (side +1)
  const POSES = {
    idle:    [0.05, 0, 0.12, -0.12, 0, 0.05],
    wave:    [0, 0, 2.55, 0, 0, 0.35],
    think:   [-1.6, -0.2, -0.4, -1.3, 0, 0],
    point:   [-1.25, 0.2, 0.9, -0.2, 0, 0]
  };
  const cur = POSES.idle.slice();
  let action = 'wave', actionUntil = performance.now() + 2600, nextGlasses = performance.now() + 9000;
  let nextBlink = performance.now() + 2200, blinkT = 0;
  stage.wave = () => { action = 'wave'; actionUntil = performance.now() + 2400; };
  stage.act = (name, ms = 1600) => { action = name; actionUntil = performance.now() + ms; };

  /* ---------- sizing ---------- */
  function size() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 640 ? 34 : 28;
    camera.updateProjectionMatrix();
  }
  size(); addEventListener('resize', size);
  canvas.classList.add('ready');

  /* ---------- loop ---------- */
  const st = { yaw: 0, pitch: 0, ox: 0, oy: 0, scale: 1, dim: 0, lean: 0 };
  let thinkW = 0, hx = 0, hy = 0, lastY = scrollY, last = performance.now(), running = true;
  const clock0 = performance.now();
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { last = performance.now(); requestAnimationFrame(frame); } });

  function frame(now) {
    if (!running) return;
    const dt = Math.min(50, now - last) / 1000; last = now;
    const t = reduce ? 0 : (now - clock0) / 1000;
    const k = 1 - Math.pow(0.002, dt);  // smoothing
    for (const key of ['yaw', 'pitch', 'ox', 'oy', 'scale', 'dim']) {
      const target = stage[key + 'T'] ?? (key === 'scale' || key === 'dim' ? 1 : 0);
      st[key] += (target - st[key]) * k;
    }
    const vel = (scrollY - lastY) / innerHeight; lastY = scrollY;
    st.lean += ((reduce ? 0 : Math.max(-0.25, Math.min(0.25, vel * 4))) - st.lean) * (1 - Math.pow(0.02, dt));

    // place the figure on screen
    const visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * CAM_DIST;
    const visW = visH * camera.aspect;
    root.position.set(st.ox * visW, -st.oy * visH, 0);
    root.scale.setScalar(st.scale);
    root.rotation.y = st.yaw + (reduce ? 0 : Math.sin(t * 0.4) * 0.08);
    canvas.style.opacity = st.dim;

    // idle life
    const breath = Math.sin(t * 1.7);
    torso.scale.set(1 + breath * 0.008, 1 + breath * 0.012, 1 + breath * 0.008);
    body.rotation.z = Math.sin(t * 0.8) * 0.015;
    body.rotation.x = st.lean * 0.35;
    torso.rotation.x = st.lean * 0.3;

    // head follows the cursor
    const mx = stage.mx || 0, my = stage.my || 0;
    hx += ((mx * 0.9 - root.rotation.y * 0.4) - hx) * k;
    hy += (my * 0.45 - hy) * k;
    head.rotation.y = THREE.MathUtils.clamp(hx, -0.7, 0.7);
    head.rotation.x = THREE.MathUtils.clamp(hy, -0.3, 0.35) + Math.sin(t * 1.1) * 0.02;
    head.rotation.z = Math.sin(t * 0.7) * 0.03;
    for (const e of eyes) { e.p.position.x = mx * 0.022; e.p.position.y = -0.005 - my * 0.02; }

    // blink
    if (!reduce && now > nextBlink) { blinkT = now; nextBlink = now + 2400 + Math.random() * 3200; }
    const b = (now - blinkT) / 140; const lid = b < 1 ? 1 - Math.sin(b * Math.PI) * 0.92 : 1;
    for (const e of eyes) e.g.scale.y = lid;

    // right arm actions: wave on arrival / on demand, a hand-to-chin 'thinking' pose now and then
    if (!reduce && action === 'idle' && now > nextGlasses) { action = 'think'; actionUntil = now + 2600; nextGlasses = now + 11000 + Math.random() * 6000; }
    if (action !== 'idle' && now > actionUntil) action = 'idle';
    const P = POSES[reduce ? 'idle' : action];
    const ka = 1 - Math.pow(0.0006, dt);
    for (let i = 0; i < 6; i++) cur[i] += (P[i] - cur[i]) * ka;
    armR.sh.rotation.set(cur[0], cur[1], cur[2]);
    armR.el.rotation.set(cur[3], cur[4], cur[5] + (action === 'wave' ? Math.sin(t * 9) * 0.45 : 0));
    // left arm: relaxed swing
    armL.sh.rotation.set(0.05 + Math.sin(t * 0.8) * 0.03, 0, -0.12 - breath * 0.01);
    armL.el.rotation.set(-0.12, 0, -0.05);
    thinkW += ((action === 'think' ? 1 : 0) - thinkW) * ka;
    head.rotation.x += thinkW * 0.07; head.rotation.z -= thinkW * 0.1;

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
