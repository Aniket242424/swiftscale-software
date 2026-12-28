'use client';
import { useEffect, useRef } from 'react';
import { makeShapes } from '@/lib/shapes';
import { SERVICES, TEAM } from '@/lib/site';

/*
  One set of glossy beads for the whole page.
  Any element with data-form="name" is a place the beads can gather. The one nearest the
  middle of the viewport wins; the beads fly there, fill its box and scroll with it.
  World units are CSS pixels / 100, so DOM rectangles map straight onto the scene.
*/
const PX = 100;

const VERT = `
attribute vec4 bead; attribute vec3 tint;
varying vec2 q; varying vec3 c;
void main() {
  q = position.xy; c = tint;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(bead.xyz + vec3(position.xy * bead.w, 0.), 1.);
}`;
// Studio light: a key from upper left, a long softbox reflection, sky fill, warm bounce and a thin rim.
const FRAG = `
varying vec2 q; varying vec3 c;
void main() {
  float d = dot(q, q);
  float a = clamp((1. - d) / max(fwidth(d), .001) + .5, 0., 1.);
  if (a < .02) discard;
  float z = sqrt(max(0., 1. - d));
  vec3 n = vec3(q, z);
  vec3 r = reflect(vec3(0., 0., -1.), n);
  float key = max(dot(n, normalize(vec3(-.45, .7, .6))), 0.);
  float fres = pow(1. - z, 3.);
  vec3 col = c * (.3 + .3 * (n.y * .5 + .5) + 1.05 * key);
  col += c * vec3(1., .8, .65) * max(-n.y, 0.) * .16;
  float box = smoothstep(.45, .62, r.y) * smoothstep(.98, .8, r.y) * smoothstep(.75, .35, abs(r.x + .25));
  col += box * .34 + pow(max(dot(r, normalize(vec3(-.45, .7, .6))), 0.), 60.) * .7;
  col = mix(col, vec3(.72, .82, .95), fres * .16);
  gl_FragColor = linearToOutputTexel(vec4(col, a));
}`;

