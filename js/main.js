import { projects, profileData } from "./data.js";
import { initNavigation } from "./navigation.js";
import { initWork, escapeHtml } from "./work.js";

const isHome = document.body.classList.contains("page-home");
const localPath = (path) => isHome ? path : `../${path}`;

function projectCard(project) {
  const name = escapeHtml(project.name);
  const details = [
    ["Initial need", project.problem],
    ["Contribution", project.contribution],
    ["Technical implementation", project.implementation],
    ["Outcome", project.outcome]
  ];
  return `<article class="case" id="project-${escapeHtml(project.id)}">
    <div class="case-head"><span class="num">${escapeHtml(project.number)}</span><span>projects / ${escapeHtml(project.id)}</span><span class="case-period">${escapeHtml(project.period || "")}</span></div>
    <div class="case-body">
      <h3>${name}</h3>
      <p class="case-role">${escapeHtml(project.role)}</p>
      <p class="case-overview">${escapeHtml(project.overview)}</p>
      <div class="case-media" data-project-media="${escapeHtml(project.id)}" hidden></div>
      <dl class="case-details">${details.map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}</dl>
      <div class="case-links">
        <a class="button" href="${escapeHtml(project.launch)}" target="_blank" rel="noopener noreferrer">Launch ↗</a>
        <a class="button button-secondary" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
      </div>
    </div>
  </article>`;
}

// Evidence screenshots per project: only files that exist are shown, one at a time.
async function initProjectEvidence() {
  for (const project of projects) {
    const media = document.querySelector(`[data-project-media="${project.id}"]`);
    if (!media) continue;
    const list = (project.images || (project.image ? [project.image] : []))
      .map((item) => typeof item === "string" ? { src: item } : item)
      .map((item) => ({ ...item, src: localPath(item.src) }));
    const exists = await Promise.all(list.map((item) => imageExists(item.src)));
    const images = list.filter((_, i) => exists[i]);
    if (!images.length) continue;

    const name = escapeHtml(project.name);
    media.innerHTML = `
      <div class="evidence-track">${images.map((item, i) => {
        const caption = escapeHtml(item.caption || `${project.name} screenshot ${i + 1}`);
        return `<figure class="evidence-slide"><button class="image-trigger" type="button" data-image="${escapeHtml(item.src)}" data-alt="${caption}" aria-label="Enlarge: ${caption}"><img src="${escapeHtml(item.src)}" alt="${name}: ${caption}" loading="lazy"></button><figcaption>${caption}</figcaption></figure>`;
      }).join("")}</div>
      <div class="evidence-controls"${images.length < 2 ? " hidden" : ""}>
        <button type="button" data-ev-prev aria-label="Previous screenshot">←</button>
        <span data-ev-count>1 / ${images.length}</span>
        <button type="button" data-ev-next aria-label="Next screenshot">→</button>
      </div>`;
    media.hidden = false;

    const track = media.querySelector(".evidence-track");
    const count = media.querySelector("[data-ev-count]");
    const index = () => Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
    const goTo = (i) => track.scrollTo({ left: ((i + images.length) % images.length) * track.clientWidth });
    media.querySelector("[data-ev-prev]").addEventListener("click", () => goTo(index() - 1));
    media.querySelector("[data-ev-next]").addEventListener("click", () => goTo(index() + 1));
    track.addEventListener("scroll", () => requestAnimationFrame(() => {
      count.textContent = `${Math.min(index() + 1, images.length)} / ${images.length}`;
    }), { passive: true });
  }
}

// One case study at a time, with Prev/Next, dots, arrow keys and #project-id links.
function initProjectSlider() {
  const slider = document.querySelector("#project-slider");
  const slides = [...slider.querySelectorAll(".case")];
  const dots = slider.querySelector("#project-dots");
  let active = 0;

  dots.innerHTML = slides.map((slide, i) =>
    `<li><button type="button" data-index="${i}" aria-label="${slide.querySelector("h3").textContent}">${String(i + 1).padStart(2, "0")}</button></li>`
  ).join("");
  const dotButtons = [...dots.querySelectorAll("button")];

  const show = (index) => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.hidden = i !== active);
    dotButtons.forEach((dot, i) => dot.setAttribute("aria-current", String(i === active)));
  };
  const showFromHash = () => {
    const index = slides.findIndex((slide) => `#${slide.id}` === location.hash);
    if (index === -1) return;
    show(index);
    document.querySelector("#projects").scrollIntoView({ block: "start" });
  };

  slider.querySelector("[data-project-prev]").addEventListener("click", () => show(active - 1));
  slider.querySelector("[data-project-next]").addEventListener("click", () => show(active + 1));
  dots.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-index]");
    if (dot) show(Number(dot.dataset.index));
  });
  slider.addEventListener("keydown", (event) => {
    if (event.target.closest("a, input")) return;
    if (event.key === "ArrowLeft") show(active - 1);
    if (event.key === "ArrowRight") show(active + 1);
  });
  window.addEventListener("hashchange", showFromHash);

  show(0);
  showFromHash();
}

