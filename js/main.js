/**
 * Suryana Saputra — Portfolio Main Script
 * Vanilla ES6+, zero external dependencies.
 * Handles bilingual state (EN/ID), dynamic section rendering,
 * accessible project case study modal, sticky navigation, and mobile drawer.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'suryana_portfolio_lang';
  const SUPPORTED_LANGS = ['en', 'id'];

  const state = {
    lang: 'en',
    activeProjectId: null,
    lastFocusedElement: null
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage restrictions
    }
    return 'en';
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  /* --------------------------------------------------------------------------
     Translation & Dynamic Rendering
     -------------------------------------------------------------------------- */
  function applyStaticTranslations(t) {
    document.documentElement.lang = state.lang;
    document.title = t.meta.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.meta.description);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = getNestedValue(t, key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-svg-i18n]').forEach((el) => {
      const key = el.getAttribute('data-svg-i18n');
      const value = getNestedValue(t, key);
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = getNestedValue(t, key);
      if (typeof value === 'string') {
        el.setAttribute('aria-label', value);
      }
    });

    // Update language switcher button states
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang');
      btn.setAttribute('aria-pressed', String(btnLang === state.lang));
    });

    // Update mobile toggle aria-label based on expanded state
    const navToggle = document.getElementById('nav-toggle');
    if (navToggle) {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-label', isExpanded ? t.nav.closeMenu : t.nav.openMenu);
    }

    const modalClose = document.getElementById('modal-close');
    if (modalClose) {
      modalClose.setAttribute('aria-label', t.projects.modal.close);
    }
  }

  function renderExpertise(t) {
    const container = document.getElementById('expertise-grid');
    if (!container) return;

    container.innerHTML = t.expertise.items
      .map(
        (item) => `
        <article class="expertise-row">
          <span class="expertise-index">${escapeHtml(item.index)}</span>
          <h3 class="expertise-title">${escapeHtml(item.title)}</h3>
          <ul class="expertise-list">
            ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
          </ul>
        </article>
      `
      )
      .join('');
  }

  function renderExperience(t) {
    const container = document.getElementById('experience-content');
    if (!container) return;

    const { pro, academic } = t.experience;

    container.innerHTML = `
      <article class="experience-block">
        <div class="experience-meta">
          <span class="experience-badge experience-badge--primary">${escapeHtml(pro.badge)}</span>
          <h3 class="experience-company">${escapeHtml(pro.company)}</h3>
          <div class="experience-role">${escapeHtml(pro.role)}</div>
          <div class="experience-period">${escapeHtml(pro.period)}</div>
        </div>
        <div class="experience-details">
          <p class="experience-desc">${escapeHtml(pro.description)}</p>
          <div class="experience-subhead">${escapeHtml(pro.respLabel)}</div>
          <ul class="experience-list">
            ${pro.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
          <div class="experience-highlights">
            ${pro.highlights
              .map(
                (h) => `
              <div class="highlight-item">
                <strong>${escapeHtml(h.value)}</strong>
                <span>${escapeHtml(h.label)}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </article>

      <aside class="academic-section" aria-label="${escapeHtml(academic.kicker)}">
        <div class="experience-block">
          <div class="experience-meta">
            <span class="experience-badge experience-badge--academic">${escapeHtml(academic.badge)}</span>
            <h3 class="experience-company">${escapeHtml(academic.company)}</h3>
            <div class="experience-role" style="color: var(--color-navy);">${escapeHtml(academic.role)}</div>
          </div>
          <div class="experience-details">
            <div class="experience-subhead">${escapeHtml(academic.kicker)}</div>
            <p class="academic-note">${escapeHtml(academic.note)}</p>
            <ul class="experience-list" style="margin-bottom: 0;">
              ${academic.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </aside>
    `;
  }

  function renderWorkflowDiagram(workflow, diagramTitle) {
    return `
      <div class="workflow-ledger">
        <div class="workflow-diagram-title">${escapeHtml(diagramTitle)}</div>
        <div class="workflow-nodes">
          ${workflow
            .map(
              (step, idx) => `
            <div class="workflow-step">
              <span class="workflow-step-num">0${idx + 1}</span>
              <div>
                <strong>${escapeHtml(step.title)}</strong>
                <span>${escapeHtml(step.detail)}</span>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  function renderProjects(t) {
    const container = document.getElementById('projects-container');
    if (!container || !window.PROJECTS_DATA) return;

    const projects = window.PROJECTS_DATA;
    const featuredProject = projects.find((p) => p.layout === 'featured');
    const secondaryProjects = projects.filter((p) => p.layout !== 'featured');

    let html = '';

    if (featuredProject) {
      const data = featuredProject[state.lang];
      html += `
        <article class="project-featured">
          <div>
            <div class="project-meta-top">
              <span class="project-num">${escapeHtml(featuredProject.number)}</span>
              <span class="project-cat">${escapeHtml(data.category)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(data.title)}</h3>
            <p class="project-overview">${escapeHtml(data.overview)}</p>

            <div class="project-impact-preview" style="margin-bottom: 1.5rem;">
              <div class="project-impact-label">${escapeHtml(t.projects.impactPreviewLabel)}</div>
              <ul class="project-impact-bullets">
                ${data.impact.map((imp) => `<li>${escapeHtml(imp)}</li>`).join('')}
              </ul>
            </div>

            <div class="project-footer" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
              <span class="project-tech-inline">${escapeHtml(featuredProject.techSummary)}</span>
              <button type="button" class="btn-case-study" data-open-project="${escapeHtml(featuredProject.id)}">
                ${escapeHtml(t.projects.readCaseStudy)} <span class="arrow" aria-hidden="true">→</span>
              </button>
            </div>
          </div>
          <div>
            ${renderWorkflowDiagram(data.workflow, t.projects.modal.workflow)}
          </div>
        </article>
      `;
    }

    secondaryProjects.forEach((project) => {
      const data = project[state.lang];
      html += `
        <article class="project-index-row">
          <span class="project-num">${escapeHtml(project.number)}</span>
          <div>
            <span class="project-cat">${escapeHtml(data.category)}</span>
            <h3 class="project-title">${escapeHtml(data.title)}</h3>
            <p class="project-overview">${escapeHtml(data.overview)}</p>
            <span class="project-tech-inline">${escapeHtml(project.techSummary)}</span>
          </div>
          <div>
            <div class="project-impact-label">${escapeHtml(t.projects.impactPreviewLabel)}</div>
            <ul class="project-impact-bullets">
              ${data.impact.slice(0, 3).map((imp) => `<li>${escapeHtml(imp)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <button type="button" class="btn-case-study" data-open-project="${escapeHtml(project.id)}">
              ${escapeHtml(t.projects.readCaseStudy)} <span class="arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      `;
    });

    container.innerHTML = html;

    // Bind case study buttons
    container.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-open-project');
        openProjectModal(projectId, btn);
      });
    });
  }

  function renderProcess(t) {
    const container = document.getElementById('process-timeline');
    if (!container) return;

    container.innerHTML = t.process.stages
      .map(
        (stage) => `
        <article class="process-stage">
          <span class="process-stage-num">${escapeHtml(stage.num)}</span>
          <h3 class="process-stage-title">${escapeHtml(stage.title)}</h3>
          <p class="process-stage-desc">${escapeHtml(stage.desc)}</p>
        </article>
      `
      )
      .join('');
  }

  function renderStack(t) {
    const container = document.getElementById('stack-grid');
    if (!container) return;

    container.innerHTML = t.stack.categories
      .map(
        (cat) => `
        <div class="stack-group">
          <h3 class="stack-group-title">${escapeHtml(cat.title)}</h3>
          <div class="stack-items">
            ${cat.items.map((item) => `<span>${escapeHtml(item)}</span>`).join('')}
          </div>
        </div>
      `
      )
      .join('');
  }

  /* --------------------------------------------------------------------------
     Project Case Study Modal
     -------------------------------------------------------------------------- */
  function renderProjectModalContent(projectId) {
    const project = window.PROJECTS_DATA && window.PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    const t = window.TRANSLATIONS[state.lang];
    const data = project[state.lang];

    const numEl = document.getElementById('modal-project-num');
    const catEl = document.getElementById('modal-project-cat');
    const titleEl = document.getElementById('modal-project-title');
    const bodyEl = document.getElementById('modal-project-body');

    if (numEl) numEl.textContent = project.number;
    if (catEl) catEl.textContent = data.category;
    if (titleEl) titleEl.textContent = data.title;

    if (bodyEl) {
      bodyEl.innerHTML = `
        <p class="project-overview" style="margin-bottom: 0; font-size: 1.03125rem; color: var(--color-navy); font-weight: 500;">
          ${escapeHtml(data.overview)}
        </p>

        <div class="case-grid">
          <div class="case-block">
            <div class="case-block-title">${escapeHtml(t.projects.modal.businessContext)}</div>
            <p>${escapeHtml(data.businessContext)}</p>
          </div>

          <div class="case-block">
            <div class="case-block-title">${escapeHtml(t.projects.modal.problem)}</div>
            <p>${escapeHtml(data.problem)}</p>
          </div>

          <div class="case-block case-block--full">
            <div class="case-block-title">${escapeHtml(t.projects.modal.role)}</div>
            <ul class="case-list">
              ${data.role.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>

          <div class="case-block">
            <div class="case-block-title">${escapeHtml(t.projects.modal.approach)}</div>
            <p>${escapeHtml(data.approach)}</p>
          </div>

          <div class="case-block">
            <div class="case-block-title">${escapeHtml(t.projects.modal.implementation)}</div>
            <p>${escapeHtml(data.implementation)}</p>
          </div>

          <div class="case-block case-block--full case-block--highlight">
            <div class="case-block-title">${escapeHtml(t.projects.modal.impact)}</div>
            <ul class="case-list">
              ${data.impact.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>

        ${renderWorkflowDiagram(data.workflow, t.projects.modal.workflow)}
      `;
    }
  }

  function openProjectModal(projectId, triggerElement) {
    const backdrop = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!backdrop) return;

    state.activeProjectId = projectId;
    state.lastFocusedElement = triggerElement || document.activeElement;

    renderProjectModalContent(projectId);

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeProjectModal() {
    const backdrop = document.getElementById('project-modal');
    if (!backdrop || !backdrop.classList.contains('is-open')) return;

    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    state.activeProjectId = null;

    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
    state.lastFocusedElement = null;
  }

  function initProjectModal() {
    const backdrop = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!backdrop) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', closeProjectModal);
    }

    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeProjectModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && backdrop.classList.contains('is-open')) {
        closeProjectModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Language Switching (Preserves Scroll & Open Project Modal)
     -------------------------------------------------------------------------- */
  function setLanguage(nextLang) {
    if (!SUPPORTED_LANGS.includes(nextLang)) return;

    const currentScrollY = window.scrollY;
    const mainEl = document.getElementById('main-content');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const applyUpdate = () => {
      state.lang = nextLang;
      saveLanguage(nextLang);

      const t = window.TRANSLATIONS[state.lang];
      applyStaticTranslations(t);
      renderExpertise(t);
      renderExperience(t);
      renderProjects(t);
      renderProcess(t);
      renderStack(t);

      if (state.activeProjectId) {
        renderProjectModalContent(state.activeProjectId);
      }

      window.scrollTo({ top: currentScrollY, behavior: 'instant' });
      if (mainEl) {
        mainEl.classList.remove('is-switching');
      }
    };

    if (mainEl && !prefersReducedMotion) {
      mainEl.classList.add('is-switching');
      window.setTimeout(applyUpdate, 110);
    } else {
      applyUpdate();
    }
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetLang = btn.getAttribute('data-lang');
        if (targetLang && targetLang !== state.lang) {
          setLanguage(targetLang);
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Sticky Header, Active Section Tracking & Mobile Menu
     -------------------------------------------------------------------------- */
  function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  function initActiveNavTracking() {
    const navLinks = document.querySelectorAll('.nav-link[data-nav-section]');
    const sections = Array.from(navLinks)
      .map((link) => document.getElementById(link.getAttribute('data-nav-section')))
      .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-nav-section') === id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-menu');
    if (!toggle || !drawer) return;

    const setMenuOpen = (open) => {
      const t = window.TRANSLATIONS[state.lang];
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? t.nav.closeMenu : t.nav.openMenu);
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('menu-open', open);
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && drawer.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Subtle Section Reveal
     -------------------------------------------------------------------------- */
  function initSectionReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    state.lang = getSavedLanguage();
    const t = window.TRANSLATIONS[state.lang];

    applyStaticTranslations(t);
    renderExpertise(t);
    renderExperience(t);
    renderProjects(t);
    renderProcess(t);
    renderStack(t);

    initLanguageSwitcher();
    initHeaderScroll();
    initActiveNavTracking();
    initMobileMenu();
    initProjectModal();
    initSectionReveal();
  });
})();
