// Zaur Khosrovov · portfolio drawn as a 3D data pipeline (a DAG).
// No libraries: a small hand-written 3D projection on a 2D canvas.

/* ------------------------------------------------------------------ */
/* Content                                                              */
/* ------------------------------------------------------------------ */
const COLORS = {
  me: "#e8f1ff", skills: "#38bdf8", live: "#f59e0b",
  done: "#2dd4bf", side: "#a78bfa", contact: "#fb7185",
};

const LINKEDIN = "https://www.linkedin.com/in/zaurkhosrovov";
const GITHUB = "https://github.com/zaurprojects";
const CV_FILE = "assets/cv/Zaur_Khosrovov_CV.pdf";

const NODES = [
  {
    id: "me", label: "Zaur", small: "source", color: COLORS.me, r: 0.62, pos: [-7, 0, 0],
    kicker: "source · about me",
    title: "Zaur Khosrovov",
    body: [
      "I like working with information. With correct, trustworthy data you can build really useful things. The hard part is finding it, especially in Azerbaijan, where data is often scattered or not published in a usable form. That's what I enjoy most: finding the data, cleaning it and turning it into tools people can use.",
      "Junior data engineer based in Baku, building my projects in public on GitHub.",
    ],
    tags: ["Baku", "Data engineering", "Python", "SQL"],
    links: [["LinkedIn", LINKEDIN]],
  },
  {
    id: "journey", label: "Journey", small: "experience", color: COLORS.me, r: 0.38, pos: [-5.5, 3.4, -1.6],
    kicker: "experience · timeline",
    title: "Journey",
    timeline: [
      { when: "Now", text: "Building data projects in public and looking for a junior data engineering role." },
      { when: "2024", title: "Data Engineer, VABITECH, Baku", text: "Built data pipelines that delivered the data other team members needed, and maintained the team's databases. My first job in data and my first time working with professional tools in a team. Tools: Python, SQL, relational databases." },
      { when: "2021–2025", title: "BSc Computer Engineering, Khazar University, Baku", text: "Strongest areas: Database Systems, Artificial Intelligence, Machine Learning, Digital Logic." },
    ],
    tags: ["VABITECH", "Khazar University"],
    links: [["LinkedIn", LINKEDIN]],
  },
  {
    id: "skills", label: "Skills", small: "transform", color: COLORS.skills, r: 0.5, pos: [-3.4, 0, 0],
    kicker: "transform · toolkit",
    title: "Skills",
    body: ["The tools I use to turn raw data into something useful."],
    groups: [
      ["Programming", ["Python (pandas, NumPy)", "SQL", "JavaScript (basic)", "HTML/CSS"]],
      ["Data engineering", ["ETL/ELT pipelines", "Apache Airflow", "Spark", "Kafka", "dbt", "Docker"]],
      ["Databases", ["PostgreSQL", "MySQL", "SQLite", "Database design"]],
      ["Data collection", ["REST and GraphQL APIs", "Web scraping (Requests, BeautifulSoup)"]],
      ["Machine learning", ["scikit-learn", "Feature engineering", "Model evaluation"]],
      ["Analytics", ["Excel", "Power BI", "Matplotlib", "Seaborn"]],
      ["Tools", ["Git", "GitHub", "pytest", "AWS (fundamentals)"]],
    ],
  },
  {
    id: "khazri", label: "Khazri", small: "in progress", color: COLORS.live, r: 0.46,
    kicker: "data pipeline · in progress",
    title: "Khazri",
    body: ["Baku's weather and air quality change fast, and there's no easy way to see when it's actually good to train outside. Khazri collects weather and air-quality forecasts for training spots around Baku, stores them in a database and works out the best hours to train. A daily Telegram alert is coming next. Named after Baku's famous north wind."],
    tags: ["Python", "SQL", "ETL pipeline", "REST APIs", "Requests", "pandas", "Data cleaning", "Data modeling", "Scheduling", "Telegram Bot API", "Git"],
    updated: "Dec 2026",
    links: [["View on GitHub", GITHUB + "/khazri"]],
  },
  {
    id: "ishchi", label: "Ishchi", small: "in progress", color: COLORS.live, r: 0.42,
    kicker: "web scraping · in progress",
    title: "Ishchi",
    body: ["Job vacancies in Azerbaijan are spread across many sites, and some only appear on one of them. Ishchi (Azerbaijani for \"worker\") collects them into one place, starting with jobs.glorri.az. I'm rebuilding it from scratch with regular commits, and anyone can run it on Windows."],
    tags: ["Python", "Web scraping", "Requests", "BeautifulSoup", "HTML parsing", "Data cleaning", "Deduplication", "ETL", "Git", "GitHub", "Open source (MIT)"],
    updated: "Dec 2026",
    links: [["View on GitHub", GITHUB + "/ishchi"]],
  },
  {
    id: "idmanchi", label: "Idmanchi", small: "early stage", color: COLORS.live, r: 0.4,
    kicker: "platform · early stage",
    title: "Idmanchi",
    body: ["Want to start swimming, boxing or football but don't know where? Idmanchi will list sports training places across Baku and Absheron, grouped by sport, so you can find the one closest to you."],
    tagsLabel: "Planned",
    tags: ["Python", "Data collection", "Web scraping", "SQL", "Geolocation", "Maps"],
    updated: "Dec 2026",
  },
  {
    id: "avtosh", label: "Avtosh", small: "side project", color: COLORS.side, r: 0.38,
    kicker: "side project · game",
    title: "Avtosh",
    body: ["A small retro pixel racing game inspired by an old Nokia phone game. Keyboard-controlled and written in Python. I'm building it for fun and to sharpen my core programming skills."],
    tags: ["Python", "pygame", "Object-oriented programming", "Game loop", "Keyboard input", "Collision detection", "Pixel art", "Git"],
    links: [["View on GitHub", GITHUB + "/avtosh"]],
  },
  {
    id: "churn", label: "Customer Churn", small: "completed", color: COLORS.done, r: 0.42,
    kicker: "machine learning · classification",
    title: "Customer Churn",
    body: ["Companies often lose customers without seeing it coming, and keeping a customer is cheaper than finding a new one. This model predicts which customers are likely to leave, so a business can act before they go."],
    tags: ["Python", "pandas", "NumPy", "scikit-learn", "Exploratory data analysis", "Feature engineering", "Encoding & scaling", "Classification", "ROC-AUC", "Matplotlib", "Seaborn"],
    links: [["View on GitHub", GITHUB + "/customer-churn"]],
  },
  {
    id: "baku", label: "Baku Apartments", small: "pilot", color: COLORS.done, r: 0.42,
    kicker: "machine learning · regression",
    title: "Baku Apartments",
    body: ["Apartment prices in Baku vary a lot, and it's hard to tell whether a listing is priced fairly. This project collects apartment listings and predicts a fair price from area, rooms, floor and location. Tested on a pilot sample so far."],
    tags: ["Python", "Web scraping", "pandas", "NumPy", "Data cleaning", "Exploratory data analysis", "Feature engineering", "scikit-learn", "Regression", "Model evaluation"],
    links: [["View on GitHub", GITHUB + "/baku-house-prices"]],
  },
  {
    id: "contact", label: "Contact", small: "output", color: COLORS.contact, r: 0.55, pos: [5.4, 0, 0],
    kicker: "output · get in touch",
    title: "Let's talk",
    body: ["I'm looking for a junior data engineering role in Baku. The quickest way to reach me is on LinkedIn, and all my code is on GitHub."],
    links: [["LinkedIn", LINKEDIN], ["GitHub", GITHUB]],
    cv: true,
  },
];

