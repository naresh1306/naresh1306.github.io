// A small 3D toy of Naresh, standing under the hook line with folded arms and a smile.
import * as T from './three.module.min.js';

const box = document.getElementById('toy');
const still = matchMedia('(prefers-reduced-motion:reduce)');
const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
renderer.outputColorSpace = T.SRGBColorSpace;
box.append(renderer.domElement);

const scene = new T.Scene();
const camera = new T.PerspectiveCamera(24.6, 1, 0.1, 30);
camera.position.set(0, 1.75, 7.4);
camera.lookAt(0, 1.56, 0);
scene.add(new T.HemisphereLight(0xffffff, 0xb9a49a, 1.9));
const key = new T.DirectionalLight(0xfff1e0, 2.3); key.position.set(2.5, 4, 5); scene.add(key);
const rim = new T.DirectionalLight(0xdfe8f2, 1.1); rim.position.set(-3, 3, -4); scene.add(rim);

const mat = (color, rough = 0.7) => new T.MeshStandardMaterial({ color, roughness: rough });
const skin = mat(0xb9784f), hair = mat(0x1a1512, 0.75), jeans = mat(0x2c3c5e), shoe = mat(0xf4f1ec), frame = mat(0x33201c, 0.35);
const add = (parent, geo, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) => {
  const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); parent.add(o); return o;
};
const ball = new T.SphereGeometry(1, 32, 24);
const canvasTexture = (w, h, paint) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
};

// navy, white and beige checks, like the shirt in the photo
const checks = (rx, ry) => {
  const t = canvasTexture(128, 128, g => {
    g.fillStyle = '#f3ede4'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#d9b99a'; g.fillRect(64, 0, 30, 128); g.fillRect(0, 64, 128, 30);
    g.fillStyle = '#232c55'; g.globalAlpha = 0.62; g.fillRect(8, 0, 34, 128); g.fillRect(0, 8, 128, 34);
    g.globalAlpha = 1; g.fillRect(8, 8, 34, 34); g.fillRect(108, 0, 4, 128); g.fillRect(0, 108, 128, 4);
  });
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry);
  return new T.MeshStandardMaterial({ map: t, roughness: 0.85 });
};
const shirt = checks(5, 2.4), sleeve = checks(2, 1.3);

// face painted on the head: x = 512 is the front, one radian is 326 px
const face = (smile, whistle) => canvasTexture(2048, 1024, g => {
  g.fillStyle = '#c4845a'; g.fillRect(0, 0, 2048, 1024);
  const F = 512;
  g.fillStyle = '#d2916a'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(F + s * 150, 590, 62, 40, 0, 0, 7); g.fill(); }
  // beard
  const beard = (d, a) => { g.globalAlpha = a; g.fillStyle = '#2a1e18'; g.beginPath(); g.moveTo(F - 500, 470); g.lineTo(F - 420 + d, 470);
    g.bezierCurveTo(F - 400 + d, 640 + d, F - 270, 720 + d, F - 175, 700 + d); g.bezierCurveTo(F - 165, 640 + d, F - 90, 604 + d * 0.5, F, 616 + d * 0.5);
    g.bezierCurveTo(F + 90, 604 + d * 0.5, F + 165, 640 + d, F + 175, 700 + d); g.bezierCurveTo(F + 270, 720 + d, F + 400 - d, 640 + d, F + 420 - d, 470);
    g.lineTo(F + 500, 470); g.lineTo(F + 500, 830); g.lineTo(F - 500, 830); g.fill(); g.globalAlpha = 1; };
  beard(-22, 0.3); beard(-10, 0.4); beard(2, 0.95);
  // eyes and brows
  for (const s of [-1, 1]) {
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(F + s * 118, 492, 44, smile ? 24 : 32, 0, 0, 7); g.fill();
    g.fillStyle = '#1b110d'; g.beginPath(); g.arc(F + s * 116, 492, 23, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(F + s * 116 + 8, 484, 7, 0, 7); g.fill();
    g.strokeStyle = '#17110d'; g.lineWidth = 22; g.lineCap = 'round'; const up = smile && s > 0 ? 24 : 0;
    g.beginPath(); g.moveTo(F + s * 60, 402 - up * 0.4); g.quadraticCurveTo(F + s * 120, 372 - up, F + s * 185, 402 - up); g.stroke();
  }
  // mouth: a wide closed-teeth smile at rest, an open grin while running
  if (whistle) { // lips pursed into a small round o
    g.fillStyle = '#b5685a'; g.beginPath(); g.ellipse(F + 14, 684, 40, 36, 0, 0, 7); g.fill();
    g.fillStyle = '#2a0f0d'; g.beginPath(); g.ellipse(F + 14, 684, 17, 16, 0, 0, 7); g.fill(); return;
  }
  g.fillStyle = '#7a2f2a'; g.beginPath();
  if (smile) { g.moveTo(F - 100, 668); g.quadraticCurveTo(F, 704, F + 112, 654); g.quadraticCurveTo(F + 20, 768, F - 100, 668); }
  else { g.moveTo(F - 84, 664); g.quadraticCurveTo(F, 680, F + 84, 664); g.quadraticCurveTo(F, 806, F - 84, 664); }
  g.fill(); g.save(); g.clip(); g.fillStyle = '#fffdf8'; g.fillRect(F - 120, 640, 240, smile ? 74 : 50); g.restore();
});
const faces = { rest: face(true), run: face(false), whistle: face(true, true) };

