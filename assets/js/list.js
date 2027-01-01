// List view: everything on one plain page, for quick scanning.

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
