import { workData, professionalDevelopment, appreciation } from "./data.js";

export const escapeHtml = (value = "") => String(value).replace(/[&<>'"]/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
}[char]));

function emptyState(title, message, label = "In progress") {
  return `<div class="empty-state"><span class="state-label">${label}</span><h3>${title}</h3><p>${message}</p></div>`;
}

// Relative file paths need "../" on the subpages (about-me/, work/, side-work/).
const resolvePath = (url) =>
  /^(https?:|mailto:|\/)/.test(url) || document.body.classList.contains("page-home") ? url : `../${url}`;

function evidenceLink(url, label = "View evidence") {
  return url
    ? `<a class="text-link" href="${escapeHtml(resolvePath(url))}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
    : "";
}

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const isUpcoming = (iso) => new Date(`${iso}T23:59:59`) > new Date();

function renderWorkItem(item, type) {
  const fields = (type === "crossUnit"
    ? [["Participating units", item.units], ["Background", item.background], ["My role", item.role], ["Contribution", item.contribution], ["Implementation", item.implementation], ["Outcome", item.outcome]]
    : [["Role / PIC", item.role], ["Description", item.description], ["Contribution", item.contribution], ["Outcome", item.outcome]]
  ).filter(([, value]) => value);
  const when = item.date ? formatDate(item.date) : item.period || "";
  const upcoming = item.date && isUpcoming(item.date) ? `<span class="badge-upcoming">Upcoming</span>` : "";
  const image = item.image
    ? `<button class="image-trigger work-image${type === "others" ? " is-photo" : ""}" type="button" data-image="${escapeHtml(resolvePath(item.image))}" data-alt="${escapeHtml(item.name)}" aria-label="View ${escapeHtml(item.name)} image"><img src="${escapeHtml(resolvePath(item.image))}" alt="" loading="lazy"></button>`
    : "";
  const evidence = evidenceLink(item.evidence);

  return `<article class="data-card" data-category="${type}">
    ${image}
    <p class="kicker">${type === "crossUnit" ? "Cross-Unit Project" : "Additional Responsibility"}${when ? ` · ${escapeHtml(when)}` : ""}</p>
    <h3>${escapeHtml(item.name)} ${upcoming}</h3>
    <dl class="detail-list">${fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
    ${evidence ? `<div class="evidence-row">${evidence}</div>` : ""}
  </article>`;
}

function renderSharedData() {
  const crossUnit = document.querySelector("#cross-unit-list");
  const others = document.querySelector("#others-list");
  const sideGrid = document.querySelector("#side-work-grid");

  crossUnit.innerHTML = workData.crossUnit.length
    ? workData.crossUnit.map((item) => renderWorkItem(item, "crossUnit")).join("")
    : emptyState("Cross-unit projects", "Cross-unit projects are being documented and will be published here soon.");

  others.innerHTML = workData.others.length
    ? workData.others.map((item) => renderWorkItem(item, "others")).join("")
    : emptyState("Additional responsibilities", "Additional responsibilities are being documented and will be published here soon.");

  const combined = [
    ...workData.crossUnit.map((item) => ({ ...item, type: "crossUnit" })),
    ...workData.others.map((item) => ({ ...item, type: "others" }))
  ];
  sideGrid.innerHTML = combined.length
    ? combined.map((item) => renderWorkItem(item, item.type)).join("")
    : emptyState("Side work documentation", "Cross-unit projects and additional responsibilities are being documented and will be published here soon.");
}

function renderDevelopment() {
  document.querySelector("#development-list").innerHTML = professionalDevelopment.map((item) => `
    <article class="data-card">
      <p class="kicker">Training · Workshop</p><h3>${escapeHtml(item.title)}</h3><p class="meta">${escapeHtml(item.meta)}</p>
      <h4>Learning activities</h4><ul class="compact-list">${item.activities.map((activity) => `<li>${escapeHtml(activity)}</li>`).join("")}</ul>
      <h4>Learning outcomes</h4><p>${escapeHtml(item.learning)}</p><h4>Practical application</h4><p>${escapeHtml(item.application)}</p>
      <div class="evidence-row">${evidenceLink(item.certificate, "View certificate")}${evidenceLink(item.assignmentLetter, "View assignment letter")}${evidenceLink(item.evidence)}</div>
    </article>`).join("");

  document.querySelector("#appreciation-list").innerHTML = appreciation.length
    ? appreciation.map((item) => renderWorkItem(item, "appreciation")).join("")
    : emptyState("No results found", "No appreciation records for this semester yet.", "0 results · search: appreciation");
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