const body = new T.Group(); scene.add(body);
const upper = new T.Group(); body.add(upper);
// torso
const cut = [[0, 1.6], [0.12, 1.58], [0.26, 1.52], [0.34, 1.42], [0.365, 1.25], [0.36, 1.05], [0.375, 0.86], [0.385, 0.76], [0.34, 0.755]].map(q => new T.Vector2(q[0], q[1]));
add(upper, new T.LatheGeometry(cut.reverse(), 36), shirt, 0, 0, 0, 1.02, 1, 0.8);
add(upper, new T.CapsuleGeometry(0.13, 0.16, 6, 16), skin, 0, 1.55, 0.02);
const chest = add(upper, new T.ConeGeometry(0.13, 0.32, 3), skin, 0, 1.4, 0.235, 1, 1, 0.35); chest.rotation.set(-0.24, 0, Math.PI);
for (const s of [-1, 1]) { const c = add(upper, new T.BoxGeometry(0.2, 0.09, 0.05), sleeve, s * 0.13, 1.56, 0.2); c.rotation.set(-0.35, s * 0.35, s * -0.75); }
add(body, new T.CapsuleGeometry(0.27, 0.08, 6, 20), jeans, 0, 0.8, 0, 1.02, 0.8, 0.8);

// head
const head = new T.Group(); head.position.set(0, 2.05, 0.02); upper.add(head);
const skull = add(head, new T.SphereGeometry(0.52, 48, 36), new T.MeshStandardMaterial({ map: faces.rest, roughness: 0.65 }), 0, 0, 0, 0.94, 1.04, 0.95);
for (const s of [-1, 1]) add(head, ball, skin, s * 0.49, -0.03, -0.02, 0.07, 0.12, 0.09);
add(head, ball, skin, 0, -0.06, 0.5, 0.07, 0.075, 0.07);
const cap = add(head, new T.SphereGeometry(0.548, 40, 24, 0, Math.PI * 2, 0, Math.PI * 0.46), hair, 0, 0.02, -0.03, 0.955, 1.06, 0.975); cap.rotation.x = -0.4;
for (const s of [-1, 1]) add(head, ball, hair, s * 0.445, 0.14, 0.02, 0.07, 0.2, 0.2);
[[-0.2, 0.43, 0.26, 0.26, 0.12, 0.2, 0.42], [0.04, 0.485, 0.26, 0.28, 0.115, 0.2, 0.08], [0.24, 0.42, 0.24, 0.22, 0.11, 0.2, -0.42], [0.02, 0.52, 0.02, 0.4, 0.1, 0.36, 0]]
  .forEach(([x, y, z, a, b, c, r]) => { add(head, ball, hair, x, y, z, a, b, c).rotation.z = r; });
