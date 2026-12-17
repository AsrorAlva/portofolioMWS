import { workData, professionalDevelopment, appreciation } from "./data.js";

const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
}[char]));

function emptyState(title, message) {
  return `<div class="empty-state"><span class="terminal-label">status: pending_input</span><h3>${title}</h3><p>${message}</p></div>`;
}

function evidenceLink(url, label = "View evidence") {
  // REPLACE WITH YOUR ACTUAL EVIDENCE URL
  return url
    ? `<a class="button button-small button-secondary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`
    : `<span class="status-pending">Evidence Pending</span>`;
}

function renderWorkItem(item, type) {
  const fields = type === "crossUnit"
    ? [["Participating units", item.units], ["Background", item.background], ["My role", item.role], ["Contribution", item.contribution], ["Implementation", item.implementation], ["Outcome", item.outcome]]
    : [["Role / PIC", item.role], ["Description", item.description], ["Contribution", item.contribution], ["Outcome", item.outcome]];

  return `<article class="data-card" data-category="${type}">
    <div class="card-kicker">${type === "crossUnit" ? "Cross-Unit Project" : "Additional Responsibility"}</div>
    <h3>${escapeHtml(item.name)}</h3>
    <dl class="detail-list">${fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value || "Pending details")}</dd></div>`).join("")}</dl>
    <div class="evidence-row">${evidenceLink(item.evidence)}</div>
  </article>`;
}

function renderSharedData() {
  const crossUnit = document.querySelector("#cross-unit-list");
  const others = document.querySelector("#others-list");
  const sideGrid = document.querySelector("#side-work-grid");

  crossUnit.innerHTML = workData.crossUnit.length
    ? workData.crossUnit.map((item) => renderWorkItem(item, "crossUnit")).join("")
    : emptyState("Cross-unit projects", "No verified cross-unit project data has been added yet. Add items in js/data.js to display them here and in Side Work.");

  others.innerHTML = workData.others.length
    ? workData.others.map((item) => renderWorkItem(item, "others")).join("")
    : emptyState("Additional responsibilities", "No verified additional responsibilities have been documented yet. This area is ready for confirmed entries.");

  const combined = [
    ...workData.crossUnit.map((item) => ({ ...item, type: "crossUnit" })),
    ...workData.others.map((item) => ({ ...item, type: "others" }))
  ];
  sideGrid.innerHTML = combined.length
    ? combined.map((item) => renderWorkItem(item, item.type)).join("")
    : emptyState("Side work documentation", "Cross-unit projects and additional responsibilities will appear here automatically once they are added to the shared data source.");
}

function renderDevelopment() {
  document.querySelector("#development-list").innerHTML = professionalDevelopment.map((item) => `
    <article class="data-card">
      <div class="card-kicker">training / workshop</div><h3>${escapeHtml(item.title)}</h3><p class="card-meta">${escapeHtml(item.meta)}</p>
      <h4>Learning activities</h4><ul class="compact-list">${item.activities.map((activity) => `<li>${escapeHtml(activity)}</li>`).join("")}</ul>
      <h4>Learning outcomes</h4><p>${escapeHtml(item.learning)}</p><h4>Practical application</h4><p>${escapeHtml(item.application)}</p>
      <div class="evidence-row">${evidenceLink(item.evidence || item.certificate, item.certificate ? "View certificate" : "View evidence")}${item.assignmentLetter !== undefined ? evidenceLink(item.assignmentLetter, "View assignment letter") : ""}</div>
    </article>`).join("");

  document.querySelector("#appreciation-list").innerHTML = appreciation.length
    ? appreciation.map((item) => renderWorkItem(item, "appreciation")).join("")
    : emptyState("Appreciation & recognition", "No appreciation documentation has been added. Verified certificates, letters, shoutouts, or other recognition can be listed here later.");
}

function initTabs() {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const activate = (tab) => {
    tabs.forEach((candidate) => {
      const selected = candidate === tab;
      candidate.setAttribute("aria-selected", String(selected));
      candidate.tabIndex = selected ? 0 : -1;
      document.getElementById(candidate.getAttribute("aria-controls")).hidden = !selected;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      tabs[next].focus(); activate(tabs[next]);
    });
  });
}

function initFilters() {
  const buttons = [...document.querySelectorAll(".filter-button")];
  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    const filter = button.dataset.filter;
    document.querySelectorAll("#side-work-grid [data-category]").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  }));
}

export function initWork() {
  renderSharedData(); renderDevelopment(); initTabs(); initFilters();
}
