// The side panel that opens when you click a node.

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
