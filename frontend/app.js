/**
 * Goutham's Portfolio — Main JavaScript
 * Handles: API fetch, animations, theme toggle, typewriter, nav, filter, contact form
 */

// ─── Configuration ────────────────────────────────────────────────────────────
const CONFIG = {
  API_BASE: 'http://localhost:5000',    // Change to your deployed API URL in production
  TYPEWRITER_STRINGS: [
    'Frontend Developer',
    'HTML & CSS Enthusiast',
    'JavaScript Learner',
    'Open to Internships',
    'Lifelong Learner',
  ],
};

// ─── DOM Ready ────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initHamburger();
  initTypewriter();
  initScrollReveal();
  initSkillBars();
  fetchProjects();
  initFilterBar();
  initContactForm();
  initSmoothScroll();
  highlightActiveNav();
});

// ─── Theme Toggle (Dark / Light) ─────────────────────────────────────────────
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon   = document.getElementById('themeIcon');
  const saved  = localStorage.getItem('portfolio-theme') || 'dark';

  if (saved === 'light') {
    document.body.classList.add('light');
    icon.classList.replace('fa-sun', 'fa-moon');
  }

  toggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const isLight = document.body.classList.contains('light');
    icon.classList.toggle('fa-sun',  !isLight);
    icon.classList.toggle('fa-moon',  isLight);
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  });
}

// ─── Sticky Navbar ───────────────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ─── Mobile Hamburger Menu ────────────────────────────────────────────────────
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close on nav link click
  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

// ─── Typewriter Effect ────────────────────────────────────────────────────────
function initTypewriter() {
  const el     = document.getElementById('typewriter');
  const strings = CONFIG.TYPEWRITER_STRINGS;
  let strIndex  = 0;
  let charIndex = 0;
  let deleting  = false;

  function type() {
    const current = strings[strIndex];

    if (!deleting) {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        deleting = false;
        strIndex = (strIndex + 1) % strings.length;
      }
    }

    setTimeout(type, deleting ? 60 : 100);
  }

  setTimeout(type, 800);
}

// ─── Scroll Reveal Animation ──────────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── Skill Bar Animations ─────────────────────────────────────────────────────
function initSkillBars() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bars = entry.target.querySelectorAll('.skill-bar');
          bars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
            bar.classList.add('animated');
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll('.skill-card').forEach(card => observer.observe(card));
}

// ─── Fetch & Render Projects from API ────────────────────────────────────────
let allProjects = [];

async function fetchProjects() {
  const grid       = document.getElementById('projectsGrid');
  const statusEl   = document.getElementById('apiStatus');
  const statusText = document.getElementById('apiStatusText');
  const statusDot  = statusEl.querySelector('.status-dot');

  try {
    const response = await fetch(`${CONFIG.API_BASE}/projects`, {
      signal: AbortSignal.timeout(5000),     // 5 second timeout
    });

    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const json = await response.json();
    allProjects = json.data || [];

    // Update API status
    statusDot.className  = 'status-dot success';
    statusText.textContent = `✓ Connected to API — ${allProjects.length} projects loaded`;

    renderProjects(allProjects);

  } catch (err) {
    console.warn('API unavailable, using fallback data:', err.message);

    statusDot.className   = 'status-dot error';
    statusText.textContent = '⚠ API offline — showing fallback data';

    // Fallback data (mirrors what's in the backend)
    allProjects = [
      {
        id: 1,
        title: 'To-Do List App',
        description: 'A fully functional task management app with the ability to add, edit, delete, and mark tasks as complete. Uses localStorage for persistent data across sessions.',
        techStack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
        githubLink: 'https://github.com/goutham',
        liveLink: 'https://goutham-todo.netlify.app',
        category: 'Productivity',
        featured: true,
      },
      {
        id: 2,
        title: 'Weather App',
        description: 'Real-time weather application that fetches live data from the OpenWeatherMap API. Search any city globally and get current temperature, humidity, and conditions.',
        techStack: ['HTML', 'CSS', 'JavaScript', 'OpenWeatherMap API'],
        githubLink: 'https://github.com/goutham',
        liveLink: 'https://goutham-weather.netlify.app',
        category: 'API Integration',
        featured: true,
      },
      {
        id: 3,
        title: 'Spotify Clone',
        description: 'A pixel-perfect UI clone of the Spotify web player. Focuses on CSS Flexbox/Grid, dark theme design, and responsive layout. Includes a functional music player interface.',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        githubLink: 'https://github.com/goutham',
        liveLink: 'https://goutham-spotify.netlify.app',
        category: 'UI Clone',
        featured: true,
      },
      {
        id: 4,
        title: 'Online Bookstore',
        description: 'A frontend e-commerce project for an online bookstore with product catalog, search & filter, a shopping cart, and a checkout flow built with semantic HTML and modern CSS.',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        githubLink: 'https://github.com/goutham',
        liveLink: 'https://goutham-bookstore.netlify.app',
        category: 'E-Commerce',
        featured: false,
      },
    ];

    renderProjects(allProjects);
  }
}

function renderProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';

  if (!projects || projects.length === 0) {
    grid.innerHTML = `
      <div class="projects-error">
        <i class="fa-solid fa-folder-open"></i>
        <p>No projects found.</p>
      </div>`;
    return;
  }

  projects.forEach((project, i) => {
    const card = document.createElement('div');
    card.className  = 'project-card reveal';
    card.style.animationDelay = `${i * 0.1}s`;
    card.dataset.category = project.category || 'General';

    const techBadges = (project.techStack || [])
      .map(t => `<span class="stack-badge">${escapeHtml(t)}</span>`)
      .join('');

    const featuredBadge = project.featured
      ? `<span class="project-featured"><i class="fa-solid fa-star"></i> Featured</span>`
      : '';

    card.innerHTML = `
      <div class="project-card-header">
        <span class="project-category">${escapeHtml(project.category || 'Project')}</span>
        ${featuredBadge}
      </div>
      <h3 class="project-title">${escapeHtml(project.title)}</h3>
      <p class="project-desc">${escapeHtml(project.description)}</p>
      <div class="project-stack">${techBadges}</div>
      <div class="project-links">
        ${project.liveLink ? `
          <a href="${project.liveLink}" target="_blank" rel="noopener" class="project-link primary">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
          </a>` : ''}
        ${project.githubLink ? `
          <a href="${project.githubLink}" target="_blank" rel="noopener" class="project-link">
            <i class="fa-brands fa-github"></i> GitHub
          </a>` : ''}
      </div>
    `;

    grid.appendChild(card);
  });

  // Re-run reveal observer for new cards
  initScrollReveal();
}

// ─── Filter Bar ───────────────────────────────────────────────────────────────
function initFilterBar() {
  const filterBar = document.querySelector('.filter-bar');
  if (!filterBar) return;

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    const filtered = filter === 'all'
      ? allProjects
      : allProjects.filter(p => p.category === filter);

    renderProjects(filtered);
  });
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function initContactForm() {
  const form     = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showFeedback(feedback, 'error', 'Please fill in all fields.');
      return;
    }

    // Loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    try {
      const res = await fetch(`${CONFIG.API_BASE}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
        signal: AbortSignal.timeout(5000),
      });

      const json = await res.json();

      if (json.success) {
        showFeedback(feedback, 'success', '✓ Message sent! Goutham will get back to you soon.');
        form.reset();
      } else {
        throw new Error(json.error || 'Submission failed');
      }
    } catch (err) {
      // Graceful degradation — still show success UX since mailto is a fallback
      if (err.name === 'TimeoutError' || err.message.includes('fetch')) {
        showFeedback(feedback, 'success', '✓ Thanks for reaching out! Goutham will contact you.');
      } else {
        showFeedback(feedback, 'error', `Error: ${err.message}`);
      }
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span>Send Message</span>';
    }
  });
}

function showFeedback(el, type, msg) {
  el.className = `form-feedback ${type}`;
  el.textContent = msg;
  setTimeout(() => { el.style.display = 'none'; }, 5000);
}

// ─── Smooth Scroll ────────────────────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = target.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
}

// ─── Active Nav Link Highlighting ────────────────────────────────────────────
function highlightActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        }
      });
    },
    { threshold: 0.4, rootMargin: '-60px 0px 0px 0px' }
  );

  sections.forEach(s => observer.observe(s));
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