// glasses: flat-top frames with amber lenses
const lensShape = grow => { const s = new T.Shape(), w = 0.142 + grow, h = 0.088 + grow, r = 0.065; s.moveTo(-w, h); s.lineTo(w, h); s.lineTo(w, -h + r); s.quadraticCurveTo(w, -h, w - r, -h); s.lineTo(-w + r, -h); s.quadraticCurveTo(-w, -h, -w, -h + r); s.closePath(); return s; };
const amber = new T.MeshStandardMaterial({ color: 0xd9772a, transparent: true, opacity: 0.42, roughness: 0.1 });
const ringShape = lensShape(0.024); ringShape.holes.push(lensShape(-0.004));
const ringGeo = new T.ExtrudeGeometry(ringShape, { depth: 0.04, bevelEnabled: false }), lensGeo = new T.ShapeGeometry(lensShape(0));
for (const s of [-1, 1]) {
  const g = new T.Group(); g.position.set(s * 0.175, 0.035, 0.475); g.rotation.y = s * 0.26; head.add(g);
  add(g, ringGeo, frame); add(g, lensGeo, amber, 0, 0, 0.02);
  const arm = add(head, new T.BoxGeometry(0.03, 0.045, 0.48), frame, s * 0.43, 0.09, 0.22); arm.rotation.y = s * -0.28;
}
add(head, new T.BoxGeometry(0.07, 0.04, 0.045), frame, 0, 0.085, 0.518);

// limbs are drawn between joints, so any pose is just a set of points
const limb = (r, m, parent) => { const o = new T.Mesh(new T.CapsuleGeometry(r, 1, 6, 16), m); parent.add(o); o.userData.r = r; return o; };
const up = new T.Vector3(0, 1, 0), tmp = new T.Vector3();
const span = (o, a, b) => { tmp.subVectors(b, a); const l = tmp.length(); o.position.addVectors(a, b).multiplyScalar(0.5); o.scale.y = l / (1 + o.userData.r * 0.6); o.quaternion.setFromUnitVectors(up, tmp.normalize()); };
const V = (x, y, z) => new T.Vector3(x, y, z);
const sides = [-1, 1].map(s => {
  const foot = new T.Group(); body.add(foot);
  add(foot, ball, shoe, 0, 0.0, 0.07, 0.115, 0.085, 0.2); add(foot, new T.BoxGeometry(0.2, 0.035, 0.36), mat(0xd8543a), 0, -0.07, 0.07);
  return { s, arm: limb(0.115, sleeve, upper), fore: limb(0.1, sleeve, upper), hand: add(upper, ball, skin, 0, 0, 0, 0.105, 0.105, 0.105), thigh: limb(0.14, jeans, body), shin: limb(0.115, jeans, body), foot };
});