export default function World() {
  const host = useRef(null);

  useEffect(() => {
    let dead = false;
    let clean = () => {};
    (async () => {
      const THREE = await import('three');
      if (dead) return;
      const el = host.current;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const N = innerWidth < 800 ? 1500 : 3000;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);
      document.documentElement.classList.add('webgl');

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 80);

      // Each bead is one camera-facing square shaded as a sphere: 6 vertices and a perfect outline.
      const geo = new THREE.InstancedBufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
      const bead = new THREE.InstancedBufferAttribute(new Float32Array(N * 4), 4).setUsage(THREE.DynamicDrawUsage);
      const tint = new THREE.InstancedBufferAttribute(new Float32Array(N * 3), 3).setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('bead', bead);
      geo.setAttribute('tint', tint);
      geo.instanceCount = N;
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, alphaToCoverage: true });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      scene.add(mesh);
      const M = bead.array;
      const C = tint.array;

      let w = 1;
      let h = 1;
      const size = () => {
        w = innerWidth; h = el.clientHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.position.z = 16;
        camera.fov = (2 * Math.atan(h / PX / 2 / 16) * 180) / Math.PI;
        camera.updateProjectionMatrix();
      };
      size();
      addEventListener('resize', size);

      const shape = makeShapes(N, THREE.Color);
      const spots = [...document.querySelectorAll('[data-form]')];
      // Work the other shapes out in idle moments, so scrolling never waits for one.
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 120));
      const todo = [...new Set([...spots.map((s) => s.dataset.form), ...(document.querySelector('#services') ? [...SERVICES, ...TEAM].map((s) => s.form) : [])])];
      const ahead = () => { if (!dead && todo.length) { shape(todo.shift()); idle(ahead); } };
      ahead();
      const P = new Float32Array(N * 3);
      const V = new Float32Array(N * 3);
      const R = new Float32Array(N);
      const late = new Float32Array(N);
      const vary = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        vary[i] = 0.72 + Math.random() ** 2 * 0.62;
        // Start as a stream entering from the left.
        const u = i / N;
        P[i * 3] = -w / PX / 2 - 1 - (1 - u) * 5;
        P[i * 3 + 1] = h / PX / 5 + Math.sin(u * 7) * 0.7 + (Math.random() - 0.5) * 0.7;
        P[i * 3 + 2] = (Math.random() - 0.5) * 1.5;
      }

      const mouse = { x: 0, y: 0, vx: 0, vy: 0, on: false, nx: 0, ny: 0 };
      const move = (e) => {
        const x = (e.clientX - w / 2) / PX;
        const y = -(e.clientY - h / 2) / PX;
        if (mouse.on) { mouse.vx += x - mouse.x; mouse.vy += y - mouse.y; }
        Object.assign(mouse, { x, y, on: true, seen: t, nx: e.clientX / w - 0.5, ny: e.clientY / h - 0.5 });
      };
      const leave = () => { mouse.on = false; };
      if (!still) {
        addEventListener('pointermove', move, { passive: true });
        addEventListener('pointerdown', move, { passive: true });
        addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && leave(), { passive: true });
        document.addEventListener('pointerleave', leave);
      }

      const locate = (spot, name) => {
        const r = spot.getBoundingClientRect();
        const s = shape(name);
        return { s, name, spot, x: (r.left + r.width / 2 - w / 2) / PX, y: -(r.top + r.height / 2 - h / 2) / PX, k: Math.min(r.width, r.height / s.h) / PX };
      };
      let now = null;
      let was = null;
      let changed = -9;
      let yaw = 0;
      let pitch = 0;
      let lastY = scrollY;
      let t = 0;
      let last = performance.now();
      let hiddenAt = 0;

      let slow = 0;
      const frame = (time) => {
        // Drop to plain resolution if this screen is too much for the graphics chip.
        slow = time - last > 26 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 60 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); slow = 0; }
        // Small fixed-size steps, so beads land just as fast on a slow machine.
        const real = Math.min(0.1, (time - last) / 1000);
        const steps = Math.max(1, Math.ceil(real / 0.017));
        const dt = real / steps;
        last = time;
        t += real;

        // Nearest spot that is properly on screen; otherwise the beads stay where they were and scroll away.
        let best = now?.spot || spots[0];
        let dist = 1e9;
        for (const s of spots) {
          const r = s.getBoundingClientRect();
          const seen = Math.min(r.bottom, h) - Math.max(r.top, 0);
          const d = Math.abs(r.top + r.height / 2 - h / 2);
          if (seen > r.height * 0.3 && d < dist) { dist = d; best = s; }
        }
        if (!best) return;
        const name = best.dataset.form;
        if (!now || now.spot !== best || now.name !== name) {
          const o = now && now.spot.getBoundingClientRect();
          const gone = o && now.spot !== best && (o.bottom < 0 || o.top > h);
          const first = !now;
          was = now;
          now = { spot: best, name };
          changed = t;
          if (gone) {
            // The last place is out of view: come in from the nearest edge instead of crossing the page's text.
            const to = locate(best, name);
            const edge = (to.y < 0 ? -1 : 1) * (h / PX / 2 + 0.6);
            was = null;
            for (let i = 0; i < N; i++) {
              const j = i * 3;
              P[j] = to.x + to.s.pos[j] * to.k * 1.5 + (Math.random() - 0.5);
              P[j + 1] = edge * (1 + Math.random() * 0.5);
              P[j + 2] = Math.random() * 2 - 1;
              V[j] = V[j + 1] = V[j + 2] = 0;
              late[i] = t;
              C[j] = to.s.col[j]; C[j + 1] = to.s.col[j + 1]; C[j + 2] = to.s.col[j + 2];
            }
          } else for (let i = 0; i < N; i++) {
            if (first) {
              // The opening shape gathers from just outside the right edge, clear of the headline.
              const to = locate(best, name);
              const j = i * 3;
              P[j] = Math.max(to.x + to.s.pos[j] * to.k, w / PX / 2) + 0.5 + Math.random() * 2.5;
              P[j + 1] = to.y + (to.s.pos[j + 1] * to.k) * 1.8 + (Math.random() - 0.5) * 1.5;
              P[j + 2] = Math.random() * 3 - 1;
              const s = shape(name); if (!i) C.set(s.col); R[i] = s.r * vary[i] * Math.min(best.offsetWidth, best.offsetHeight / s.h) / PX; }
            late[i] = t + (was ? (i / N) * 0.3 + Math.random() * 0.15 : (1 - i / N) * 0.5);
            if (was) { V[i * 3] += (Math.random() - 0.5) * 4; V[i * 3 + 1] += (Math.random() - 0.5) * 4; V[i * 3 + 2] += Math.random() * 7 - 1; }
          }
        }
        const a = locate(now.spot, now.name);
        const b = was ? locate(was.spot, was.name) : a;

        // Skip drawing once everything has settled off screen.
        const off = Math.abs(a.y) - a.k * a.s.h * 0.6 > h / PX / 2 + 0.5;
        if (!off) hiddenAt = t;
        const scrolled = (scrollY - lastY) / PX;
        lastY = scrollY;

        const calm = now.name[0] === 'b' && now.name[1] === 'i' ? 0.45 : 1;
        yaw += ((still ? 0 : (mouse.nx * 0.7 + Math.sin(t * 0.5) * 0.12) * calm) - yaw) * 0.05;
        pitch += ((still ? 0 : mouse.ny * 0.45 * calm) - pitch) * 0.05;
        const cy = Math.cos(yaw); const sy = Math.sin(yaw);
        const cp = Math.cos(pitch); const sp = Math.sin(pitch);
        const damp = Math.exp(-8.5 * dt);
        const recolor = t - changed < 2.5;
        const mix = still ? 1 : 1 - Math.exp(-6 * real);
        const reach = 1.25;
        // A resting cursor lets the beads close up again.
        const push = 150 * Math.max(0, 1 - Math.max(0, t - (mouse.seen || 0) - 0.8) / 1.2);

        for (let i = 0; i < N; i++) {
          const j = i * 3;
          const f = still || t > late[i] ? a : b;
          const q = f.s.pos;
          let x = q[j]; let y = q[j + 1]; let z = q[j + 2];
          if (!still) {
            if (f.s.wave) {
              const u = x;
              y = y * Math.cos(u * 9 + t * 0.7) + Math.sin(u * 8 - t * 1.1) * 0.055;
              z += Math.cos(u * 7 + t * 0.8) * 0.05;
            } else if (f.name.startsWith('bird')) {
              const wing = Math.max(0, -x - 0.04) * 2;
              const beat = wing * wing * Math.sin(t * 1.9 - wing);
              z += beat * 0.15; y += beat * 0.05;
            } else z += Math.sin(x * 6 + t * 1.3) * 0.012;
          }
          x *= f.k; y *= f.k; z *= f.k;
          const x1 = x * cy + z * sy;
          const z1 = z * cy - x * sy;
          const tx = x1 + f.x;
          const ty = y * cp - z1 * sp + f.y;
          const tz = z1 * cp + y * sp;

          if (still) { P[j] = tx; P[j + 1] = ty; P[j + 2] = tz; } else {
            P[j + 1] += scrolled * 0.9;
            for (let st = 0; st < steps; st++) {
            const dx = tx - P[j]; const dy = ty - P[j + 1]; const dz = tz - P[j + 2];
            const far = Math.min(1, Math.hypot(dx, dy) * 0.4) * (was ? 1 : 0.12);
            const K = 46 * vary[i];
            V[j] += (dx * K - dy * far * 14) * dt;
            V[j + 1] += (dy * K + dx * far * 14) * dt;
            V[j + 2] += dz * K * dt;
            if (mouse.on) {
              const mx = P[j] - mouse.x; const my = P[j + 1] - mouse.y;
              const d2 = mx * mx + my * my;
              if (d2 < reach * reach) {
                const d = Math.sqrt(d2) + 0.001;
                const g = (1 - d / reach) ** 2;
                V[j] += (mx / d) * g * push * dt + mouse.vx * g * 5 / steps;
                V[j + 1] += (my / d) * g * push * dt + mouse.vy * g * 5 / steps;
                V[j + 2] += g * push * 0.63 * (vary[i] - 0.55) * dt;
              }
            }
            V[j] *= damp; V[j + 1] *= damp; V[j + 2] *= damp;
            P[j] += V[j] * dt; P[j + 1] += V[j + 1] * dt; P[j + 2] += V[j + 2] * dt;
            }
          }
          R[i] += (f.s.r * f.k * vary[i] - R[i]) * mix;
          const m = i * 4;
          M[m] = P[j]; M[m + 1] = P[j + 1]; M[m + 2] = P[j + 2]; M[m + 3] = R[i];
          if (recolor) {
            const cc = f.s.col;
            C[j] += (cc[j] - C[j]) * mix; C[j + 1] += (cc[j + 1] - C[j + 1]) * mix; C[j + 2] += (cc[j + 2] - C[j + 2]) * mix;
          }
        }
        mouse.vx *= 0.6; mouse.vy *= 0.6;
        if (t - hiddenAt > 1.2) { el.style.visibility = 'hidden'; return; }
        el.style.visibility = '';
        bead.needsUpdate = true;
        if (recolor) tint.needsUpdate = true;
        renderer.render(scene, camera);
      };
      renderer.setAnimationLoop(frame);

      clean = () => {
        renderer.setAnimationLoop(null);
        removeEventListener('resize', size);
        removeEventListener('pointermove', move);
        removeEventListener('pointerdown', move);
        document.removeEventListener('pointerleave', leave);
        document.documentElement.classList.remove('webgl');
        geo.dispose(); mat.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })().catch((e) => console.error('3D layer unavailable', e));
    return () => { dead = true; clean(); };
  }, []);

  return <div className="world" ref={host} aria-hidden="true" />;
}
