// ==========================================================================
// RUSHANG GANDHI - PORTFOLIO INTERACTIVITY SCRIPT
// High-performance vanilla JavaScript, Particle Network, Terminal, Modals
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initParticleCanvas();
  initTypewriter();
  initNavigation();
  renderSkills('all');
  renderArchitecture();
  renderProjects('all');
  renderExperience();
  renderCredentials();
  initTerminal();
  initModals();
  initContactForm();
  initClipboardActions();
  initBackToTop();
  initKeyboardShortcuts();
});

// ==========================================================================
// Theme Management (Dark / Light)
// ==========================================================================
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('rg_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('rg_theme', newTheme);
      updateThemeIcon(newTheme);
      showToast(`Switched to ${newTheme} theme`);
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  if (theme === 'light') {
    themeToggle.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>`;
    themeToggle.setAttribute('title', 'Switch to Dark Mode (Press M)');
  } else {
    themeToggle.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>`;
    themeToggle.setAttribute('title', 'Switch to Light Mode (Press M)');
  }
}

// ==========================================================================
// Interactive Canvas Particle Network
// ==========================================================================
function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 35 : 70;
  const maxDistance = 130;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 1.8 + 0.8;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      if (this.y > height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.65)';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const alpha = (1 - dist / maxDistance) * 0.25;
          ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

// ==========================================================================
// Dynamic Typewriter Effect in Hero
// ==========================================================================
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const roles = [
    'Software Engineer',
    'Full-Stack Developer',
    'Node.js & Next.js Specialist',
    'Backend Systems Architect',
    'AWS EC2 & DevOps Engineer',
    'AI-Augmented Developer'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typeSpeed = 90;
  const deleteSpeed = 45;
  const pauseEnd = 2000;
  const pauseStart = 400;

  function type() {
    const current = roles[roleIdx];

    if (!isDeleting) {
      target.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(type, pauseEnd);
        return;
      }
      setTimeout(type, typeSpeed);
    } else {
      target.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(type, pauseStart);
        return;
      }
      setTimeout(type, deleteSpeed);
    }
  }

  type();
}

// ==========================================================================
// Navigation & Active Section Tracking
// ==========================================================================
function initNavigation() {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Section Spy
    let currentSection = '';
    const scrollPos = window.scrollY + 200;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = sec.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Menu Toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
      });
    });
  }
}

