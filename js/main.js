/**
 * ============================================================================
 * PORTFOLIO MAIN SCRIPT
 * ============================================================================
 * Renders content from window.PORTFOLIO_DATA (js/data.js) and powers:
 * - Light/Dark theme toggle with localStorage persistence
 * - Responsive mobile hamburger menu & active scroll spy
 * - Hero typing animation & profile.json snapshot
 * - IntersectionObserver scroll reveals & animated skill progress bars
 * - Certificate category filters & accessible keyboard-navigable lightbox
 * - Contact form (Formspree or mailto fallback)
 * ============================================================================
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA is missing. Make sure js/data.js is loaded before js/main.js.");
    return;
  }

  /* --------------------------------------------------------------------------
   * SVG Icon Helper Library (Crisp inline icons, zero external dependencies)
   * -------------------------------------------------------------------------- */
  const ICONS = {
    github: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    linkedin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    email: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    mapPin: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    folder: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    globe: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
    database: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
    wrench: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
    cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`,
    users: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    clock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
    compass: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`,
    message: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    bulb: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path></svg>`
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* --------------------------------------------------------------------------
   * 1. RENDER CONTENT FROM PORTFOLIO_DATA
   * -------------------------------------------------------------------------- */
  function createSocialAnchors() {
    const { contact, name } = data.profile;
    const links = [
      { label: `${name} on GitHub`, href: contact.github, icon: ICONS.github, external: true },
      { label: `${name} on LinkedIn`, href: contact.linkedin, icon: ICONS.linkedin, external: true },
      { label: `Email ${name}`, href: `mailto:${contact.email}`, icon: ICONS.email, external: false }
    ];

    return links
      .map(
        (item) => `
          <a
            href="${escapeHtml(item.href)}"
            class="icon-btn"
            aria-label="${escapeHtml(item.label)}"
            title="${escapeHtml(item.label)}"
            ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
          >
            ${item.icon}
          </a>`
      )
      .join("");
  }

  function renderHeroAndAbout() {
    const { profile, education } = data;
    document.getElementById("nav-brand-name").textContent = profile.name;
    document.getElementById("hero-eyebrow").textContent = profile.eyebrow;
    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-static-title").textContent = profile.staticTitle;
    document.getElementById("hero-tagline").textContent = profile.tagline;

    const resumeBtn = document.getElementById("hero-resume-btn");
    resumeBtn.href = profile.resumeUrl;

    const socialMarkup = createSocialAnchors();
    document.getElementById("hero-socials").innerHTML = socialMarkup;
    document.getElementById("footer-socials").innerHTML = socialMarkup;
    document.getElementById("footer-copy").innerHTML =
      `&copy; ${new Date().getFullYear()} ${escapeHtml(profile.name)}. Built with HTML, CSS &amp; Vanilla JS.`;

    // Profile JSON card in Hero
    const edu = education[0] || {};
    const codeSnippet = document.getElementById("hero-code-snippet");
    codeSnippet.innerHTML = `{
  <span class="code-key">"name"</span>: <span class="code-str">"${escapeHtml(profile.name)}"</span>,
  <span class="code-key">"degree"</span>: <span class="code-str">"${escapeHtml(edu.degree || "")}"</span>,
  <span class="code-key">"college"</span>: <span class="code-str">"${escapeHtml(edu.institution || "")}"</span>,
  <span class="code-key">"graduation"</span>: <span class="code-str">"2028"</span>,
  <span class="code-key">"focus"</span>: [
    <span class="code-str">"AI Tools &amp; Prompting"</span>,
    <span class="code-str">"Python / C++"</span>,
    <span class="code-str">"3D Web (Three.js)"</span>
  ]
}`;

    // About bio & spoken languages
    document.getElementById("about-bio").textContent = profile.bio;

    const langContainer = document.getElementById("spoken-languages");
    if (profile.spokenLanguages && profile.spokenLanguages.length > 0) {
      langContainer.innerHTML =
        `<span class="spoken-label">Languages:</span>` +
        profile.spokenLanguages
          .map(
            (lang) =>
              `<span class="badge">${escapeHtml(lang.name)} (${escapeHtml(lang.level)})</span>`
          )
          .join("");
    }

    // Education Timeline
    const eduList = document.getElementById("education-list");
    eduList.innerHTML = education
      .map(
        (item) => `
        <article class="timeline-item">
          <span class="timeline-period">${escapeHtml(item.period)}</span>
          <h4 class="timeline-degree">${escapeHtml(item.degree)}</h4>
          <p class="timeline-college">${escapeHtml(item.institution)} &bull; ${escapeHtml(item.location)}</p>
          <div class="timeline-meta">
            ${(item.highlights || [])
              .map((hl) => `<span class="badge">${escapeHtml(hl)}</span>`)
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderTechnicalSkills() {
    const grid = document.getElementById("technical-skills-grid");
    grid.innerHTML = data.technicalSkills
      .map((group) => {
        const groupIcon = ICONS[group.icon] || ICONS.code;
        const itemsHtml = group.items
          .map((skill) => {
            if (skill.isPlaceholder) {
              return `<div class="skill-placeholder-box">${escapeHtml(skill.placeholderText)}</div>`;
            }
            const pct = Math.max(0, Math.min(100, Number(skill.level) || 0));
            return `
              <div class="skill-item">
                <div class="skill-item-top">
                  <span class="skill-chip">
                    <span class="skill-icon" aria-hidden="true">${escapeHtml(skill.icon || "•")}</span>
                    <span>${escapeHtml(skill.name)}</span>
                  </span>
                  <span class="skill-level-label">${escapeHtml(skill.levelLabel)}</span>
                </div>
                <div class="skill-bar-track" role="progressbar" aria-label="${escapeHtml(skill.name)} proficiency" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
                  <div class="skill-bar-fill" data-level="${pct}"></div>
                </div>
              </div>`;
          })
          .join("");

        return `
          <article class="card skill-category-card reveal" data-tilt>
            <div class="skill-category-header">
              <h3 class="skill-category-title">
                <span style="color: var(--accent); display:inline-grid; place-items:center;">${groupIcon}</span>
                <span>${escapeHtml(group.category)}</span>
              </h3>
            </div>
            <div class="skill-list">${itemsHtml}</div>
          </article>`;
      })
      .join("");
  }

  function renderSoftSkills() {
    const grid = document.getElementById("soft-skills-grid");
    grid.innerHTML = data.softSkills
      .map(
        (skill) => `
        <article class="card soft-skill-card reveal" data-tilt>
          <div class="soft-skill-icon">${ICONS[skill.icon] || ICONS.bulb}</div>
          <h3 class="soft-skill-name">${escapeHtml(skill.name)}</h3>
          <p class="soft-skill-desc">${escapeHtml(skill.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    grid.innerHTML = data.projects
      .map((proj) => {
        const tagsHtml = (proj.techStack || [])
          .map((tag) => {
            const isEdit = tag.includes("EDIT HERE");
            return `<span class="badge ${isEdit ? "badge-placeholder" : ""}">${escapeHtml(tag)}</span>`;
          })
          .join("");

        const githubBtn = proj.githubUrl
          ? `<a href="${escapeHtml(proj.githubUrl)}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>GitHub</span></a>`
          : `<span class="badge badge-placeholder">EDIT HERE: Add GitHub link</span>`;

        const liveBtn = proj.liveUrl
          ? `<a href="${escapeHtml(proj.liveUrl)}" class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>Live Demo</span></a>`
          : `<span class="badge badge-placeholder">EDIT HERE: Add Live URL</span>`;

        return `
          <article class="card project-card reveal" data-tilt>
            <div>
              <div class="project-top">
                <span class="project-folder">${ICONS.folder}</span>
                <span class="badge">${escapeHtml(proj.category || "Project")}</span>
              </div>
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-desc">${escapeHtml(proj.description)}</p>
              <div class="project-tags">${tagsHtml}</div>
            </div>
            <div class="project-links">
              ${githubBtn}
              ${liveBtn}
            </div>
          </article>`;
      })
      .join("");
  }

  /* --------------------------------------------------------------------------
   * 2. CERTIFICATES FILTERING & LIGHTBOX MODAL
   * -------------------------------------------------------------------------- */
  let activeCategory = "All";
  let filteredCertificates = [...data.certificates];
  let currentLightboxIndex = 0;
  let lastFocusedElement = null;

  function renderCertificateFilters() {
    const filterBar = document.getElementById("certificate-filters");
    const categories = data.certificateCategories || ["All", "Programming", "Web Dev", "Cloud", "Others"];

    filterBar.innerHTML = categories
      .map((cat) => {
        const isActive = cat === activeCategory;
        return `
          <button
            type="button"
            class="filter-btn ${isActive ? "active" : ""}"
            data-category="${escapeHtml(cat)}"
            aria-pressed="${isActive}"
          >
            ${escapeHtml(cat)}
          </button>`;
      })
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category");
        renderCertificateFilters();
        renderCertificatesGrid();
      });
    });
  }

  function renderCertificatesGrid() {
    const grid = document.getElementById("certificates-grid");
    filteredCertificates =
      activeCategory === "All"
        ? [...data.certificates]
        : data.certificates.filter((cert) => cert.category === activeCategory);

    if (filteredCertificates.length === 0) {
      grid.innerHTML = `
        <div class="card" style="grid-column: 1 / -1; text-align:center;">
          <p style="color: var(--text-secondary);">
            No certificates in <strong>${escapeHtml(activeCategory)}</strong> yet. Add entries in <code>js/data.js</code>.
          </p>
        </div>`;
      return;
    }

    grid.innerHTML = filteredCertificates
      .map(
        (cert, index) => `
        <button
          type="button"
          class="card cert-card"
          data-cert-index="${index}"
          data-tilt
          aria-label="Open certificate: ${escapeHtml(cert.title)} issued by ${escapeHtml(cert.issuer)}"
        >
          <div class="cert-thumb-wrap">
            <img
              class="cert-thumb"
              src="${escapeHtml(cert.image)}"
              alt="${escapeHtml(cert.title)} — ${escapeHtml(cert.issuer)}"
              loading="lazy"
            />
            <span class="cert-category-pill">${escapeHtml(cert.category)}</span>
          </div>
          <div class="cert-body">
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
            <p class="cert-date">${escapeHtml(cert.date)}</p>
          </div>
        </button>`
      )
      .join("");

    grid.querySelectorAll(".cert-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.getAttribute("data-cert-index"));
        openLightbox(idx, card);
      });
    });

    bindTiltCards();
  }

  const lightbox = document.getElementById("certificate-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCategory = document.getElementById("lightbox-category");
  const lightboxIssuerDate = document.getElementById("lightbox-issuer-date");
  const lightboxVerify = document.getElementById("lightbox-verify");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  const lightboxPrevBtn = document.getElementById("lightbox-prev");
  const lightboxNextBtn = document.getElementById("lightbox-next");

  function updateLightboxContent() {
    const cert = filteredCertificates[currentLightboxIndex];
    if (!cert) return;

    lightboxImg.src = cert.image;
    lightboxImg.alt = `${cert.title} certificate issued by ${cert.issuer}`;
    lightboxTitle.textContent = cert.title;
    lightboxCategory.textContent = cert.category;
    lightboxIssuerDate.textContent = cert.certId
      ? `${cert.issuer} • ${cert.date} • ID: ${cert.certId}`
      : `${cert.issuer} • ${cert.date}`;

    if (cert.verifyUrl) {
      lightboxVerify.href = cert.verifyUrl;
      lightboxVerify.classList.remove("btn-disabled");
      lightboxVerify.removeAttribute("aria-disabled");
      lightboxVerify.textContent = "Verify Credential";
    } else {
      lightboxVerify.href = "#";
      lightboxVerify.classList.add("btn-disabled");
      lightboxVerify.setAttribute("aria-disabled", "true");
      lightboxVerify.textContent = "No Verify Link Yet";
    }
  }

  function openLightbox(index, triggerEl) {
    lastFocusedElement = triggerEl || document.activeElement;
    currentLightboxIndex = index;
    updateLightboxContent();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function stepLightbox(delta) {
    if (filteredCertificates.length === 0) return;
    currentLightboxIndex =
      (currentLightboxIndex + delta + filteredCertificates.length) % filteredCertificates.length;
    updateLightboxContent();
  }

  function setupLightboxEvents() {
    lightboxCloseBtn.addEventListener("click", closeLightbox);
    lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
    lightboxNextBtn.addEventListener("click", () => stepLightbox(1));

    lightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* --------------------------------------------------------------------------
   * 3. CONTACT SECTION & FORM
   * -------------------------------------------------------------------------- */
  function renderContactSection() {
    const { contact, location } = data.profile;
    const list = document.getElementById("contact-links-list");

    const rows = [
      {
        label: "Email",
        value: contact.email,
        href: `mailto:${contact.email}`,
        icon: ICONS.email,
        external: false
      },
      {
        label: "GitHub",
        value: contact.github.replace(/^https?:\/\//, ""),
        href: contact.github,
        icon: ICONS.github,
        external: true
      },
      {
        label: "LinkedIn",
        value: contact.linkedin.replace(/^https?:\/\//, ""),
        href: contact.linkedin,
        icon: ICONS.linkedin,
        external: true
      },
      {
        label: "Location",
        value: location,
        href: null,
        icon: ICONS.mapPin,
        external: false
      }
    ];

    list.innerHTML = rows
      .map((row) => {
        const inner = `
          <span class="contact-link-icon">${row.icon}</span>
          <span>
            <span class="contact-link-label">${escapeHtml(row.label)}</span>
            <span class="contact-link-value">${escapeHtml(row.value)}</span>
          </span>`;
        if (!row.href) {
          return `<li class="contact-link-item">${inner}</li>`;
        }
        return `
          <li>
            <a
              class="contact-link-item"
              href="${escapeHtml(row.href)}"
              ${row.external ? 'target="_blank" rel="noopener noreferrer"' : ""}
            >
              ${inner}
            </a>
          </li>`;
      })
      .join("");

    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("contact-form-status");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      statusEl.classList.remove("error");

      const nameVal = document.getElementById("contact-name").value.trim();
      const emailVal = document.getElementById("contact-email").value.trim();
      const messageVal = document.getElementById("contact-message").value.trim();

      if (!nameVal || !emailVal || !messageVal) {
        statusEl.textContent = "Please fill in your name, email, and message.";
        statusEl.classList.add("error");
        return;
      }

      if (contact.formspreeEndpoint) {
        try {
          statusEl.textContent = "Sending...";
          const res = await fetch(contact.formspreeEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: nameVal, email: emailVal, message: messageVal })
          });
          if (res.ok) {
            statusEl.textContent = "Message sent! Thank you for reaching out.";
            form.reset();
          } else {
            throw new Error("Form submission failed");
          }
        } catch (err) {
          statusEl.textContent = "Could not send right now. Please use the email link directly.";
          statusEl.classList.add("error");
        }
      } else {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${nameVal}`);
        const body = encodeURIComponent(`Name: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`);
        window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
        statusEl.textContent = "Opening your email client with your pre-filled message...";
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 4. THEME TOGGLE, NAVIGATION & TYPING EFFECT
   * -------------------------------------------------------------------------- */
  function setupThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");

    function syncButtonState(theme) {
      const isLight = theme === "light";
      toggleBtn.setAttribute("aria-pressed", String(isLight));
      toggleBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark theme" : "Switch to light theme"
      );
    }

    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    syncButtonState(currentTheme);

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (e) {
        // Ignore storage errors in restricted contexts
      }
      syncButtonState(next);
    });
  }

  function setupMobileMenuAndScrollSpy() {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = Array.from(navMenu.querySelectorAll(".nav-link"));

    function closeMenu() {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMenu.classList.toggle("is-open", !expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });

    // Active section highlight while scrolling
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  function setupTypingAnimation() {
    const el = document.getElementById("typing-text");
    const phrases = data.profile.typingTitles || ["Aspiring Software Developer"];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      el.textContent = phrases[0];
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      const current = phrases[phraseIndex];
      if (isDeleting) {
        charIndex -= 1;
        el.textContent = current.slice(0, charIndex);
      } else {
        charIndex += 1;
        el.textContent = current.slice(0, charIndex);
      }

      let delay = isDeleting ? 45 : 78;
      if (!isDeleting && charIndex === current.length) {
        isDeleting = true;
        delay = 1700;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 350;
      }

      window.setTimeout(tick, delay);
    }

    tick();
  }

  function setupScrollAnimations() {
    const revealEls = document.querySelectorAll(".reveal");
    const skillFills = document.querySelectorAll(".skill-bar-fill");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      skillFills.forEach((bar) => {
        bar.style.width = `${bar.getAttribute("data-level") || 0}%`;
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
            bar.style.width = `${bar.getAttribute("data-level") || 0}%`;
          });
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* --------------------------------------------------------------------------
   * 5. 3D INTERACTIVE CARD TILT & HERO 3D WIREFRAME CANVAS
   * -------------------------------------------------------------------------- */
  function bindTiltCards() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reduceMotion || coarsePointer) return;

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      if (card.dataset.tiltBound === "true") return;
      card.dataset.tiltBound = "true";

      const maxDeg = card.classList.contains("code-window") ? 9 : 7;

      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;

        const rotateY = (px - 0.5) * maxDeg * 2;
        const rotateX = (0.5 - py) * maxDeg * 2;

        card.classList.add("is-tilting");
        card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        card.style.transform =
          `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px) scale(1.01)`;
      });

      card.addEventListener("pointerleave", () => {
        card.classList.remove("is-tilting");
        card.style.transform = "";
      });
    });
  }

  function setupHero3DCanvas() {
    const canvas = document.getElementById("hero-3d-canvas");
    const heroSection = document.getElementById("hero");
    if (!canvas || !heroSection) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Generate 3D icosahedron vertices & edges for a geometric tech centerpiece
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ].map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [];
    for (let i = 0; i < rawVerts.length; i++) {
      for (let j = i + 1; j < rawVerts.length; j++) {
        const d = Math.hypot(
          rawVerts[i][0] - rawVerts[j][0],
          rawVerts[i][1] - rawVerts[j][1],
          rawVerts[i][2] - rawVerts[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Floating 3D depth particles
    const particles = Array.from({ length: 42 }, (_, idx) => ({
      x: ((idx * 73) % 200 - 100) / 55,
      y: ((idx * 137) % 200 - 100) / 70,
      z: ((idx * 47) % 160 - 80) / 45,
      r: (idx % 3) + 1.1
    }));

    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let angleX = 0.4;
    let angleY = 0.6;
    let isHeroVisible = true;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = heroSection.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function rotatePoint([x, y, z], ax, ay) {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      return [x1, y2, z2];
    }

    function project([x, y, z], cx, cy, scale, distance) {
      const factor = distance / (distance - z);
      return [cx + x * scale * factor, cy + y * scale * factor, z, factor];
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const lineColor = isLight ? "rgba(29, 78, 216, 0.22)" : "rgba(96, 165, 250, 0.26)";
      const nodeColor = isLight ? "rgba(37, 99, 235, 0.45)" : "rgba(147, 197, 253, 0.55)";
      const starColor = isLight ? "rgba(29, 78, 216, 0.2)" : "rgba(96, 165, 250, 0.24)";

      const centerX = width > 900 ? width * 0.74 : width * 0.5;
      const centerY = height * 0.52;
      const radius = Math.min(width, height) * 0.28;

      // Project & render 3D star particles
      ctx.fillStyle = starColor;
      particles.forEach((p) => {
        const rot = rotatePoint([p.x, p.y, p.z], angleX * 0.35, angleY * 0.4);
        const [sx, sy, , factor] = project(rot, width * 0.5, height * 0.5, Math.min(width, height) * 0.42, 4.5);
        if (factor > 0) {
          ctx.beginPath();
          ctx.arc(sx, sy, p.r * factor * 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Project & render wireframe icosahedron
      const projected = rawVerts.map((v) => {
        const rot = rotatePoint(v, angleX, angleY);
        return project(rot, centerX, centerY, radius, 3.6);
      });

      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1.3;
      edges.forEach(([a, b]) => {
        const p1 = projected[a];
        const p2 = projected[b];
        ctx.beginPath();
        ctx.moveTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.stroke();
      });

      ctx.fillStyle = nodeColor;
      projected.forEach(([px, py, , factor]) => {
        ctx.beginPath();
        ctx.arc(px, py, 2.8 * factor, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function animate() {
      if (isHeroVisible && !reduceMotion) {
        angleY += 0.0045 + mouseX * 0.008;
        angleX += 0.0025 + mouseY * 0.006;
        drawFrame();
      }
      window.requestAnimationFrame(animate);
    }

    heroSection.addEventListener("pointermove", (event) => {
      const rect = heroSection.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    });

    heroSection.addEventListener("pointerleave", () => {
      mouseX = 0;
      mouseY = 0;
    });

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isHeroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(heroSection);

    window.addEventListener("resize", () => {
      resize();
      if (reduceMotion) drawFrame();
    });

    new MutationObserver(() => {
      if (reduceMotion) drawFrame();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    resize();
    drawFrame();
    if (!reduceMotion) {
      window.requestAnimationFrame(animate);
    }
  }

  /* --------------------------------------------------------------------------
   * INIT
   * -------------------------------------------------------------------------- */
  renderHeroAndAbout();
  renderTechnicalSkills();
  renderSoftSkills();
  renderProjects();
  renderCertificateFilters();
  renderCertificatesGrid();
  renderContactSection();

  setupThemeToggle();
  setupMobileMenuAndScrollSpy();
  setupTypingAnimation();
  setupLightboxEvents();
  setupScrollAnimations();
  bindTiltCards();
  setupHero3DCanvas();
})();
