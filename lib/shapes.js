import { MARK } from './site';

const NAVY = '#0a3a70'; // brand navy, lifted a little because the shading darkens it
const ORANGE = '#fd5b00';
const SKY = '#5b93d1';

const stroke = (c, d, color, width) => {
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round';
  c.stroke(new Path2D(d));
};
const fill = (c, d, color) => { c.fillStyle = color; c.fill(new Path2D(d)); };
const dot = (c, x, y, r, color) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

/* Every formation is just a drawing: [width, height, draw]. Beads fill whatever is painted. */
const ART = {
  bird: [526, 274, (c) => { fill(c, MARK.bird, NAVY); fill(c, MARK.bars, ORANGE); }],
  birdLight: [526, 274, (c) => { fill(c, MARK.bird, '#ffffff'); fill(c, MARK.bars, ORANGE); }],
  appeal: [980, 700, (c) => {
    stroke(c, 'M97 603L400 97', '#f3faf6', 194);
    stroke(c, 'M580 97L882 603', '#19a08f', 194);
    dot(c, 490, 403, 116, '#ffd966');
    fill(c, 'M195 700C195 608 270 533 360 533H620C710 533 783 608 783 700Z', '#8fcdb8');
  }],
  code: [520, 320, (c) => {
    stroke(c, 'M150 50L45 160L150 270', NAVY, 56);
    stroke(c, 'M370 50L475 160L370 270', NAVY, 56);
    stroke(c, 'M300 40L220 280', ORANGE, 50);
  }],
  check: [420, 420, (c) => {
    stroke(c, 'M388 170A184 184 0 1 1 290 45', NAVY, 52);
    stroke(c, 'M130 210L200 280L385 80', ORANGE, 60);
  }],
  phone: [300, 520, (c) => {
    stroke(c, 'M70 26H230A44 44 0 0 1 274 70V450A44 44 0 0 1 230 494H70A44 44 0 0 1 26 450V70A44 44 0 0 1 70 26Z', NAVY, 44);
    stroke(c, 'M100 200H200M100 270H170', SKY, 34);
    dot(c, 150, 400, 38, ORANGE);
  }],
  cloud: [560, 400, (c) => {
    dot(c, 130, 200, 100, NAVY); dot(c, 270, 130, 125, NAVY); dot(c, 420, 190, 110, NAVY);
    c.fillRect(130, 180, 290, 120);
    stroke(c, 'M280 372V215M210 275L280 205L350 275', ORANGE, 46);
  }],
  funnel: [440, 480, (c) => {
    fill(c, 'M10 20H430L275 230V350L165 400V230Z', NAVY);
    stroke(c, 'M70 75H370', SKY, 34);
    dot(c, 220, 446, 32, ORANGE);
  }],
  cap: [600, 400, (c) => {
    fill(c, 'M130 205L300 285L470 205V315C420 365 180 365 130 315Z', SKY);
    fill(c, 'M300 20L590 150L300 280L10 150Z', NAVY);
    stroke(c, 'M545 170V300', ORANGE, 26);
    dot(c, 545, 335, 36, ORANGE);
  }],
  link: [640, 360, (c) => {
    c.lineWidth = 62; c.strokeStyle = NAVY; c.beginPath(); c.arc(200, 180, 140, 0, 7); c.stroke();
    c.strokeStyle = ORANGE; c.beginPath(); c.arc(440, 180, 140, 0, 7); c.stroke();
    c.strokeStyle = NAVY; c.beginPath(); c.arc(200, 180, 140, -1.1, 0.1); c.stroke();
  }],
  compass: [440, 440, (c) => {
    c.lineWidth = 44; c.strokeStyle = NAVY; c.beginPath(); c.arc(220, 220, 190, 0, 7); c.stroke();
    fill(c, 'M322 118L252 252L188 188Z', ORANGE);
    fill(c, 'M118 322L188 188L252 252Z', NAVY);
  }],
  bolt: [360, 520, (c) => fill(c, 'M225 5L20 300H165L120 515L340 205H195Z', '#ff9a3d')],
  bubble: [520, 440, (c) => {
    fill(c, 'M80 20H440A60 60 0 0 1 500 80V280A60 60 0 0 1 440 340H230L120 432V340H80A60 60 0 0 1 20 280V80A60 60 0 0 1 80 20Z', NAVY);
    dot(c, 150, 180, 38, ORANGE); dot(c, 260, 180, 38, ORANGE); dot(c, 370, 180, 38, ORANGE);
  }],
  shield: [420, 500, (c) => {
    fill(c, 'M210 10L400 80V250C400 370 320 450 210 492C100 450 20 370 20 250V80Z', '#ffffff');
    stroke(c, 'M120 245L185 312L305 175', ORANGE, 54);
  }],
  network: [520, 480, (c) => {
    stroke(c, 'M260 240L90 90M260 240L430 90M260 240L60 300M260 240L460 300M260 240L260 420M90 90L430 90M60 300L260 420L460 300', '#ffffff', 22);
    [[90, 90], [430, 90], [60, 300], [460, 300], [260, 420]].forEach(([x, y]) => dot(c, x, y, 50, '#ffffff'));
    dot(c, 260, 240, 82, NAVY);
  }],
  people: [1240, 330, (c) => {
    [0, 1, 2, 3, 4].forEach((i) => {
      const x = 120 + i * 250;
      dot(c, x, 85, 62, i % 2 ? ORANGE : NAVY);
      fill(c, `M${x - 105} 325C${x - 105} 215 ${x - 65} 170 ${x} 170S${x + 105} 215 ${x + 105} 325Z`, i % 2 ? ORANGE : NAVY);
    });
  }],
};

