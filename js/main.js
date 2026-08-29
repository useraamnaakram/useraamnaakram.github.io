/**
 * Portfolio Main Application Logic
 * Integrates dynamic data rendering, theme toggle, project filter,
 * modal dialogs, form validation, and scroll animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check if PORTFOLIO_DATA is available
  if (typeof PORTFOLIO_DATA === 'undefined') {
    console.error('PORTFOLIO_DATA object is missing! Make sure js/data.js is loaded.');
    return;
  }

  // Initialize Portfolio Modules
  initThemeToggle();
  renderHeroSection();
  renderStatsSection();
  renderAboutSection();
  renderSkillsSection();
  renderProjectsSection();
  renderExperienceSection();
  renderServicesSection();
  renderTestimonialsSection();
  renderContactSection();

  initNavigation();
  initFormValidation();
  initScrollEffects();
});

/* --------------------------------------------------------------------------
   1. Dark / Light Theme Switcher
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeBtn = document.getElementById('themeToggleBtn');
  if (!themeBtn) return;

  // Saved theme or default to dark
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio_theme', newTheme);
    updateThemeIcon(newTheme);
  });
}

function updateThemeIcon(theme) {
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.innerHTML = theme === 'light' ? '🌙' : '☀️';
    themeBtn.setAttribute('title', theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode');
  }
}

/* --------------------------------------------------------------------------
   2. Hero Section & Animated Typing Title
   -------------------------------------------------------------------------- */
function renderHeroSection() {
  const { profile } = PORTFOLIO_DATA;
  if (!profile) return;

  // Elements
  const statusEl = document.getElementById('heroStatus');
  const nameEl = document.getElementById('heroName');
  const bioEl = document.getElementById('heroBio');
  const avatarEl = document.getElementById('heroAvatarImg');
  const resumeBtn = document.getElementById('heroResumeBtn');

  if (statusEl) statusEl.innerHTML = `<span class="status-dot"></span> ${profile.status}`;
  if (nameEl) nameEl.textContent = profile.name;
  if (bioEl) bioEl.textContent = profile.bio;
  if (avatarEl && profile.avatarUrl) avatarEl.src = profile.avatarUrl;
  if (resumeBtn && profile.resumeUrl) resumeBtn.href = profile.resumeUrl;

  // Typing Effect for Role Titles
  initTypingEffect(profile.roleTitles || []);
}

