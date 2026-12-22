const THEME_KEY = "portfolio-theme";

function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const initial = saved || "dark";
  document.documentElement.setAttribute("data-theme", initial);
  updateThemeIcon(initial);

  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_KEY, next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function loadJson(path) {
  const res = await fetch(path);
  if (!res.ok) {
    throw new Error(`Failed to load ${path}: ${res.status}`);
  }
  return res.json();
}

function renderResume(resume) {
  document.title = `${resume.name} — Portfolio & Resume`;
  document.getElementById("nav-name").textContent = resume.name;
  document.getElementById("hero-name").textContent = resume.name;
  document.getElementById("hero-title").textContent = resume.title;
  document.getElementById("hero-location").textContent = resume.location;
  document.getElementById("hero-summary").textContent = resume.summary;
  document.getElementById("about-text").textContent = resume.about;
  document.getElementById("footer-name").textContent = resume.name;
  document.getElementById("year").textContent = new Date().getFullYear();

  const emailEl = document.getElementById("contact-email");
  emailEl.textContent = resume.email;
  emailEl.href = `mailto:${resume.email}`;

  const resumeBtn = document.getElementById("resume-btn");
  if (resume.resumePdf) {
    resumeBtn.href = resume.resumePdf;
  }

  const socialEl = document.getElementById("social-links");
  socialEl.innerHTML = (resume.social || [])
    .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)}</a>`)
    .join("");

  const expEl = document.getElementById("experience-list");
  expEl.innerHTML = (resume.experience || [])
    .map(
      (job) => `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${escapeHtml(job.role)} &middot; ${escapeHtml(job.company)}</h3>
          <span class="card-meta">${escapeHtml(job.period)}</span>
        </div>
        <div class="card-meta">${escapeHtml(job.location || "")}</div>
        <ul>
          ${(job.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </article>`
    )
    .join("");

  const skillsEl = document.getElementById("skills-container");
  skillsEl.innerHTML = Object.entries(resume.skills || {})
    .map(
      ([category, items]) => `
      <article class="card">
        <h3 class="card-title">${escapeHtml(category)}</h3>
        <div class="tags">
          ${items.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");

  const eduEl = document.getElementById("education-list");
  eduEl.innerHTML = (resume.education || [])
    .map(
      (edu) => `
      <article class="card">
        <div class="card-header">
          <h3 class="card-title">${escapeHtml(edu.degree)}</h3>
          <span class="card-meta">${escapeHtml(edu.period)}</span>
        </div>
        <div class="card-meta">${escapeHtml(edu.institution)}</div>
      </article>`
    )
    .join("");
}

function renderProjects(projects) {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = (projects || [])
    .map(
      (p) => `
      <article class="card">
        <h3 class="card-title">${escapeHtml(p.title)}</h3>
        <p class="card-meta">${escapeHtml(p.description)}</p>
        <div class="tags">
          ${(p.tech || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-links">
          ${p.repo ? `<a href="${escapeHtml(p.repo)}" target="_blank" rel="noopener">Source Code</a>` : ""}
          ${p.demo ? `<a href="${escapeHtml(p.demo)}" target="_blank" rel="noopener">Live Demo</a>` : ""}
        </div>
      </article>`
    )
    .join("");
}

function initScrollProgress() {
  const bar = document.getElementById("scroll-progress") || document.querySelector(".scroll-progress");
  if (!bar) return;

  let ticking = false;

  function update() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    bar.style.transform = `scaleX(${progress})`;
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

function initRevealObserver() {
  const targets = document.querySelectorAll(".reveal, .card");
  if (targets.length === 0) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

function initCardSpotlight() {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const items = navLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      const section = document.getElementById(id);
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  if (items.length === 0) return;

  let ticking = false;

  function setActive(activeLink) {
    items.forEach(({ link }) => {
      link.classList.toggle("active", link === activeLink);
    });
  }

  function update() {
    const scrollAnchor = window.scrollY + window.innerHeight * 0.3;
    let current = null;

    for (const item of items) {
      if (item.section.offsetTop <= scrollAnchor) {
        current = item.link;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = items[items.length - 1].link;
    }

    setActive(current);
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

async function init() {
  initTheme();
  initScrollProgress();
  initScrollSpy();
  try {
    const [resume, projects] = await Promise.all([
      loadJson("src/data/resume.json"),
      loadJson("src/data/projects.json"),
    ]);
    renderResume(resume);
    renderProjects(projects);
  } catch (err) {
    console.error(err);
  } finally {
    initRevealObserver();
    initCardSpotlight();
  }
}

document.addEventListener("DOMContentLoaded", init);