// Projects fan out in a ring between Skills and Contact
const RING = ["khazri", "ishchi", "idmanchi", "baku", "churn", "avtosh"];
const PROJECTS = ["khazri", "ishchi", "idmanchi", "avtosh", "churn", "baku"];
// Each project sits at a slightly different stage (x) so labels never stack up
const STAGE = [0.8, 0.4, 1.6, 2.0, 1.2, 0.0];
RING.forEach((id, i) => {
  const a = (i / RING.length) * Math.PI * 2 + (300 * Math.PI) / 180;  // offset so no two overlap at the start
  NODES.find((n) => n.id === id).pos = [STAGE[i], Math.sin(a) * 3.5, Math.cos(a) * 3.5];
});

const EDGES = [
  ["me", "journey"], ["journey", "skills"], ["me", "skills"],
  ...PROJECTS.map((p) => ["skills", p]),
  ...PROJECTS.map((p) => [p, "contact"]),
];

const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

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

/* ------------------------------------------------------------------ */
/* Panel                                                                */
/* ------------------------------------------------------------------ */
const panel = document.getElementById("panel");
const panelBody = document.getElementById("panel-body");
const ORDER = ["me", "journey", "skills", ...PROJECTS, "contact"];

// Shared by the side panel and the list view
function renderContent(n) {
  const paras = (n.body || []).map((t) => `<p>${t}</p>`).join("");
  const timeline = n.timeline
    ? `<ol class="timeline">${n.timeline.map((e) => `<li><span class="when">${e.when}</span>${e.title ? `<b>${e.title}</b>` : ""}<p>${e.text}</p></li>`).join("")}</ol>`
    : "";
  const groups = n.groups
    ? n.groups.map(([name, items]) => `<p class="group">${name}</p><div class="tags">${items.map((t) => `<span>${t}</span>`).join("")}</div>`).join("")
    : "";
  const tags = n.tags ? `${n.tagsLabel ? `<p class="group">${n.tagsLabel}</p>` : ""}<div class="tags">${n.tags.map((t) => `<span>${t}</span>`).join("")}</div>` : "";
  return paras + timeline + groups + tags;
}

