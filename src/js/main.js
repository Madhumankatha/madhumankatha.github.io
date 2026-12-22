const THEME_KEY = "portfolio-theme";

const SOCIAL_ICONS = {
  linkedin:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
  github:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
  googledev:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
};

let onThemeChangeCallback = null;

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
      if (typeof onThemeChangeCallback === "function") {
        onThemeChangeCallback(next);
      }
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

  const profileNameEl = document.getElementById("profile-card-name");
  if (profileNameEl) {
    profileNameEl.textContent = resume.name;
  }

  const avatarEl = document.getElementById("profile-avatar");
  const avatarSrc = resume.profileImage || resume.avatar;
  if (avatarEl && avatarSrc) {
    avatarEl.src = avatarSrc;
    avatarEl.alt = `${resume.name} profile photo`;
  }

  const statsEl = document.getElementById("profile-stats");
  if (statsEl && Array.isArray(resume.stats)) {
    statsEl.innerHTML = resume.stats
      .map(
        (st) => `
        <div class="stat-item">
          <span class="stat-value">${escapeHtml(st.value)}</span>
          <span class="stat-label">${escapeHtml(st.label)}</span>
        </div>`
      )
      .join("");
  }

  const emailEl = document.getElementById("contact-email");
  emailEl.textContent = resume.email;
  emailEl.href = `mailto:${resume.email}`;

  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn && resume.email) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(resume.email);
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      } catch {
        window.location.href = `mailto:${resume.email}`;
      }
    });
  }

  const resumeBtn = document.getElementById("resume-btn");
  if (resume.resumePdf) {
    resumeBtn.href = resume.resumePdf;
  }

  const socialEl = document.getElementById("social-links");
  socialEl.innerHTML = (resume.social || [])
    .map((s) => {
      const iconSvg = SOCIAL_ICONS[s.icon] || "";
      return `<a href="${escapeHtml(s.url)}" class="social-pill" target="_blank" rel="noopener">${iconSvg}<span>${escapeHtml(s.label)}</span></a>`;
    })
    .join("");

  const dev = resume.developerProfile || {};
  const badgeItems = Array.isArray(resume.badges)
    ? resume.badges
    : Array.isArray(dev.badges)
      ? dev.badges
      : [];

  if (resume.developerProfile) {
    const titleEl = document.getElementById("gdev-title");
    const handleEl = document.getElementById("gdev-handle");
    const linkEl = document.getElementById("gdev-link");
    const descEl = document.getElementById("gdev-desc");
    const badgesEl = document.getElementById("gdev-badges-list");
    const pillEl = document.getElementById("gdev-badge-pill");

    if (titleEl && dev.title) titleEl.textContent = dev.title;
    if (handleEl && dev.handle) handleEl.textContent = dev.handle;
    if (linkEl && dev.url) linkEl.href = dev.url;
    if (pillEl && dev.url) pillEl.href = dev.url;
    if (descEl && dev.description) descEl.textContent = dev.description;
    if (badgesEl && badgeItems.length > 0) {
      badgesEl.innerHTML = badgeItems
        .map((badge) => {
          const label = typeof badge === "string" ? badge : badge.title || badge.name || badge.label || "";
          return `<span class="badge-chip">${escapeHtml(label)}</span>`;
        })
        .join("");
    }
  }

  const badgesGridEl = document.getElementById("badges-grid");
  if (badgesGridEl && badgeItems.length > 0) {
    const fallbackUrl = dev.url || "https://g.dev/madhumankatha";
    badgesGridEl.innerHTML = badgeItems
      .map((badge) => {
        if (typeof badge === "string") {
          return `
          <article class="card badge-card">
            <div class="card-header">
              <h3 class="card-title">${escapeHtml(badge)}</h3>
              <span class="badge-chip">Google Dev</span>
            </div>
            <p class="card-meta">Verified Developer Pathway</p>
            <div class="project-links">
              <a href="${escapeHtml(fallbackUrl)}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener">View Profile ↗</a>
            </div>
          </article>`;
        }
        const title = badge.title || badge.name || badge.label || "Developer Badge";
        const issuer = badge.issuer || badge.category || "Google Developer Program";
        const desc = badge.description || "";
        const url = badge.url || fallbackUrl;
        return `
        <article class="card badge-card">
          <div class="card-header">
            <h3 class="card-title">${escapeHtml(title)}</h3>
            <span class="badge-chip">${escapeHtml(issuer)}</span>
          </div>
          ${desc ? `<p>${escapeHtml(desc)}</p>` : ""}
          <div class="project-links">
            <a href="${escapeHtml(url)}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener">View Badge ↗</a>
          </div>
        </article>`;
      })
      .join("");
  }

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
        <p>${escapeHtml(p.description)}</p>
        <div class="tags">
          ${(p.tech || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
        <div class="project-links">
          ${p.repo ? `<a href="${escapeHtml(p.repo)}" class="btn btn-secondary btn-sm" target="_blank" rel="noopener">Source Code ↗</a>` : ""}
          ${p.demo ? `<a href="${escapeHtml(p.demo)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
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
    { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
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

function initCardTilt() {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const card = document.getElementById("profile-card");
  if (!card) return;

  card.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = nx * 10;
    const rotateX = -ny * 10;
    card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
}

function initParallax() {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const elements = Array.from(document.querySelectorAll("[data-parallax]"));
  if (elements.length === 0) return;

  let ticking = false;

  function update() {
    const scrollY = window.scrollY;
    const isMobile = window.innerWidth < 860;
    for (const el of elements) {
      if (isMobile && (el.classList.contains("hero-content") || el.classList.contains("hero-profile"))) {
        el.style.transform = "";
        continue;
      }
      const speed = parseFloat(el.getAttribute("data-parallax")) || 0;
      const offset = scrollY * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    }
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

function initThreeBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof window.THREE === "undefined") return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const THREE = window.THREE;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 14;

  // Particle constellation
  const particleCount = window.innerWidth < 680 ? 220 : 420;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 34;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.085,
    transparent: true,
    opacity: 0.7,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Floating geometric wireframe core
  const coreGeo = new THREE.IcosahedronGeometry(3.6, 1);
  const coreMat = new THREE.MeshBasicMaterial({
    wireframe: true,
    transparent: true,
    opacity: 0.16,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.position.set(5.2, 0.8, -4);
  scene.add(coreMesh);

  // Secondary subtle orbital ring
  const ringGeo = new THREE.TorusGeometry(5.2, 0.025, 12, 72);
  const ringMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.2,
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  ringMesh.position.copy(coreMesh.position);
  ringMesh.rotation.x = Math.PI / 3;
  scene.add(ringMesh);

  function applyThemeColors(theme) {
    if (theme === "light") {
      particleMat.color.setHex(0x0284c7);
      particleMat.opacity = 0.45;
      coreMat.color.setHex(0x4f46e5);
      coreMat.opacity = 0.12;
      ringMat.color.setHex(0x0284c7);
      ringMat.opacity = 0.14;
    } else {
      particleMat.color.setHex(0x38bdf8);
      particleMat.opacity = 0.72;
      coreMat.color.setHex(0x818cf8);
      coreMat.opacity = 0.18;
      ringMat.color.setHex(0x38bdf8);
      ringMat.opacity = 0.22;
    }
  }

  applyThemeColors(document.documentElement.getAttribute("data-theme") || "dark");
  onThemeChangeCallback = applyThemeColors;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener(
    "pointermove",
    (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 1.4;
      targetY = (e.clientY / window.innerHeight - 0.5) * 1.0;
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    window.requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    const scrollProgress = Math.min(window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1), 1);

    currentX += (targetX - currentX) * 0.04;
    currentY += (targetY - currentY) * 0.04;

    particles.rotation.y = elapsed * 0.025 + currentX * 0.25;
    particles.rotation.x = currentY * 0.15 + scrollProgress * 0.35;

    coreMesh.rotation.x = elapsed * 0.14 + scrollProgress * 1.2;
    coreMesh.rotation.y = elapsed * 0.18 + currentX * 0.4;

    ringMesh.rotation.z = elapsed * 0.12;
    ringMesh.rotation.y = elapsed * 0.08 - currentX * 0.3;

    camera.position.x = currentX * 0.6;
    camera.position.y = -currentY * 0.4 - scrollProgress * 2.2;
    camera.lookAt(0, -scrollProgress * 1.2, -2);

    renderer.render(scene, camera);
  }

  animate();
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
  initThreeBackground();
  initParallax();
  initScrollProgress();
  initScrollSpy();
  initCardTilt();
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