// ==========================================================================
// Skills Arsenal Rendering & Filtering
// ==========================================================================
function renderSkills(category = 'all', searchQuery = '') {
  const container = document.getElementById('skills-container');
  if (!container) return;

  let allSkills = [];
  const s = portfolioData.skills;

  if (category === 'all') {
    allSkills = [
      ...s.backend.map(item => ({ ...item, cat: 'backend' })),
      ...s.frontend.map(item => ({ ...item, cat: 'frontend' })),
      ...s.database.map(item => ({ ...item, cat: 'database' })),
      ...s.authSecurity.map(item => ({ ...item, cat: 'authSecurity' })),
      ...s.cloudDevops.map(item => ({ ...item, cat: 'cloudDevops' })),
      ...s.toolsAi.map(item => ({ ...item, cat: 'toolsAi' }))
    ];
  } else if (s[category]) {
    allSkills = s[category].map(item => ({ ...item, cat: category }));
  }

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase();
    allSkills = allSkills.filter(sk =>
      sk.name.toLowerCase().includes(q) ||
      sk.desc.toLowerCase().includes(q) ||
      sk.level.toLowerCase().includes(q)
    );
  }

  if (allSkills.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
        <p>No skills match the query "${searchQuery}".</p>
      </div>`;
    return;
  }

  container.innerHTML = allSkills.map(skill => {
    const levelClass =
      skill.level === 'Expert' ? 'badge-expert' :
      skill.level === 'Advanced' ? 'badge-advanced' : 'badge-intermediate';

    return `
      <div class="skill-card" data-cat="${skill.cat}">
        <div>
          <div class="skill-card-top">
            <div class="skill-icon-wrap">
              ${getSkillIconSvg(skill.icon)}
            </div>
            <span class="skill-level-badge ${levelClass}">${skill.level}</span>
          </div>
          <h4 class="skill-name">${skill.name}</h4>
          <p class="skill-desc">${skill.desc}</p>
        </div>
      </div>
    `;
  }).join('');
}

// Skill Filter Tabs Handler
document.addEventListener('click', (e) => {
  if (e.target.matches('.skills-filter-bar .filter-btn')) {
    document.querySelectorAll('.skills-filter-bar .filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    const category = e.target.getAttribute('data-filter');
    renderSkills(category);
  }
});

// Helper for Vector SVG Icons
function getSkillIconSvg(iconName) {
  switch (iconName) {
    case 'node':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`;
    case 'express':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 8h10M7 12h7M7 16h4"/></svg>`;
    case 'nextjs':
    case 'react':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.5"/></svg>`;
    case 'mysql':
    case 'mssql':
    case 'mongodb':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`;
    case 'aws':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M8 19h8M12 15v6"/></svg>`;
    case 'jwt':
    case 'shield':
    case 'rbac':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>`;
    case 'whatsapp':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
    case 'pm2':
    case 'nginx':
    case 'linux':
    case 'iis':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`;
    case 'git':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>`;
    case 'ai':
    case 'cursor':
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>`;
    default:
      return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`;
  }
}

// ==========================================================================
// Architecture Blueprint Rendering
// ==========================================================================
function renderArchitecture() {
  const container = document.getElementById('architecture-flow-container');
  if (!container) return;

  const blueprint = portfolioData.architectureBlueprint;
  container.innerHTML = blueprint.map((item, index) => `
    <div class="arch-node ${index === 0 ? 'active' : ''}" data-index="${index}">
      <div class="arch-layer-num">${item.layer}</div>
      <h4 class="arch-tech-title">${item.tech}</h4>
      <p class="arch-desc">${item.desc}</p>
    </div>
  `).join('');

  container.querySelectorAll('.arch-node').forEach(node => {
    node.addEventListener('click', () => {
      container.querySelectorAll('.arch-node').forEach(n => n.classList.remove('active'));
      node.classList.add('active');
    });
  });
}

// ==========================================================================
// Featured Projects Rendering & Filtering
// ==========================================================================
function renderProjects(category = 'all') {
  const container = document.getElementById('projects-container');
  if (!container) return;

  let filtered = portfolioData.projects;
  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  container.innerHTML = filtered.map(p => `
    <div class="project-card" data-category="${p.category}">
      <div class="project-card-header">
        <div>
          <span class="project-company">${p.company} • ${p.period}</span>
          <h3 class="project-title">${p.title}</h3>
        </div>
        <span class="project-badge">${p.badge}</span>
      </div>
      <div class="project-card-body">
        <p class="project-summary">${p.summary}</p>
        
        <div class="project-stats-pill-group">
          ${Object.entries(p.stats).map(([k, v]) => `
            <span class="project-stat-pill"><strong>${k.toUpperCase()}:</strong> ${v}</span>
          `).join('')}
        </div>

        <div class="project-tech-tags">
          ${p.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
      <div class="project-card-footer">
        <button class="btn-details" onclick="openProjectModal('${p.id}')">
          View Architecture & Deep Dive 
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
    </div>
  `).join('');
}

// Project Filter Buttons Handler
document.addEventListener('click', (e) => {
  if (e.target.matches('.projects-filter-bar .filter-btn')) {
    document.querySelectorAll('.projects-filter-bar .filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    const category = e.target.getAttribute('data-filter');
    renderProjects(category);
  }
});

// Project Modal Handler
window.openProjectModal = function(projectId) {
  const project = portfolioData.projects.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('project-detail-modal');
  const content = document.getElementById('project-detail-content');

  content.innerHTML = `
    <div style="margin-bottom: 1.5rem;">
      <span class="project-badge" style="margin-bottom: 0.5rem; display: inline-block;">${project.badge}</span>
      <h2 style="font-size: 1.85rem; margin-bottom: 0.25rem;">${project.title}</h2>
      <p style="color: var(--accent-cyan); font-weight: 600;">${project.company} | ${project.period}</p>
    </div>

    <div style="margin-bottom: 1.75rem;">
      <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem; color: var(--text-primary);">System Overview</h4>
      <p style="color: var(--text-secondary); line-height: 1.6;">${project.overview}</p>
    </div>

    <div style="margin-bottom: 1.75rem;">
      <h4 style="font-size: 1.1rem; margin-bottom: 0.75rem; color: var(--text-primary);">Key Architectural Features & Engineering</h4>
      <ul style="list-style: none;">
        ${project.features.map(f => `
          <li style="position: relative; padding-left: 1.5rem; margin-bottom: 0.5rem; color: var(--text-secondary); line-height: 1.5;">
            <span style="position: absolute; left: 0; color: var(--accent-cyan); font-weight: bold;">✔</span>
            ${f}
          </li>
        `).join('')}
      </ul>
    </div>

    <div style="background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.75rem;">
      <h4 style="font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--accent-cyan); margin-bottom: 0.5rem;">
        Architecture & Data Flow
      </h4>
      <p style="font-size: 0.9rem; color: var(--text-secondary); line-height: 1.5;">${project.architecture}</p>
    </div>

    <div>
      <h4 style="font-size: 1.1rem; margin-bottom: 0.75rem; color: var(--text-primary);">Technologies Deployed</h4>
      <div class="project-tech-tags">
        ${project.techStack.map(t => `<span class="tech-tag" style="font-size: 0.85rem; padding: 4px 10px;">${t}</span>`).join('')}
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// ==========================================================================
// Work Experience Timeline Rendering
// ==========================================================================
function renderExperience() {
  const container = document.getElementById('experience-timeline-container');
  if (!container) return;

  const experiences = portfolioData.experience;
  container.innerHTML = experiences.map(exp => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="timeline-header">
          <div>
            <h3 class="timeline-role">${exp.role}</h3>
            <div class="timeline-company">${exp.company} • ${exp.location}</div>
          </div>
          <span class="timeline-badge">${exp.period}</span>
        </div>
        
        <p class="timeline-summary">${exp.summary}</p>

        <ul class="timeline-list">
          ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>

        <div class="timeline-projects-tag">
          <span class="timeline-projects-label">Key Systems:</span>
          ${exp.projects.map(p => `<span class="timeline-proj-pill">${p}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// ==========================================================================
// Credentials & Education Rendering
// ==========================================================================
function renderCredentials() {
  const certContainer = document.getElementById('certifications-container');
  const eduContainer = document.getElementById('education-container');

  if (certContainer) {
    certContainer.innerHTML = portfolioData.certifications.map((c, idx) => {
      const hasAction = Boolean(c.fileUrl || c.verifyUrl);
      const interactiveAttrs = hasAction
        ? `role="button" tabindex="0" onclick="openCertificateModal(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openCertificateModal(${idx});}"`
        : '';

      return `
        <div class="credential-card ${hasAction ? 'credential-card--interactive' : ''}" ${interactiveAttrs}>
          <div class="credential-head">
            <h4 class="credential-title">${c.name}</h4>
            <span class="credential-date">${c.date}</span>
          </div>
          <div class="credential-org">${c.issuer}</div>
          <p class="credential-desc">${c.description}</p>
          ${hasAction ? `
            <div class="credential-footer">
              <span class="credential-id">${c.credentialId ? `ID: ${c.credentialId}` : 'Verified Credential'}</span>
              <span class="credential-action">View Certificate &rarr;</span>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  if (eduContainer) {
    const edu = portfolioData.education;
    eduContainer.innerHTML = `
      <div class="credential-card">
        <div class="credential-head">
          <h4 class="credential-title">${edu.degree}</h4>
          <span class="credential-date">${edu.duration}</span>
        </div>
        <div class="credential-org">${edu.institution} • ${edu.location}</div>
        <ul style="list-style: none; margin-top: 0.75rem;">
          ${edu.highlights.map(h => `
            <li style="position: relative; padding-left: 1.25rem; font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.5rem; line-height: 1.5;">
              <span style="position: absolute; left: 0; color: var(--accent-cyan);">▹</span>
              ${h}
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }
}

// ==========================================================================
// Developer Terminal Emulator
// ==========================================================================
function initTerminal() {
  const terminalModal = document.getElementById('terminal-modal');
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');
  const triggerBtns = document.querySelectorAll('.trigger-terminal');

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      openTerminal();
    });
  });

  if (!terminalInput) return;

  const commandHistory = [];
  let historyIdx = -1;

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const command = terminalInput.value.trim();
      if (command) {
        commandHistory.push(command);
        historyIdx = commandHistory.length;
        processTerminalCommand(command);
      }
      terminalInput.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        terminalInput.value = commandHistory[historyIdx];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx < commandHistory.length - 1) {
        historyIdx++;
        terminalInput.value = commandHistory[historyIdx];
      } else {
        historyIdx = commandHistory.length;
        terminalInput.value = '';
      }
    }
  });

  function processTerminalCommand(cmd) {
    const lower = cmd.toLowerCase().trim();
    appendTerminalLine(`rushang@dev-box:~$ ${cmd}`, 'cmd');

    switch (lower) {
      case 'help':
        appendTerminalLine('Available Commands:', 'accent');
        appendTerminalLine('  skills         - List key technologies and proficiency');
        appendTerminalLine('  projects       - Overview of flagship production projects');
        appendTerminalLine('  experience     - Display career history & milestones');
        appendTerminalLine('  architecture   - Display system architecture blueprint');
        appendTerminalLine('  contact        - Direct contact channels & social links');
        appendTerminalLine('  whoami         - Rushang Gandhi bio & engineer profile');
        appendTerminalLine('  cat resume     - View complete resume data');
        appendTerminalLine('  theme          - Toggle between dark & light themes');
        appendTerminalLine('  sudo hire      - Unlock engineer hiring sequence 🚀');
        appendTerminalLine('  clear          - Clear terminal output');
        break;

      case 'whoami':
        appendTerminalLine(`Name: ${portfolioData.personal.name}`);
        appendTerminalLine(`Title: ${portfolioData.personal.title}`);
        appendTerminalLine(`Location: ${portfolioData.personal.location}`);
        appendTerminalLine(`Status: ${portfolioData.personal.status}`);
        appendTerminalLine(`Bio: ${portfolioData.personal.bio}`);
        break;

      case 'skills':
        appendTerminalLine('=== TECHNICAL ARSENAL ===', 'accent');
        appendTerminalLine('Backend:      Node.js, Express.js, .NET Core, REST APIs, Baileys WhatsApp API');
        appendTerminalLine('Frontend:     Next.js, React.js, Angular, JavaScript (ES6+), TypeScript, HTML/CSS');
        appendTerminalLine('Databases:    MySQL, MS SQL Server, MongoDB');
        appendTerminalLine('Cloud/DevOps: AWS EC2, Nginx, PM2, IIS, Linux (Ubuntu)');
        appendTerminalLine('Security:     JWT Authentication, Role-Based Access Control (RBAC)');
        appendTerminalLine('AI & Tools:   ChatGPT, Cursor AI, Antigravity, Git/GitHub, Postman');
        break;

      case 'projects':
        appendTerminalLine('=== FLAGSHIP PROJECTS ===', 'accent');
        portfolioData.projects.forEach((p, idx) => {
          appendTerminalLine(`${idx + 1}. ${p.title} (${p.company})`, 'info');
          appendTerminalLine(`   Stack: ${p.techStack.join(', ')}`);
        });
        break;

      case 'experience':
        appendTerminalLine('=== CAREER TIMELINE ===', 'accent');
        portfolioData.experience.forEach(exp => {
          appendTerminalLine(`• ${exp.role} @ ${exp.company} (${exp.period})`, 'info');
          appendTerminalLine(`  ${exp.summary}`);
        });
        break;

      case 'architecture':
        appendTerminalLine('=== SYSTEM ARCHITECTURE BLUEPRINT ===', 'accent');
        portfolioData.architectureBlueprint.forEach(b => {
          appendTerminalLine(`[${b.layer}] -> ${b.tech}`);
        });
        break;

      case 'contact':
        appendTerminalLine('=== DIRECT CONTACT CHANNELS ===', 'accent');
        appendTerminalLine(`Email:    ${portfolioData.personal.email}`);
        appendTerminalLine(`Phone:    ${portfolioData.personal.phone}`);
        appendTerminalLine(`LinkedIn: ${portfolioData.personal.linkedin}`);
        appendTerminalLine(`GitHub:   ${portfolioData.personal.github}`);
        appendTerminalLine(`WhatsApp: ${portfolioData.personal.whatsapp}`);
        break;

      case 'cat resume':
      case 'resume':
        appendTerminalLine('Opening Resume Viewer...', 'success');
        openResumeModal();
        break;

      case 'theme':
        const cur = document.documentElement.getAttribute('data-theme') || 'dark';
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('rg_theme', next);
        updateThemeIcon(next);
        appendTerminalLine(`Switched theme to: ${next}`, 'success');
        break;

      case 'sudo hire':
      case 'sudo hire rushang':
      case 'hire':
        appendTerminalLine('✨ [ACCESS GRANTED]: Initiating high-velocity engineering sequence...', 'success');
        appendTerminalLine('🚀 Rushang Gandhi is ready to engineer resilient backends, APIs & web apps for your team!');
        appendTerminalLine('🎉 Please reach out at rushangdgandhi@gmail.com or +91 9510818340.');
        triggerConfetti();
        showToast('🎉 Let\'s build something extraordinary together!');
        break;

      case 'clear':
        terminalOutput.innerHTML = '';
        return;

      default:
        appendTerminalLine(`zsh: command not found: ${cmd}. Type 'help' for available commands.`, 'warning');
        break;
    }

    const screen = document.getElementById('terminal-screen');
    if (screen) {
      screen.scrollTop = screen.scrollHeight;
    }
  }

  function appendTerminalLine(text, type = '') {
    const div = document.createElement('div');
    div.className = `terminal-line ${type}`;
    div.textContent = text;
    terminalOutput.appendChild(div);
  }
}

function openTerminal() {
  const terminalModal = document.getElementById('terminal-modal');
  if (terminalModal) {
    terminalModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const input = document.getElementById('terminal-input');
      if (input) input.focus();
    }, 100);
  }
}

// ==========================================================================
// Modals System (General, Project, Resume)
// ==========================================================================
function initModals() {
  const closeBtns = document.querySelectorAll('.modal-close');
  const overlays = document.querySelectorAll('.modal-overlay');

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      overlays.forEach(o => o.classList.remove('active'));
      document.body.style.overflow = '';
    });
  });

  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // Resume Triggers
  document.querySelectorAll('.trigger-resume').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openResumeModal();
    });
  });
}

function openResumeModal() {
  const modal = document.getElementById('resume-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

window.openCertificateModal = function(certIndex) {
  const cert = portfolioData.certifications[certIndex];
  if (!cert || (!cert.fileUrl && !cert.verifyUrl)) return;

  const modal = document.getElementById('certificate-modal');
  const content = document.getElementById('certificate-modal-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="certificate-meta">
      <div>
        <h2 style="font-size: 1.5rem; margin-bottom: 0.25rem;">${cert.name}</h2>
        <p style="color: var(--accent-cyan); font-weight: 600; font-size: 0.95rem;">
          ${cert.issuer} &bull; ${cert.date}${cert.credentialId ? ` &bull; ID: ${cert.credentialId}` : ''}
        </p>
      </div>
      <div class="certificate-actions">
        ${cert.fileUrl ? `
          <a href="${cert.fileUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            Open PDF &nearr;
          </a>
        ` : ''}
        ${cert.verifyUrl ? `
          <a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            Verify Online &nearr;
          </a>
        ` : ''}
      </div>
    </div>
    ${cert.fileUrl ? `
      <div class="certificate-preview-wrap">
        <iframe src="${cert.fileUrl}#view=FitH" title="${cert.name}" class="certificate-preview-frame"></iframe>
      </div>
    ` : ''}
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// ==========================================================================
// Contact Form & Mailto Generator
// ==========================================================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.');
      return;
    }

    const fullSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject} - from ${name}`);
    const fullBody = encodeURIComponent(
      `Hi Rushang,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
    );

    const mailtoUrl = `mailto:rushangdgandhi@gmail.com?subject=${fullSubject}&body=${fullBody}`;
    window.location.href = mailtoUrl;

    showToast('🚀 Opening your email client to send message...');
    form.reset();
  });
}

// ==========================================================================
// Clipboard Copy Actions & Toast Feedback
// ==========================================================================
function initClipboardActions() {
  document.querySelectorAll('.copy-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`Copied to clipboard: ${textToCopy}`);
      }).catch(() => {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`Copied to clipboard: ${textToCopy}`);
      });
    });
  });
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'all 0.3s ease';
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3500);
}

// ==========================================================================
// Back to Top Button
// ==========================================================================
function initBackToTop() {
  const backBtn = document.getElementById('back-to-top');
  if (!backBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backBtn.classList.add('visible');
    } else {
      backBtn.classList.remove('visible');
    }
  });

  backBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================================================
// Keyboard Shortcuts
// ==========================================================================
function initKeyboardShortcuts() {
  window.addEventListener('keydown', (e) => {
    // Esc to close all modals
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach(o => o.classList.remove('active'));
      document.body.style.overflow = '';
    }

    // Ctrl/Cmd + K or 'T' when not inside input -> open terminal
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openTerminal();
    } else if (e.key.toLowerCase() === 't' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      openTerminal();
    } else if (e.key.toLowerCase() === 'm' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      // Toggle theme with M
      e.preventDefault();
      const themeToggle = document.getElementById('theme-toggle');
      if (themeToggle) themeToggle.click();
    }
  });
}

// ==========================================================================
// Lightweight Confetti Trigger (Pure Canvas / DOM for easter egg)
// ==========================================================================
function triggerConfetti() {
  const count = 50;
  const colors = ['#06b6d4', '#6366f1', '#10b981', '#f59e0b', '#ec4899'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.style.position = 'fixed';
    el.style.zIndex = '9999';
    el.style.width = `${Math.random() * 8 + 6}px`;
    el.style.height = `${Math.random() * 12 + 8}px`;
    el.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.top = '-20px';
    el.style.borderRadius = '2px';
    el.style.pointerEvents = 'none';
    el.style.transform = `rotate(${Math.random() * 360}deg)`;
    el.style.transition = `transform ${Math.random() * 2 + 1.5}s ease-out, top ${Math.random() * 2 + 1.5}s ease-in, opacity 2.5s ease`;

    document.body.appendChild(el);

    setTimeout(() => {
      el.style.top = `${window.innerHeight + 20}px`;
      el.style.transform = `rotate(${Math.random() * 720}deg) translateX(${Math.random() * 100 - 50}px)`;
      el.style.opacity = '0';
    }, 20);

    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2500);
  }
}