function select(id) {
  firstTouch();
  selected = id;
  const n = byId[id];
  const p = layoutPos(n.pos);
  // ease the camera toward the chosen node, nudged so it sits left of the panel
  const shift = !vertical && W > 720 ? 2.2 : 0;
  target.cx = p[0] * 0.6 + shift; target.cy = p[1] * 0.6 - (vertical ? 2.5 : 0); target.cz = p[2] * 0.4;
  target.dist = 14;

  const i = ORDER.indexOf(id);
  const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length];
  const next = ORDER[(i + 1) % ORDER.length];
  panel.style.setProperty("--c", n.color);
  panelBody.innerHTML = `
    <p class="kicker">${n.kicker}</p>
    <h2>${n.title}</h2>
    ${renderContent(n)}
    ${n.updated ? `<p class="updated"><span class="live"></span>Last updated ${n.updated}</p>` : ""}
    <div class="actions">
      ${(n.links || []).map((l, k) => `<a class="cta${k ? " ghost" : ""}" href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a>`).join("")}
      ${n.cv ? `<a class="cta ghost" href="${CV_FILE}" download>Download CV ↓</a>` : ""}
    </div>
    <div class="nav-row">
      <button data-go="${prev}">← ${byId[prev].label}</button>
      <button data-go="${next}">${byId[next].label} →</button>
    </div>`;
  panelBody.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => select(b.dataset.go)));
  panel.classList.add("open");
}

function closePanel() {
  selected = null;
  panel.classList.remove("open");
  Object.assign(target, { cx: 0, cy: 0, cz: 0, dist: 17 });
}
document.getElementById("close-panel").addEventListener("click", closePanel);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closePanel(); listEl.hidden = true; }
  if (e.key === "ArrowRight" && selected) select(ORDER[(ORDER.indexOf(selected) + 1) % ORDER.length]);
  if (e.key === "ArrowLeft" && selected) select(ORDER[(ORDER.indexOf(selected) - 1 + ORDER.length) % ORDER.length]);
});

/* ------------------------------------------------------------------ */
/* List view: everything on one plain page, for quick scanning           */
/* ------------------------------------------------------------------ */
const listEl = document.getElementById("list");
document.getElementById("list-body").innerHTML = `
  <h2>Zaur Khosrovov</h2>
  <p class="looking">Open to junior data engineering roles in Baku</p>
  <div class="item">${byId.me.body.map((t) => `<p>${t}</p>`).join("")}</div>
  <div class="actions">
    <a class="cta" style="--c:#e8f1ff" href="${CV_FILE}" download>Download CV ↓</a>
    <a class="cta ghost" href="${LINKEDIN}" target="_blank" rel="noopener">LinkedIn ↗</a>
    <a class="cta ghost" href="${GITHUB}" target="_blank" rel="noopener">GitHub ↗</a>
  </div>
  <h3>Projects</h3>
  ${PROJECTS.map((id) => {
    const n = byId[id];
    const link = n.links ? `<a href="${n.links[0][1]}" target="_blank" rel="noopener">${n.links[0][1].replace("https://", "")} ↗</a>` : "";
    return `<div class="item"><b>${n.title}</b><span>${n.kicker}${n.updated ? " · updated " + n.updated : ""}</span>${n.body.map((t) => `<p>${t}</p>`).join("")}${renderContent({ tags: n.tags, tagsLabel: n.tagsLabel })}${link}</div>`;
  }).join("")}
  <h3>Journey</h3>
  <div class="item">${renderContent({ timeline: byId.journey.timeline })}</div>
  <h3>Skills</h3>
  <div class="item">${renderContent({ groups: byId.skills.groups })}</div>
  <h3>Contact</h3>
  <div class="item"><p>${byId.contact.body[0]}</p></div>`;
document.getElementById("list-btn").addEventListener("click", () => { closePanel(); listEl.hidden = false; });
document.getElementById("close-list").addEventListener("click", () => (listEl.hidden = true));

/* ------------------------------------------------------------------ */
window.addEventListener("resize", resize);
try {
  if (!ctx) throw new Error("no canvas");
  resize();
  requestAnimationFrame(frame);
} catch (err) {
  listEl.hidden = false;  // 3D not available on this device: show the plain list instead
}