/* Returns bead centres (unit width, centred), colours and a bead radius for one drawing. */
function sample([w, h, draw], n, Color) {
  const k = 520 / Math.max(w, h);
  const W = Math.ceil(w * k);
  const H = Math.ceil(h * k);
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d', { willReadFrequently: true });
  c.scale(k, k);
  draw(c);
  const px = c.getImageData(0, 0, W, H).data;
  let area = 0;
  for (let i = 3; i < px.length; i += 4) if (px[i] > 200) area++;

  // Distance to the nearest edge (two-pass chamfer) gives each drawing a rounded, pillow-like body.
  const D = new Float32Array(W * H);
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : D[y * W + x]);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (px[(y * W + x) * 4 + 3] > 200) D[y * W + x] = Math.min(at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.41, at(x + 1, y - 1) + 1.41);
  }
  let deep = 1;
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) {
    const i = y * W + x;
    if (D[i]) { D[i] = Math.min(D[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.41, at(x - 1, y + 1) + 1.41); deep = Math.max(deep, D[i]); }
  }
  const cap = Math.min(deep, 46);
  const lift = (x, y) => { const e = 1 - Math.min(1, at(x | 0, y | 0) / cap); return Math.sqrt(1 - e * e) * cap * 0.85; };

  // Two offset hexagonal layers, spaced so that close to n beads fit.
  let s = Math.sqrt((area * 2 * 1.1547) / n);
  let list;
  do {
    list = [];
    for (let layer = 0; layer < 2; layer++) {
      let row = 0;
      for (let y = s * (0.3 + layer * 0.45); y < H; y += s * 0.866, row++) {
        for (let x = s * (0.3 + layer * 0.5) + (row % 2) * s * 0.5; x < W; x += s) {
          const q = ((y | 0) * W + (x | 0)) * 4;
          if (px[q + 3] > 200) list.push([x, y, layer, q]);
        }
      }
    }
    s *= 1.01;
  } while (list.length > n);
  const full = list.length;
  while (list.length < n) list.push(list[(Math.random() * full) | 0]);

  const key = new Map(list.map((p) => [p, p[0] / W + Math.random() * 0.12]));
  list.sort((a, b) => key.get(a) - key.get(b));
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const tint = new Color();
  list.forEach(([x, y, layer, q], i) => {
    pos[i * 3] = (x - W / 2 + (Math.random() - 0.5) * s * 0.25) / W;
    pos[i * 3 + 1] = -(y - H / 2 + (Math.random() - 0.5) * s * 0.25) / W;
    const up = lift(x, y);
    pos[i * 3 + 2] = ((layer ? -0.45 : 0.45) + (Math.random() - 0.5) * 0.5) * (s / W) + ((layer ? -0.35 : 1) * up) / W;
    const gx = (lift(x + 6, y) - lift(x - 6, y)) / 12;
    const gy = (lift(x, y + 6) - lift(x, y - 6)) / 12;
    const lit = (0.42 * gx + 0.62 * gy + 0.66) / Math.hypot(gx, gy, 1);
    tint.setRGB(px[q] / 255, px[q + 1] / 255, px[q + 2] / 255, 'srgb').multiplyScalar((0.85 + Math.random() * 0.3) * (0.55 + 0.75 * Math.max(0, lit)));
    tint.toArray(col, i * 3);
  });
  return { pos, col, r: (s / W) * 0.6, h: h / w };
}

function ribbon(n, Color) {
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const c = new Color();
  for (let i = 0; i < n; i++) {
    const v = Math.random() * 2 - 1;
    pos[i * 3] = i / n - 0.5;
    pos[i * 3 + 1] = v * 0.028;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    c.set(v > 0.35 ? ORANGE : v > 0.2 ? SKY : NAVY).multiplyScalar(0.8 + Math.random() * 0.45).toArray(col, i * 3);
  }
  return { pos, col, r: 0.0042, h: 0.2, wave: true };
}

export function makeShapes(n, Color) {
  const cache = {};
  return (name) => (cache[name] ||= name === 'ribbon' ? ribbon(n, Color) : sample(ART[name], n, Color));
}