// music notes for the whistle
const noteMap = double => canvasTexture(128, 128, g => {
  g.strokeStyle = g.fillStyle = '#ff6f4d'; g.lineWidth = 11; g.lineCap = 'round';
  const head = (x, y) => { g.beginPath(); g.ellipse(x, y, 17, 13, -0.4, 0, 7); g.fill(); };
  if (double) { head(34, 100); head(88, 92); g.beginPath(); g.moveTo(47, 98); g.lineTo(47, 34); g.lineTo(101, 24); g.lineTo(101, 90); g.stroke(); g.lineWidth = 18; g.beginPath(); g.moveTo(47, 38); g.lineTo(101, 28); g.stroke(); }
  else { head(50, 98); g.beginPath(); g.moveTo(63, 96); g.lineTo(63, 24); g.quadraticCurveTo(68, 48, 94, 56); g.stroke(); }
});
const maps = [noteMap(false), noteMap(true)];
const notes = [0, 1, 2].map(i => { const o = new T.Sprite(new T.SpriteMaterial({ map: maps[i % 2], transparent: true, depthTest: false })); scene.add(o); return o; });
const mix = (a, b, k) => a.clone().lerp(b, k);
let mood = '';
const pose = (run, phase, time, sit = 0, air = 0, squash = 0) => {
  // sit: 1 cross-legged on the ground, whistling. air: 1 at the top of a jump. squash: crouch before and after it
  body.scale.set(1 + squash * 0.07, 1 - squash * 0.13, 1 + squash * 0.07);
  // run: 0 standing with folded arms, 1 at full sprint
  const breathe = Math.sin(time * 2) * 0.008 * (1 - run);
  body.position.y = -0.36 * sit + run * (0.05 + Math.abs(Math.sin(phase)) * 0.1);
  upper.rotation.set(run * 0.2, run * Math.sin(phase) * 0.14, 0); upper.position.y = breathe;
  head.rotation.set(-0.06 - run * 0.12 - sit * 0.06, sit * Math.sin(time * 1.3) * 0.14, (1 - run) * (0.07 + Math.sin(time * 0.9) * 0.02) + sit * Math.sin(time * 2.6) * 0.07);
  sides.forEach(q => {
    const { s } = q, p = phase + (s > 0 ? Math.PI : 0);
    // legs
    const hip = V(s * 0.16, 0.8, 0), a = Math.sin(p) * 0.95 + 0.15, bend = 0.25 + Math.max(0, Math.sin(p - 1.9)) * 1.75;
    const knee = V(s * 0.16, 0.8 - Math.cos(a) * 0.36, Math.sin(a) * 0.36), ank = V(s * 0.15, knee.y - Math.cos(a - bend) * 0.36, knee.z + Math.sin(a - bend) * 0.36);
    const K = mix(mix(V(s * 0.21, 0.46, 0.03), V(s * 0.56, 0.66, 0.2), sit), knee, run), A = mix(mix(V(s * 0.25, 0.13, 0), V(s * -0.2, s > 0 ? 0.6 : 0.5, 0.46 + (s > 0 ? 0.1 : 0)), sit), ank, run);
    K.lerp(V(s * 0.27, 0.66, 0.33), air); A.lerp(V(s * 0.25, 0.4, 0.02), air);
    span(q.thigh, hip, K); span(q.shin, K, A); q.foot.position.copy(A).add(V(0, -0.03, 0));
    q.foot.rotation.set(run * (bend - a) * 0.75, s * 0.28 * (1 - run) - s * 1.25 * sit, s * 0.35 * sit);
    // arms
    const S = V(s * 0.37, 1.4, 0), b = -Math.sin(p) * 1.0, el = V(s * 0.47, 1.4 - Math.cos(b) * 0.33, Math.sin(b) * 0.33), ha = V(s * 0.4, el.y - Math.cos(b + 1.65) * 0.32, el.z + Math.sin(b + 1.65) * 0.32);
    const E = mix(mix(V(s * 0.5, 1.12, 0.2), V(s * 0.54, 1.1, 0.1), sit), el, run), H = mix(mix(s > 0 ? V(-0.24, 1.27, 0.4) : V(0.27, 1.13, 0.4), V(s * 0.45, 0.86, 0.27), sit), ha, run);
    E.lerp(V(s * 0.62, 1.6, 0.08), air); H.lerp(V(s * 0.6, 1.95, 0.14), air); // arms thrown up
    span(q.arm, S, E); span(q.fore, E, H); q.hand.position.copy(H);
  });
  notes.forEach((o, i) => {
    const t = (time * 0.42 + i / 3) % 1, side = i % 2 ? 1 : -1; // up and away from his lips, fading
    o.visible = sit > 0.9 && t > 0.03; o.position.set(side * (0.62 + t * 0.12) + Math.sin(t * 9 + i) * 0.05, 1.5 + t * 1.25, 0.7);
    o.scale.setScalar(0.2 + Math.min(1, t * 4) * 0.2); o.material.opacity = Math.min(1, (1 - t) * 2.5);
  });
  const m = run > 0.45 || air > 0.25 ? 'run' : sit > 0.6 ? 'whistle' : 'rest'; if (m !== mood) { mood = m; skull.material.map = faces[m]; }
};