// Hobbies come from data/hobbies.json so photos can be added without touching code.
async function getHobbies() {
  const response = await fetch(localPath("data/hobbies.json"));
  if (!response.ok) throw new Error(`hobbies.json: ${response.status}`);
  return response.json();
}

// Resolve which photos actually exist, so missing files never show up.
const imageExists = (src) => new Promise((resolve) => {
  const img = new Image();
  img.onload = () => resolve(true);
  img.onerror = () => resolve(false);
  img.src = src;
});

// Hobbies: a photo grid; clicking a tile opens a viewer with the photo's caption and its activity.
async function buildHobbyItems(hobbies, folder) {
  const items = [];
  for (const [hobbyIndex, hobby] of hobbies.entries()) {
    const photos = (hobby.photos || []).map((photo) => {
      const { src, caption, alt } = typeof photo === "string" ? { src: photo } : photo;
      return { src: localPath(src.includes("/") ? src : folder + src), caption: caption || alt || "" };
    });
    const exists = await Promise.all(photos.map((photo) => imageExists(photo.src)));
    const found = photos.filter((_, i) => exists[i]);
    if (found.length) found.forEach((photo) => items.push({ hobbyIndex, ...photo }));
    else items.push({ hobbyIndex, src: null, caption: "" }); // keeps activities without photos visible
  }
  return items;
}

function hobbyTile(item, i, hobbies) {
  const title = escapeHtml(hobbies[item.hobbyIndex].title);
  const label = escapeHtml(item.caption || hobbies[item.hobbyIndex].title);
  const visual = item.src
    ? `<img src="${escapeHtml(item.src)}" alt="" loading="lazy">`
    : `<span class="tile-text">${title}</span>`;
  return `<li data-hobby="${item.hobbyIndex}"><button class="hobby-tile${item.src ? "" : " is-text"}" type="button" data-item="${i}" aria-label="Open: ${label}">
    ${visual}<span class="tile-label">${title}</span></button></li>`;
}

function createHobbyViewer() {
  const dialog = document.createElement("dialog");
  dialog.className = "hobby-viewer";
  dialog.setAttribute("aria-label", "Activity photo");
  dialog.innerHTML = `
    <button class="viewer-close" type="button" aria-label="Close">×</button>
    <div class="viewer-body">
      <div class="viewer-media"></div>
      <div class="viewer-text">
        <p class="kicker" data-v-kicker></p>
        <h3 data-v-title></h3>
        <p class="supports" data-v-supports></p>
        <p data-v-desc></p>
        <div class="viewer-nav">
          <button type="button" data-v-prev aria-label="Previous">←</button>
          <span data-v-count></span>
          <button type="button" data-v-next aria-label="Next">→</button>
        </div>
      </div>
    </div>`;
  document.body.append(dialog);
  return dialog;
}

async function initHobbies() {
  const box = document.querySelector("#hobby-gallery");
  try {
    const { hobbies = [], photoFolder = "assets/images/activities/" } = await getHobbies();
    if (!hobbies.length) throw new Error("hobbies.json has no hobbies");
    const items = await buildHobbyItems(hobbies, photoFolder);

    box.innerHTML = `
      <ul class="hobby-grid" tabindex="0" aria-label="Activity photos">${items.map((item, i) => hobbyTile(item, i, hobbies)).join("")}</ul>
      <div class="hobby-scroll" hidden>
        <button type="button" data-hscroll="-1" aria-label="Scroll left">←</button>
        <button type="button" data-hscroll="1" aria-label="Scroll right">→</button>
      </div>`;

    const strip = box.querySelector(".hobby-grid");
    const scrollControls = box.querySelector(".hobby-scroll");
    const [left, right] = scrollControls.querySelectorAll("button");
    const updateScroll = () => {
      scrollControls.hidden = strip.scrollWidth <= strip.clientWidth + 2;
      left.disabled = strip.scrollLeft <= 2;
      right.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2;
    };
    scrollControls.addEventListener("click", (event) => {
      const button = event.target.closest("[data-hscroll]");
      if (button) strip.scrollBy({ left: Number(button.dataset.hscroll) * strip.clientWidth * 0.8 });
    });
    strip.addEventListener("scroll", () => requestAnimationFrame(updateScroll), { passive: true });
    window.addEventListener("resize", updateScroll);
    updateScroll();

    const viewer = createHobbyViewer();
    const media = viewer.querySelector(".viewer-media");
    let order = [];
    let position = 0;

    const render = () => {
      const item = items[order[position]];
      const hobby = hobbies[item.hobbyIndex];
      media.innerHTML = item.src
        ? `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption || hobby.title)}">`
        : `<span class="tile-text">${escapeHtml(hobby.title)}</span>`;
      media.classList.toggle("is-text", !item.src);
      viewer.querySelector("[data-v-kicker]").textContent = item.caption ? hobby.title : "Activity";
      viewer.querySelector("[data-v-title]").textContent = item.caption || hobby.title;
      viewer.querySelector("[data-v-supports]").innerHTML = (hobby.supports || []).map((s) => `<span>${escapeHtml(s)}</span>`).join("");
      viewer.querySelector("[data-v-desc]").textContent = hobby.description || "";
      viewer.querySelector("[data-v-count]").textContent = `${position + 1} / ${order.length}`;
      viewer.querySelector(".viewer-nav").hidden = order.length < 2;
    };
    const step = (delta) => { position = (position + delta + order.length) % order.length; render(); };

    box.addEventListener("click", (event) => {
      const tile = event.target.closest("[data-item]");
      if (!tile) return;
      order = items.map((_, i) => i);
      position = Number(tile.dataset.item);
      render();
      viewer.showModal();
    });
    viewer.querySelector("[data-v-prev]").addEventListener("click", () => step(-1));
    viewer.querySelector("[data-v-next]").addEventListener("click", () => step(1));
    viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", (event) => { if (event.target === viewer) viewer.close(); });
    viewer.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });
    let touchX = null;
    media.addEventListener("touchstart", (event) => { touchX = event.touches[0].clientX; }, { passive: true });
    media.addEventListener("touchend", (event) => {
      if (touchX === null) return;
      const dx = event.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      touchX = null;
    });
  } catch (error) {
    console.error(error);
    box.previousElementSibling?.remove();
    document.querySelector("#hobbies")?.remove();
    box.remove();
  }
}

