import { projects, profileData } from "./data.js";
import { initNavigation } from "./navigation.js";
import { initWork } from "./work.js";

const localPath = (path) => document.body.classList.contains("page-home") ? path : `../${path}`;

function projectCard(project) {
  const imagePath = localPath(project.image);
  return `<article class="project-card">
    <div class="project-preview">
      <button class="image-trigger" type="button" data-image="${imagePath}" data-alt="${project.name} project screenshot" aria-label="Enlarge ${project.name} screenshot">
        <img src="${imagePath}" alt="${project.name} project screenshot" loading="lazy">
        <span class="image-fallback" aria-hidden="true">screenshot pending<br><small>${project.image}</small></span>
      </button>
    </div>
    <div class="project-content"><div class="card-kicker">project_${project.number}</div><h3>${project.name}</h3><p class="project-overview">${project.overview}</p>
      <dl class="detail-list"><div><dt>Initial need</dt><dd>${project.problem}</dd></div><div><dt>Personal role</dt><dd>${project.role}</dd></div><div><dt>Contribution</dt><dd>${project.contribution}</dd></div><div><dt>Technical implementation</dt><dd>${project.implementation}</dd></div><div><dt>Outcome</dt><dd>${project.outcome}</dd></div></dl>
      <div class="button-row"><a class="button button-small" href="${project.launch}" target="_blank" rel="noopener noreferrer">Launch ↗</a><a class="button button-small button-secondary" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
    </div></article>`;
}

function initImages() {
  document.querySelectorAll("img").forEach((image) => {
    image.addEventListener("error", () => image.closest(".image-trigger, .profile-image, .activity-photo")?.classList.add("has-error"));
  });
}

function initLightbox() {
  const dialog = document.querySelector("#lightbox");
  const image = dialog.querySelector("img");
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".image-trigger");
    if (!trigger || trigger.classList.contains("has-error")) return;
    image.src = trigger.dataset.image; image.alt = trigger.dataset.alt; dialog.showModal();
  });
  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
}

function initProjectSlider() {
  const slider = document.querySelector("#project-slider");
  if (!slider) return;
  const track = slider.querySelector("#project-grid");
  const slides = [...track.children];
  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.setAttribute("aria-hidden", String(!active));
      slide.querySelectorAll("a, button").forEach((control) => control.tabIndex = active ? 0 : -1);
    });
    slider.querySelector("[data-project-current]").textContent = String(activeIndex + 1).padStart(2, "0");
  };

  slider.querySelector("[data-project-prev]").addEventListener("click", () => showSlide(activeIndex - 1));
  slider.querySelector("[data-project-next]").addEventListener("click", () => showSlide(activeIndex + 1));
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
    if (event.key === "ArrowRight") showSlide(activeIndex + 1);
  });
  showSlide(0);
}

function initActivityGalleries() {
  document.querySelectorAll("[data-activity-gallery]").forEach((gallery) => {
    const track = gallery.querySelector(".activity-gallery-track");
    const photos = [...gallery.querySelectorAll(".activity-photo")];
    const counter = gallery.querySelector("[data-gallery-current]");
    let ticking = false;

    const updateCounter = () => {
      const index = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      counter.textContent = String(Math.min(index + 1, photos.length)).padStart(2, "0");
      ticking = false;
    };

    track.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateCounter);
        ticking = true;
      }
    }, { passive: true });
  });
}

function initContact() {
  const contact = document.querySelector("#contact-link");
  if (profileData.email) contact.href = `mailto:${profileData.email}`;
  else contact.remove();
  document.querySelectorAll("[data-github-profile]").forEach((link) => link.href = profileData.github);
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#project-grid").innerHTML = projects.map(projectCard).join("");
  initNavigation(); initWork(); initImages(); initLightbox(); initProjectSlider(); initActivityGalleries(); initContact();
  document.querySelector("#year").textContent = new Date().getFullYear();
});