// In the hero he sits cross-legged on the bottom edge of the maroon and whistles. When the page scrolls he
// gets up and runs. Past the hero he keeps to one side, running on the spot, and folds his arms at each stop.
const spot = document.getElementById('spot');
let w = 0, h = 0, yaw = 0, run = 0, phase = 0, speed = 0, lastY = scrollY, lastMove = -1e9, prev = 0, rest = 0;
let leap = -1; // a jump in progress, 0 to 1
let sit = 1; // 1 while he sits on the hero's bottom edge
let away = null, came = 1; // away: 0 under the hook line, 1 at the side. came: how far he has run in, 0 to 1
const size = () => { w = box.clientWidth; h = box.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); rest = 0; };
size(); addEventListener('resize', size);
addEventListener('scroll', () => {
  const d = Math.abs(scrollY - lastY); lastY = scrollY; if (d < 1) return;
  lastMove = performance.now(); speed = Math.min(1, speed + d / 260);
}, { passive: true });
// the "Let's connect" bubble: shown when the cursor comes near him, or on a tap, and it follows his head
const chat = document.getElementById('hello'), body2 = document.getElementById('toyhit');
const mouse = matchMedia('(hover:hover)');
let cx = 0, cy = 0, near = false, hide = 0, open = false;
const show = on => { if (on !== open) { open = on; chat.classList.toggle('on', on); } };
const place = (x, y, k) => {
  const top = y + h * k * (0.06 + 0.2 * sit), mid = x + w * k / 2, half = chat.offsetWidth / 2;
  const at = Math.max(half + 8, Math.min(innerWidth - half - 8, mid));
  chat.style.transform = 'translate3d(' + (at - half).toFixed(1) + 'px,' + (top - chat.offsetHeight - 12).toFixed(1) + 'px,0)';
  chat.style.setProperty('--tail', (mid - at + half).toFixed(1) + 'px');
  if (near) { const dx = Math.max(0, Math.abs(cx - mid) - w * k * 0.35), dy = Math.max(0, top - 60 - cy, cy - (y + h * k)); near = Math.hypot(dx, dy) < 70; if (near) hide = 0; }
  const wanted = near || (mouse.matches && chat.matches(':hover')) || body2.matches(':focus-visible');
  if (wanted) { hide = 0; if (came === 1) show(true); } else if (open && !held) { hide ||= performance.now(); if (performance.now() - hide > 380) show(false); }
};
let held = 0; // a tap keeps the bubble up for a few seconds
addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { cx = e.clientX; cy = e.clientY; near = true; } }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => { near = false; });
body2.addEventListener('click', e => {
  if (e.pointerType === 'touch' && !open) { e.preventDefault(); show(true); clearTimeout(held); held = setTimeout(() => { held = 0; }, 5000); }
});
const step = now => {
  requestAnimationFrame(step);
  const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
  if (document.hidden || document.querySelector('dialog[open]')) { box.style.visibility = 'hidden'; show(false); return; }
  box.style.visibility = '';
  // left side on wide screens, right side on phones, where the page has room for him
  const left = innerWidth > 700, r = spot.getBoundingClientRect(), goal = r.bottom > 70 ? 0 : 1;
  if (goal !== away) { came = away === null || still.matches ? 1 : 0; away = goal; }
  came = Math.min(1, came + dt / 0.9);
  box.style.zIndex = away ? 6 : 4; // over the category bar at the side, under the header in the hero
  const k = away ? (left ? 0.7 : 0.58) : r.height / h, e = 1 - (1 - came) * (1 - came);
  const from = left || !away ? -w * k : innerWidth, to = away ? (left ? 4 : innerWidth - w * k) : r.left + (r.width - w * k) / 2;
  // crouch, spring, land: the first and last parts of the jump are on the ground
  const fly = leap < 0 ? 0 : Math.max(0, Math.min(1, (leap - 0.2) / 0.62)), arc = Math.sin(Math.PI * fly);
  const y = (away ? innerHeight : r.bottom) - h * k * (1 + arc * 0.52);
  box.style.transform = 'translate3d(' + (from + (to - from) * e).toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + k.toFixed(3) + ')';
  place(from + (to - from) * e, y, k);
  const moving = !still.matches && (came < 0.93 || now - lastMove < 170);
  // he jumps only when he gets up from sitting in the hero; at the side he goes straight into the run
  if (moving && !away && leap < 0 && came === 1 && run < 0.08 && sit > 0.4) leap = 0;
  if (leap >= 0) { leap += dt / 0.76; if (leap >= 1) leap = -1; }
  if (!moving) speed *= Math.pow(0.002, dt);
  const go = moving && leap < 0;
  run += ((go ? 1 : 0) - run) * (1 - Math.pow(go ? 0.00002 : 0.0006, dt)); if (run < 0.002) run = 0;
  phase += dt * (10 + speed * 7) * Math.min(1, run * 1.5);
  const down = !away && !moving && run < 0.25 && leap < 0; sit = Math.max(0, Math.min(1, sit + dt * (down ? 1.8 : -7)));
  // always running the same way, into the page
  const aim = run > 0.12 || leap > 0.45 ? (left || !away ? 0.85 : -0.85) : 0.1; yaw += (aim - yaw) * (1 - Math.pow(0.0004, dt));
  if (leap < 0 && !run && Math.abs(yaw - 0.1) < 0.01 && (sit === 0 || sit === 1) && (rest = (rest + 1) % (sit ? 2 : 3))) return; // standing still needs fewer frames
  body.rotation.y = yaw; pose(run, phase, now / 1000, sit * sit * (3 - 2 * sit), leap < 0 ? 0 : Math.min(1, arc * 1.25), leap < 0 ? 0 : leap < 0.2 ? Math.sin(Math.PI * leap / 0.2 * 0.5) : leap > 0.82 ? Math.sin(Math.PI * (leap - 0.82) / 0.18) : Math.max(0, 1 - fly * 8)); renderer.render(scene, camera);
};
requestAnimationFrame(t => { prev = t; box.classList.add('in'); step(t); });