// D.1: each project as an achievement with its first screenshot as evidence.
function roleAchievement(project) {
  const image = (project.images || [])[0];
  const src = image ? localPath(typeof image === "string" ? image : image.src) : "";
  const thumb = src
    ? `<button class="image-trigger achievement-thumb" type="button" data-image="${escapeHtml(src)}" data-alt="${escapeHtml(project.name)} screenshot" aria-label="View ${escapeHtml(project.name)} screenshot"><img src="${escapeHtml(src)}" alt="" loading="lazy"></button>`
    : "";
  return `<li>${thumb}<div><a href="${localPath(`about-me/#project-${escapeHtml(project.id)}`)}">${escapeHtml(project.name)}</a>
    <span>${escapeHtml(project.role)} · ${escapeHtml(project.period || "")}</span></div></li>`;
}

function explorerItem(project) {
  return `<li><a class="tree-item" href="${localPath(`about-me/#project-${escapeHtml(project.id)}`)}"><span class="ficon proj">◆</span>${escapeHtml(project.id)}</a></li>`;
}

function projectIndexItem(project) {
  return `<li><a href="${localPath(`about-me/#project-${escapeHtml(project.id)}`)}">
    <span class="num">${escapeHtml(project.number)}</span>
    <span class="name">${escapeHtml(project.name)}</span>
    <span class="role">${escapeHtml(project.role)}<span class="period">${escapeHtml(project.period || "")}</span></span>
    <span class="arrow" aria-hidden="true">→</span>
  </a></li>`;
}

// Hide images that fail to load (missing screenshots/photos) instead of showing placeholders.
function watchImages(root = document) {
  root.querySelectorAll("img").forEach((image) => {
    const markError = () => {
      image.closest(".case-media, .profile-image")?.classList.add("has-error");
    };
    if (image.complete && image.naturalWidth === 0 && image.getAttribute("src")) markError();
    else image.addEventListener("error", markError);
  });
}

function initLightbox() {
  const dialog = document.querySelector("#lightbox");
  const image = dialog.querySelector("img");
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".image-trigger");
    if (!trigger) return;
    image.src = trigger.dataset.image; image.alt = trigger.dataset.alt; dialog.showModal();
  });
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
}

// Evidence links (certificates, schedules) appear only once their file exists.
async function initEvidenceLinks() {
  for (const row of document.querySelectorAll("[data-evidence]")) {
    let docs = [];
    try { docs = JSON.parse(row.dataset.evidence); } catch { continue; }
    for (const doc of docs) {
      for (const path of doc.paths) {
        const url = localPath(path);
        const found = await fetch(url, { method: "HEAD" }).then((r) => r.ok).catch(() => false);
        if (!found) continue;
        row.insertAdjacentHTML("beforeend", `<a class="button button-secondary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(doc.label)} ↗</a>`);
        break;
      }
    }
  }
}

function initContact() {
  document.querySelectorAll("[data-contact]").forEach((link) => {
    if (profileData.email) link.href = `mailto:${profileData.email}`;
    else (link.closest("li") || link).remove();
  });
  document.querySelectorAll("[data-github-profile]").forEach((link) => link.href = profileData.github);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#project-grid").innerHTML = projects.map(projectCard).join("");
  document.querySelector("#project-index").innerHTML = projects.map(projectIndexItem).join("");
  document.querySelector("#role-achievements").innerHTML = projects.map(roleAchievement).join("");
  document.querySelector("#explorer-projects").innerHTML = projects.map(explorerItem).join("");
  initNavigation(); initWork(); initProjectSlider(); initProjectEvidence(); watchImages(); initHobbies(); initLightbox(); initContact(); initEvidenceLinks();
  document.querySelector("#year").textContent = new Date().getFullYear();
});
