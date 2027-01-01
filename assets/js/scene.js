// The 3D scene: camera, projection, drawing and mouse/touch control.
// No libraries: a small hand-written 3D projection on a 2D canvas.

/* ------------------------------------------------------------------ */
/* Scene setup                                                          */
/* ------------------------------------------------------------------ */
const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const labelsEl = document.getElementById("labels");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let W = 0, H = 0, DPR = 1, vertical = false;

// Camera state (current values ease toward targets)
const cam = { yaw: -0.5, pitch: 0.22, dist: 17, cx: 0, cy: 0, cz: 0 };
const target = { yawOffset: 0, pitch: 0.22, dist: 17, cx: 0, cy: 0, cz: 0 };
let baseYaw = -0.5;
let selected = null, hovered = null;

function layoutPos(p) {
  // On tall screens the pipeline runs top to bottom instead of left to right
  return vertical ? [p[1] * 1.0 + p[2] * 0.5, -p[0] * 1.45 + p[2] * 0.45, p[2] * 0.6] : p;
}

// Pipes: smooth cubic curves between nodes, sampled once
function curve(a, b, steps = 56) {
  const pts = [];
  const dx = (b[0] - a[0]) * 0.55;
  const p1 = [a[0] + dx, a[1], a[2]];
  const p2 = [b[0] - dx, b[1], b[2]];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, u = 1 - t;
    pts.push([0, 1, 2].map((k) => u * u * u * a[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * b[k]));
  }
  return pts;
}

let pipes = [];
function buildPipes() {
  pipes = EDGES.map(([from, to]) => {
    const pts = curve(byId[from].pos, byId[to].pos).map(layoutPos);
    return {
      from, to, pts,
      packets: [Math.random(), Math.random()].map((phase) => ({ t: phase, speed: 0.0025 + Math.random() * 0.002 })),
    };
  });
}

// Distant star dust for depth
const stars = Array.from({ length: 260 }, () => {
  const u = Math.random() * Math.PI * 2, v = Math.acos(2 * Math.random() - 1), r = 26 + Math.random() * 30;
  return { p: [r * Math.sin(v) * Math.cos(u), r * Math.sin(v) * Math.sin(u), r * Math.cos(v)], s: Math.random() * 1.4 + 0.4 };
});

// Clickable labels (real buttons, so the page stays accessible)
const labelEls = {};
NODES.forEach((n) => {
  const b = document.createElement("button");
  b.className = "node-label";
  b.style.setProperty("--c", n.color);
  b.innerHTML = `${n.label}<small>${n.small}</small>`;
  b.addEventListener("click", (e) => { e.stopPropagation(); select(n.id); });
  b.addEventListener("mouseenter", () => (hovered = n.id));
  b.addEventListener("mouseleave", () => (hovered = null));
  labelsEl.appendChild(b);
  labelEls[n.id] = b;
});

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth; H = window.innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  const wasVertical = vertical;
  vertical = H > W * 1.15;
  if (vertical !== wasVertical || pipes.length === 0) buildPipes();
}

/* ------------------------------------------------------------------ */
/* 3D projection                                                        */
/* ------------------------------------------------------------------ */
function project(p) {
  let x = p[0] - cam.cx, y = p[1] - cam.cy, z = p[2] - cam.cz;
  const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
  [x, z] = [x * cy - z * sy, x * sy + z * cy];
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
  [y, z] = [y * cp - z * sp, y * sp + z * cp];
  const depth = z + cam.dist;
  const f = vertical ? Math.min(W * 1.45, H * 0.95) : Math.min(W * 1.05, H * 1.7);
  const s = f / depth;
  return { x: W / 2 + x * s, y: H / 2 - y * s, s, depth, z };
}

const fade = (depth) => Math.max(0.18, Math.min(1, 1.35 - (depth - cam.dist) / 9));