function initTypingEffect(titles) {
  const typingEl = document.getElementById('heroTypingText');
  if (!typingEl || titles.length === 0) return;

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      typingEl.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentTitle.length) {
      typeSpeed = 2000; // Pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typeSpeed = 400;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

/* --------------------------------------------------------------------------
   3. Key Stats Counter
   -------------------------------------------------------------------------- */
function renderStatsSection() {
  const statsContainer = document.getElementById('statsContainer');
  if (!statsContainer || !PORTFOLIO_DATA.stats) return;

  statsContainer.innerHTML = PORTFOLIO_DATA.stats.map(stat => `
    <div class="stat-card">
      <div class="stat-number">${stat.value}</div>
      <div class="stat-label">${stat.label}</div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   4. About Section & Tabs
   -------------------------------------------------------------------------- */
function renderAboutSection() {
  const { story, education, certifications } = PORTFOLIO_DATA.about || {};

  const storyTab = document.getElementById('storyTab');
  const eduTab = document.getElementById('eduTab');
  const certTab = document.getElementById('certTab');

  if (storyTab && story) {
    storyTab.innerHTML = `<p class="story-text">${story}</p>`;
  }

  if (eduTab && education) {
    eduTab.innerHTML = `
      <div class="timeline-list">
        ${education.map(item => `
          <div class="timeline-item">
            <h4 class="timeline-title">${item.degree}</h4>
            <div class="timeline-meta">${item.school} | ${item.year}</div>
            <p>${item.details}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (certTab && certifications) {
    certTab.innerHTML = `
      <div class="cert-grid">
        ${certifications.map(cert => `
          <div class="cert-card">
            <div class="cert-icon">🏆</div>
            <div>
              <h4 style="font-size:0.95rem;">${cert.name}</h4>
              <span style="font-size:0.8rem; color:var(--text-muted);">${cert.year}</span>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // About Tab Click Handlers
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetEl = document.getElementById(targetId);
      if (targetEl) targetEl.classList.add('active');
    });
  });
}

/* --------------------------------------------------------------------------
   5. Skills Section
   -------------------------------------------------------------------------- */
function renderSkillsSection() {
  const skillsContainer = document.getElementById('skillsContainer');
  if (!skillsContainer || !PORTFOLIO_DATA.skills) return;

  skillsContainer.innerHTML = PORTFOLIO_DATA.skills.map(cat => `
    <div class="skill-category-card">
      <h3 class="category-title">${cat.category}</h3>
      <div class="skills-list">
        ${cat.items.map(skill => `
          <div class="skill-item">
            <div class="skill-header">
              <span>${skill.icon} ${skill.name}</span>
              <span>${skill.level}%</span>
            </div>
            <div class="skill-bar-bg">
              <div class="skill-bar-fill" data-level="${skill.level}"></div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Animate progress bars when scrolled into view
  initSkillsAnimation();
}

function initSkillsAnimation() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const level = entry.target.getAttribute('data-level');
        entry.target.style.width = `${level}%`;
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  bars.forEach(bar => observer.observe(bar));
}

/* --------------------------------------------------------------------------
   6. Projects Section & Filtering & Detail Modal
   -------------------------------------------------------------------------- */
function renderProjectsSection() {
  const projectsGrid = document.getElementById('projectsGrid');
  const filterBar = document.getElementById('projectFilterBar');
  if (!projectsGrid || !PORTFOLIO_DATA.projects) return;

  // Collect Category Tags
  const categories = ['All', ...new Set(PORTFOLIO_DATA.projects.map(p => p.category))];

  // Render Filter Buttons
  if (filterBar) {
    filterBar.innerHTML = categories.map((cat, idx) => `
      <button class="filter-btn ${idx === 0 ? 'active' : ''}" data-filter="${cat}">${cat}</button>
    `).join('');
  }

  // Render Project Cards
  displayProjects(PORTFOLIO_DATA.projects);

  // Filter Button Click Listener
  if (filterBar) {
    filterBar.addEventListener('click', (e) => {
      if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        const filter = e.target.getAttribute('data-filter');
        const filteredProjects = filter === 'All' 
          ? PORTFOLIO_DATA.projects 
          : PORTFOLIO_DATA.projects.filter(p => p.category === filter);

        displayProjects(filteredProjects);
      }
    });
  }
}

function displayProjects(projects) {
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) return;

  projectsGrid.innerHTML = projects.map(proj => `
    <div class="project-card" data-id="${proj.id}">
      <div class="project-image-box">
        <img src="${proj.image}" alt="${proj.title}" loading="lazy">
        <span class="project-badge">${proj.category}</span>
      </div>
      <div class="project-content">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.shortDesc}</p>
        <div class="project-tags">
          ${proj.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}
        </div>
        <div class="project-actions">
          <button class="btn-link view-modal-btn" data-id="${proj.id}">View Details &rarr;</button>
          <a href="${proj.demoUrl}" target="_blank" rel="noopener" class="btn-link">Live Demo ↗</a>
        </div>
      </div>
    </div>
  `).join('');

  // Attach Modal Click Event to View Details Buttons
  document.querySelectorAll('.view-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const projId = btn.getAttribute('data-id');
      openProjectModal(projId);
    });
  });
}

function openProjectModal(projectId) {
  const project = PORTFOLIO_DATA.projects.find(p => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById('projectModalOverlay');
  const modalContainer = document.getElementById('projectModalContainer');

  if (modalOverlay && modalContainer) {
    modalContainer.innerHTML = `
      <button class="modal-close-btn" id="modalCloseBtn">&times;</button>
      <img src="${project.image}" alt="${project.title}" class="modal-image">
      <span class="project-badge" style="position:static; display:inline-block; margin-bottom:0.8rem;">${project.category}</span>
      <h2 style="font-size:1.8rem; margin-bottom:0.8rem;">${project.title}</h2>
      <p style="color:var(--text-secondary); margin-bottom:1.5rem; line-height:1.7;">${project.fullDesc}</p>
      
      <div class="modal-highlights">
        <h4>Key Features & Highlights:</h4>
        <div class="highlight-list">
          ${(project.highlights || []).map(h => `<div class="highlight-item">${h}</div>`).join('')}
        </div>
      </div>

      <div style="display:flex; gap:1rem; flex-wrap:wrap; margin-top:2rem; padding-top:1rem; border-top:1px solid var(--border-color);">
        <a href="${project.demoUrl}" target="_blank" rel="noopener" class="btn-primary">View Live Demo ↗</a>
        <a href="${project.githubUrl}" target="_blank" rel="noopener" class="btn-outline">Source Code 🐙</a>
      </div>
    `;

    modalOverlay.classList.add('active');

    // Close Modal Events
    document.getElementById('modalCloseBtn')?.addEventListener('click', closeProjectModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeProjectModal();
    });
  }
}

function closeProjectModal() {
  const modalOverlay = document.getElementById('projectModalOverlay');
  if (modalOverlay) modalOverlay.classList.remove('active');
}

// ESC Key closes modal
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProjectModal();
});

/* --------------------------------------------------------------------------
   7. Experience Timeline
   -------------------------------------------------------------------------- */
function renderExperienceSection() {
  const timelineContainer = document.getElementById('timelineContainer');
  if (!timelineContainer || !PORTFOLIO_DATA.timeline) return;

  timelineContainer.innerHTML = PORTFOLIO_DATA.timeline.map(item => `
    <div class="exp-card">
      <div class="exp-node"></div>
      <div class="exp-content">
        <h3 class="exp-role">${item.title}</h3>
        <div class="exp-company">${item.company} &bull; ${item.location}</div>
        <span class="exp-period">${item.period}</span>
        <p style="font-size:0.95rem; color:var(--text-secondary);">${item.description}</p>
      </div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   8. Services Section
   -------------------------------------------------------------------------- */
function renderServicesSection() {
  const servicesGrid = document.getElementById('servicesGrid');
  if (!servicesGrid || !PORTFOLIO_DATA.services) return;

  servicesGrid.innerHTML = PORTFOLIO_DATA.services.map(serv => `
    <div class="service-card">
      <div class="service-icon">${serv.icon}</div>
      <h3 class="service-title">${serv.title}</h3>
      <p class="service-desc">${serv.description}</p>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   9. Testimonials Section
   -------------------------------------------------------------------------- */
function renderTestimonialsSection() {
  const testimonialsGrid = document.getElementById('testimonialsGrid');
  if (!testimonialsGrid || !PORTFOLIO_DATA.testimonials) return;

  testimonialsGrid.innerHTML = PORTFOLIO_DATA.testimonials.map(item => `
    <div class="testimonial-card">
      <div class="quote-icon">“</div>
      <p class="testimonial-text">${item.quote}</p>
      <div class="author-box">
        <div class="author-avatar">${item.avatar}</div>
        <div>
          <div class="author-name">${item.name}</div>
          <div class="author-title">${item.title}</div>
        </div>
      </div>
    </div>
  `).join('');
}

/* --------------------------------------------------------------------------
   10. Contact Info & Socials
   -------------------------------------------------------------------------- */
function renderContactSection() {
  const { contact } = PORTFOLIO_DATA;
  if (!contact) return;

  const emailVal = document.getElementById('contactEmailVal');
  const phoneVal = document.getElementById('contactPhoneVal');
  const addressVal = document.getElementById('contactAddressVal');
  const socialsContainer = document.getElementById('socialsContainer');

  if (emailVal) emailVal.textContent = contact.email;
  if (phoneVal) phoneVal.textContent = contact.phone;
  if (addressVal) addressVal.textContent = contact.address;

  if (socialsContainer && contact.socials) {
    socialsContainer.innerHTML = contact.socials.map(soc => `
      <a href="${soc.url}" target="_blank" rel="noopener" class="social-btn" title="${soc.name}">
        ${getSocialIconSymbol(soc.icon)}
      </a>
    `).join('');
  }
}

function getSocialIconSymbol(iconName) {
  const map = {
    github: '🐙',
    linkedin: '💼',
    twitter: '🐦',
    dribbble: '🎨',
    codepen: '💻'
  };
  return map[iconName.toLowerCase()] || '🔗';
}

/* --------------------------------------------------------------------------
   11. Navigation & Mobile Drawer Menu
   -------------------------------------------------------------------------- */
function initNavigation() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when link clicked
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
  }
}

/* --------------------------------------------------------------------------
   12. Form Validation & Toast Message
   -------------------------------------------------------------------------- */
function initFormValidation() {
  const contactForm = document.getElementById('contactForm');
  const toastMsg = document.getElementById('toastMsg');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill out all required fields.', false);
      return;
    }

    if (!validateEmail(email)) {
      showToast('Please enter a valid email address.', false);
      return;
    }

    // Success State
    showToast('Thank you! Your message has been sent successfully.', true);
    contactForm.reset();
  });
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showToast(message, isSuccess) {
  const toastMsg = document.getElementById('toastMsg');
  if (!toastMsg) return;

  toastMsg.textContent = message;
  toastMsg.className = `toast-msg ${isSuccess ? 'success' : 'error'}`;
  toastMsg.style.display = 'block';

  setTimeout(() => {
    toastMsg.style.display = 'none';
  }, 5000);
}

/* --------------------------------------------------------------------------
   13. Scroll Effects: Active Navbar Link & Back to Top Button
   -------------------------------------------------------------------------- */
function initScrollEffects() {
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header Blur Effect
    if (header) {
      if (scrollY > 50) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }

    // Back To Top Visibility
    if (backToTop) {
      if (scrollY > 400) backToTop.classList.add('visible');
      else backToTop.classList.remove('visible');
    }

    // Active Section Link Highlight
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
