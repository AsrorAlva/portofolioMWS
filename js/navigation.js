const FILES = { home: "README.md", "about-me": "about-me.md", work: "work.md", "side-work": "side-work.md" };
const STORAGE_KEY = "sidebar";
const mobile = window.matchMedia("(max-width: 900px)");

const currentPage = () =>
  [...document.body.classList].find((name) => name.startsWith("page-"))?.slice(5) || "home";

function markActivePage(page) {
  document.querySelectorAll("[data-page]").forEach((link) => {
    const active = link.dataset.page === page;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
  });
  document.querySelectorAll("[data-page-file]").forEach((el) => el.textContent = FILES[page]);
  document.title = `${FILES[page]} — Muhammad Asror Alva`;
}

function buildOutline(page) {
  const outline = document.querySelector("#outline");
  const headings = [...document.querySelectorAll(`#${page} h2[id]`)];
  if (!headings.length) {
    outline.closest("details").hidden = true;
    return;
  }
  outline.innerHTML = headings
    .map((h) => `<li><a class="tree-item" href="#${h.id}">${h.textContent}</a></li>`)
    .join("");
}

function initSidebar() {
  const root = document.documentElement;
  const sidebar = document.querySelector("#sidebar");
  const toggles = [...document.querySelectorAll("[data-sidebar-toggle]")];

  const stored = () => {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  };
  const setOpen = (open, remember = false) => {
    root.dataset.sidebar = open ? "open" : "closed";
    toggles.forEach((button) => button.setAttribute("aria-expanded", String(open)));
    if (remember && !mobile.matches) {
      try { localStorage.setItem(STORAGE_KEY, open ? "open" : "closed"); } catch { /* private mode */ }
    }
  };
  const isOpen = () => root.dataset.sidebar === "open";
  const defaultOpen = () => !mobile.matches && stored() !== "closed";

  setOpen(defaultOpen());
  mobile.addEventListener("change", () => setOpen(defaultOpen()));

  toggles.forEach((button) => button.addEventListener("click", () => setOpen(!isOpen(), true)));

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "b") {
      event.preventDefault();
      setOpen(!isOpen(), true);
    }
    if (event.key === "Escape" && mobile.matches && isOpen()) setOpen(false);
  });

  // On small screens the Explorer is a drawer: close it after navigating or clicking outside.
  sidebar.addEventListener("click", (event) => {
    if (mobile.matches && event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!mobile.matches || !isOpen()) return;
    if (!sidebar.contains(event.target) && !event.target.closest("[data-sidebar-toggle]")) setOpen(false);
  });
}

export function initNavigation() {
  const page = currentPage();
  markActivePage(page);
  buildOutline(page);
  initSidebar();
}