function hexToRgb(hex) {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

/* ------------------------------------------------------------------ */
/* Drawing                                                              */
/* ------------------------------------------------------------------ */
function drawStars() {
  for (const st of stars) {
    const p = project([st.p[0] + cam.cx, st.p[1] + cam.cy, st.p[2] + cam.cz]);
    if (p.depth <= 1) continue;
    ctx.globalAlpha = 0.35 * fade(p.depth - 18);
    ctx.fillStyle = "#cfe0ff";
    ctx.fillRect(p.x, p.y, st.s, st.s);
  }
  ctx.globalAlpha = 1;
}

function edgeActive(pipe) {
  const focus = hovered || selected;
  return focus && (pipe.from === focus || pipe.to === focus);
}

function drawPipes() {
  for (const pipe of pipes) {
    const active = edgeActive(pipe);
    const [r, g, b] = hexToRgb(byId[pipe.to].color);
    ctx.lineWidth = active ? 2.2 : 1.3;
    for (let i = 1; i < pipe.pts.length; i++) {
      const a = project(pipe.pts[i - 1]), c = project(pipe.pts[i]);
      const alpha = (active ? 0.75 : 0.22) * fade((a.depth + c.depth) / 2);
      ctx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
    }
    // Data packets flowing along the pipe
    for (const pk of pipe.packets) {
      if (!reduceMotion) pk.t = (pk.t + pk.speed * (active ? 2 : 1)) % 1;
      const idx = pk.t * (pipe.pts.length - 1);
      for (let k = 0; k < 6; k++) {
        const j = Math.max(0, Math.floor(idx) - k * 2);
        const p = project(pipe.pts[j]);
        const size = (k === 0 ? 3.2 : 2.4 - k * 0.3) * Math.min(1.4, p.s / 60);
        ctx.globalAlpha = (1 - k / 6) * (active ? 1 : 0.7) * fade(p.depth);
        ctx.fillStyle = k === 0 ? "#ffffff" : `rgb(${r},${g},${b})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.6, size), 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }
}

function drawNodes(time) {
  const items = NODES.map((n) => {
    const bob = reduceMotion ? 0 : Math.sin(time / 900 + n.pos[0] + n.pos[1]) * 0.08;
    const pos = layoutPos([n.pos[0], n.pos[1] + bob, n.pos[2]]);
    return { n, p: project(pos) };
  }).sort((a, b) => b.p.depth - a.p.depth);

  for (const { n, p } of items) {
    const [r, g, b] = hexToRgb(n.color);
    const focus = n.id === hovered || n.id === selected;
    const rad = n.r * p.s * (focus ? 1.15 : 1);
    const a = fade(p.depth);

    // soft glow
    const glow = ctx.createRadialGradient(p.x, p.y, rad * 0.2, p.x, p.y, rad * (focus ? 4.2 : 3.2));
    glow.addColorStop(0, `rgba(${r},${g},${b},${0.35 * a})`);
    glow.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(p.x, p.y, rad * 4.2, 0, Math.PI * 2); ctx.fill();

    // lit sphere
    const body = ctx.createRadialGradient(p.x - rad * 0.35, p.y - rad * 0.4, rad * 0.1, p.x, p.y, rad);
    body.addColorStop(0, `rgba(255,255,255,${0.95 * a})`);
    body.addColorStop(0.35, `rgba(${r},${g},${b},${a})`);
    body.addColorStop(1, `rgba(${Math.round(r * 0.25)},${Math.round(g * 0.25)},${Math.round(b * 0.3)},${a})`);
    ctx.fillStyle = body;
    ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI * 2); ctx.fill();

    // orbit ring on the source node and on the focused node
    if (n.id === "me" || focus) {
      ctx.strokeStyle = `rgba(${r},${g},${b},${0.55 * a})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, rad * 1.9, rad * 0.55, -0.35 + (reduceMotion ? 0 : time / 4000), 0, Math.PI * 2);
      ctx.stroke();
    }

    // label position
    const el = labelEls[n.id];
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y + rad + 8}px`;
    el.style.opacity = Math.max(0.35, a).toFixed(2);
    el.style.zIndex = String(Math.round(1000 - p.depth * 10));
    el.classList.toggle("active", focus);
    n._screen = { x: p.x, y: p.y, rad };
  }
}

/* ------------------------------------------------------------------ */
/* Loop                                                                 */
/* ------------------------------------------------------------------ */
let dragging = false;
function frame(time) {
  const idle = !dragging && !selected && !reduceMotion;
  const sway = idle ? Math.sin(time / 7000) * 0.45 : 0;
  target.yawOffset += ((idle ? sway : target.yawOffset) - target.yawOffset) * 0.02;

  const ease = 0.06;
  cam.yaw += (baseYaw + target.yawOffset - cam.yaw) * ease;
  cam.pitch += (target.pitch - cam.pitch) * ease;
  cam.dist += (target.dist - cam.dist) * ease;
  cam.cx += (target.cx - cam.cx) * ease;
  cam.cy += (target.cy - cam.cy) * ease;
  cam.cz += (target.cz - cam.cz) * ease;

  ctx.clearRect(0, 0, W, H);
  drawStars();
  drawPipes();
  drawNodes(time);
  requestAnimationFrame(frame);
}

/* ------------------------------------------------------------------ */
/* Interaction                                                          */
/* ------------------------------------------------------------------ */
let downX = 0, downY = 0, lastX = 0, lastY = 0, moved = false;

const hintEl = document.querySelector(".hint");
function firstTouch() { if (hintEl) hintEl.textContent = "drag to rotate · click a node"; }

canvas.addEventListener("pointerdown", (e) => {
  firstTouch();
  dragging = true; moved = false;
  downX = lastX = e.clientX; downY = lastY = e.clientY;
  canvas.classList.add("dragging");
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener("pointermove", (e) => {
  if (dragging) {
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    if (Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY) > 5) moved = true;
    baseYaw += dx * 0.006;
    target.pitch = Math.max(-0.9, Math.min(0.9, target.pitch + dy * 0.004));
    lastX = e.clientX; lastY = e.clientY;
  } else {
    hovered = pick(e.clientX, e.clientY);
    canvas.style.cursor = hovered ? "pointer" : "grab";
  }
});
canvas.addEventListener("pointerup", (e) => {
  dragging = false;
  canvas.classList.remove("dragging");
  if (!moved) {
    const id = pick(e.clientX, e.clientY);
    id ? select(id) : closePanel();
  }
});
canvas.addEventListener("wheel", (e) => {
  e.preventDefault();
  target.dist = Math.max(10, Math.min(26, target.dist + e.deltaY * 0.01));
}, { passive: false });

function pick(x, y) {
  let best = null, bestD = Infinity;
  for (const n of NODES) {
    if (!n._screen) continue;
    const d = Math.hypot(n._screen.x - x, n._screen.y - y);
    if (d < Math.max(18, n._screen.rad * 1.3) && d < bestD) { best = n.id; bestD = d; }
  }
  return best;
}
