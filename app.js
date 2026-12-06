(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const themeToggle = document.getElementById('theme-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const navItems = Array.from(document.querySelectorAll('.nav-link'));
  const skillsGrid = document.getElementById('skills-grid');
  const projectsGrid = document.getElementById('projects-grid');
  const certsGrid = document.getElementById('certs-grid');
  const skillFilters = document.getElementById('skill-filters');
  const projectFilters = document.getElementById('project-filters');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactForm = document.getElementById('contact-form');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  // Modal elements
  const modalBackdrop = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDescription = document.getElementById('modal-description');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalActions = document.getElementById('modal-actions');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Light / Dark theme toggle
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
      const isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  const initialTheme =
    document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current =
        document.documentElement.getAttribute('data-theme') === 'dark'
          ? 'dark'
          : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Ignore storage errors in restricted contexts
      }
    });
  }

  if (window.matchMedia) {
    const colorSchemeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    colorSchemeQuery.addEventListener('change', (event) => {
      try {
        if (!localStorage.getItem('theme')) {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      } catch {
        applyTheme(event.matches ? 'dark' : 'light');
      }
    });
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Render Skills
  function renderSkills(filter = 'all') {
    if (!skillsGrid || typeof SKILLS_DATA === 'undefined') return;
    const filtered =
      filter === 'all'
        ? SKILLS_DATA
        : SKILLS_DATA.filter((group) => group.category === filter);

    skillsGrid.innerHTML = filtered
      .map(
        (group) => `
        <article class="skill-card">
          <div class="skill-card-head">
            <h3>${group.title}</h3>
            <span class="skill-category-tag">${group.label}</span>
          </div>
          <div class="skill-pills">
            ${group.items.map((item) => `<span class="skill-pill">${item}</span>`).join('')}
          </div>
        </article>
      `
      )
      .join('');
  }

  // Render Projects
  function renderProjects(filter = 'all') {
    if (!projectsGrid || typeof PROJECTS_DATA === 'undefined') return;
    const filtered =
      filter === 'all'
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((project) => project.domain === filter);

    projectsGrid.innerHTML = filtered
      .map((project) => {
        const demoButton = project.liveDemoUrl
          ? `<a href="${project.liveDemoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Live Demo &nearr;</a>`
          : `<button type="button" class="btn btn-sm btn-primary" data-preview-id="${project.id}">Live Demo / Details</button>`;

        return `
          <article class="project-card">
            <div>
              <div class="project-top">
                <span class="project-badge">${project.domainLabel}</span>
                <span class="project-highlight">${project.highlight}</span>
              </div>
              <h3>${project.title}</h3>
              <p>${project.summary}</p>
              <div class="project-tags">
                ${project.tags.map((tag) => `<span>${tag}</span>`).join('')}
              </div>
            </div>
            <div class="project-actions">
              <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
                GitHub &nearr;
              </a>
              ${demoButton}
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Render Certifications
  function renderCertifications() {
    if (!certsGrid || typeof CERTIFICATIONS_DATA === 'undefined') return;
    certsGrid.innerHTML = CERTIFICATIONS_DATA.map(
      (cert) => `
      <article class="cert-card reveal">
        <div class="cert-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="8" r="6"></circle>
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
          </svg>
        </div>
        <div>
          <span class="cert-issuer">${cert.issuer}</span>
          <h3>${cert.title}</h3>
          <p>${cert.description}</p>
        </div>
      </article>
    `
    ).join('');
  }

  // Filter group handler
  function bindFilterGroup(container, onSelect) {
    if (!container) return;
    container.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (!btn) return;
      container.querySelectorAll('.filter-btn').forEach((item) => {
        item.classList.remove('active');
        item.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      onSelect(btn.dataset.filter);
    });
  }

  // Modal open/close
  function openProjectModal(projectId) {
    if (!modalBackdrop || typeof PROJECTS_DATA === 'undefined') return;
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    modalCategory.textContent = `${project.domainLabel} • ${project.highlight}`;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.summary;
    modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
    modalTags.innerHTML = project.tags.map((t) => `<span>${t}</span>`).join('');
    modalActions.innerHTML = `
      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
        View on GitHub &nearr;
      </a>
      <button type="button" class="btn btn-outline btn-sm" id="modal-close-inline">Close</button>
    `;

    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const inlineClose = document.getElementById('modal-close-inline');
    if (inlineClose) {
      inlineClose.addEventListener('click', closeProjectModal);
    }
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (projectsGrid) {
    projectsGrid.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-preview-id]');
      if (trigger) {
        openProjectModal(trigger.dataset.previewId);
      }
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop && !modalBackdrop.hidden) {
      closeProjectModal();
    }
  });

  // Mobile navigation toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        navLinks.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Header scroll shadow + active section scroll-spy
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  function updateScrollState() {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }

    const scrollPos = window.scrollY + 120;
    let currentId = sections[0]?.id || 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }

    navItems.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // Copy email to clipboard
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = copyEmailBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard');
      } catch {
        showToast(email);
      }
    });
  }

  // Lightweight mailto form
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('sender-name').value.trim();
      const subject = document.getElementById('sender-subject').value.trim();
      const message = document.getElementById('sender-message').value.trim();
      const body = `Hi Unnati,\n\n${message}\n\nBest regards,\n${name}`;
      const mailtoUrl = `mailto:unnatigupta0026@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast('Opening your email client...');
    });
  }

  // Initialize data-driven sections
  renderSkills();
  renderProjects();
  renderCertifications();
  bindFilterGroup(skillFilters, renderSkills);
  bindFilterGroup(projectFilters, renderProjects);

  // Subtle scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }
})();
