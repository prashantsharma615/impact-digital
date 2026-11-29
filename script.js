/**
 * Pallavi Gupta - Personal Portfolio & Digital Studio Controller
 * Handles interactive filters, form routing (WhatsApp / Email),
 * and password-protected Admin Project Manager with localStorage persistence.
 */

// Default Projects Data (Verifiable, High-Impact Work)
const DEFAULT_PROJECTS = [
  {
    id: "proj-1",
    title: "Impact Digital Agency Platform",
    category: "web-dev",
    categoryLabel: "Web & Digital Studio",
    metric: "Co-Founder",
    description: "Architected and scaled the official web infrastructure and digital marketing agency platform for Impact Digital. Features high-speed responsive UI, dynamic CMS portal, and high-converting lead funnels.",
    tags: ["HTML5 / Modern CSS", "Vanilla JavaScript", "Lead Funnel", "PWA Ready"],
    link: "https://github.com/prashantsharma615/impact-digital",
    linkLabel: "View Repository & Code"
  },
  {
    id: "proj-2",
    title: "Creator Brand: 10K to 150K Growth",
    category: "social-media",
    categoryLabel: "Social Strategy",
    metric: "15x Follower Growth",
    description: "Executed a comprehensive content and distribution overhaul for a top lifestyle creator. Engineered hook-driven viral reels, high-engagement carousels, and algorithmic distribution loops over 90 days.",
    tags: ["Instagram Reels", "Content Calendar", "Audience Engagement", "Organic Viral Loops"],
    link: "https://instagram.com/socialmediahandlewithpallavi",
    linkLabel: "Explore Strategy"
  },
  {
    id: "proj-3",
    title: "Krishan Astrologer Vedic PWA App",
    category: "web-dev",
    categoryLabel: "Web & App Dev",
    metric: "Astronomical Accuracy",
    description: "Engineered a production-ready Vedic astrology PWA application supporting Lahiri sidereal calculations, Vimshottari dasha, Panchang, and Google Firebase backend with Cloud Firestore sync.",
    tags: ["HTML5 / CSS3", "Vedic Algorithms", "Firebase Auth & Firestore", "Offline PWA"],
    link: "https://github.com/prashantsharma615/krishanastrologer",
    linkLabel: "View Live App Project"
  },
  {
    id: "proj-4",
    title: "D2C E-Commerce Meta Ad Campaign",
    category: "meta-ads",
    categoryLabel: "Performance Marketing",
    metric: "4.8x Direct ROAS",
    description: "Spearheaded targeted Meta paid advertising campaigns for a growing D2C fashion brand. Optimized audience segmentation, dynamic creative testing, and reduced Customer Acquisition Cost (CAC) by 38%.",
    tags: ["Meta Ads Manager", "Retargeting Funnels", "A/B Creative Testing", "ROAS Optimization"],
    link: "#contact",
    linkLabel: "Request Case Study"
  },
  {
    id: "proj-5",
    title: "Executive Thought Leadership Reels",
    category: "video-production",
    categoryLabel: "Video Production",
    metric: "82% Retention Rate",
    description: "Produced, scripted, and edited short-form cinematic video reels for startup founders and executives. Designed thumb-stopping hooks, kinetic typography, and motion pacing tailored for high watch time.",
    tags: ["CapCut / Premiere Pro", "Kinetic Typography", "Hook Writing", "Sound Design"],
    link: "https://instagram.com/socialmediahandlewithpallavi",
    linkLabel: "View Reel Samples"
  },
  {
    id: "proj-6",
    title: "Educational Institute Growth Funnel",
    category: "meta-ads",
    categoryLabel: "Growth & Ads",
    metric: "320+ Qualified Leads",
    description: "Designed multi-tier Meta Ad funnels and landing conversion pages for regional coaching and educational academies, delivering high-intent student inquiries within a 30-day enrollment drive.",
    tags: ["Lead Generation", "WhatsApp Direct Ads", "Conversion Rate", "Geo-Targeting"],
    link: "#contact",
    linkLabel: "Consult on Funnel"
  }
];

const STORAGE_KEYS = {
  PROJECTS: "pallavi_portfolio_projects_v1",
  ADMIN_PWD: "pallavi_portfolio_admin_pwd_v1",
  ADMIN_SESSION: "pallavi_portfolio_admin_session_v1"
};

const DEFAULT_ADMIN_PASSWORD = "pallavi2026";

// State
let projectsData = [];
let activeCategory = "all";

// --------------------------------------------------------------------------
// Initialization & Data Store
// --------------------------------------------------------------------------
function initProjectStore() {
  const savedProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  if (savedProjects) {
    try {
      projectsData = JSON.parse(savedProjects);
    } catch (e) {
      console.error("Failed to parse saved projects, resetting to defaults", e);
      projectsData = [...DEFAULT_PROJECTS];
    }
  } else {
    projectsData = [...DEFAULT_PROJECTS];
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projectsData));
  }

  // Ensure default password exists
  if (!localStorage.getItem(STORAGE_KEYS.ADMIN_PWD)) {
    localStorage.setItem(STORAGE_KEYS.ADMIN_PWD, DEFAULT_ADMIN_PASSWORD);
  }

  renderProjects();
}

// --------------------------------------------------------------------------
// Projects Rendering & Category Filtering
// --------------------------------------------------------------------------
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const filtered = activeCategory === "all"
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem; background: #FFFFFF; border-radius: var(--radius-xl); border: 1px dashed var(--border-medium);">
        <i class="fas fa-folder-open" style="font-size: 2.5rem; color: var(--gold-primary); margin-bottom: 1rem;"></i>
        <h4 style="font-size: 1.25rem; color: var(--navy-primary); margin-bottom: 0.5rem;">No projects found in this category</h4>
        <p style="color: var(--text-muted); font-size: 0.95rem;">Select another category or add a project from the Admin Manager.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <article class="project-card" data-category="${p.category}" id="${p.id}">
      <div class="project-card-header">
        <span class="project-category-tag">${p.categoryLabel || p.category}</span>
        ${p.metric ? `<span class="project-metric-badge">${p.metric}</span>` : ""}
      </div>
      <div class="project-card-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">
          ${(p.tags || []).map(tag => `<span class="tech-tag">${tag}</span>`).join("")}
        </div>
        <div class="project-card-footer">
          <a href="${p.link || '#contact'}" class="project-link-btn" ${p.link && p.link.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            <span>${p.linkLabel || 'View Details'}</span>
            <i class="fas fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    </article>
  `).join("");
}

function setupProjectFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-filter");
      renderProjects();
    });
  });
}

// --------------------------------------------------------------------------
// Interactive Contact Form (WhatsApp / Email Router)
// --------------------------------------------------------------------------
function setupContactForm() {
  const form = document.getElementById("portfolio-contact-form");
  const btnWhatsApp = document.getElementById("btn-send-whatsapp");
  const btnEmail = document.getElementById("btn-send-email");

  if (!form) return;

  function getFormData() {
    const name = document.getElementById("client-name").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const phone = document.getElementById("client-phone").value.trim();
    const service = document.getElementById("client-service").value;
    const message = document.getElementById("client-message").value.trim();

    if (!name) {
      showToast("Please enter your name", false);
      document.getElementById("client-name").focus();
      return null;
    }
    if (!message) {
      showToast("Please tell us about your project/goals", false);
      document.getElementById("client-message").focus();
      return null;
    }

    return { name, email, phone, service, message };
  }

  // Send via WhatsApp Direct
  if (btnWhatsApp) {
    btnWhatsApp.addEventListener("click", (e) => {
      e.preventDefault();
      const data = getFormData();
      if (!data) return;

      const whatsappText = 
`Hello Pallavi! 👋
I would like to inquire about your services via your portfolio website.

*Name:* ${data.name}
*Email:* ${data.email || 'Not provided'}
*Phone/WhatsApp:* ${data.phone || 'Not provided'}
*Service Interest:* ${data.service}

*Project Details / Goals:*
${data.message}

Looking forward to connecting with you!`;

      const encodedText = encodeURIComponent(whatsappText);
      const whatsappUrl = `https://wa.me/917006181540?text=${encodedText}`;
      
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp conversation...");
    });
  }

  // Send via Official Email
  if (btnEmail) {
    btnEmail.addEventListener("click", (e) => {
      e.preventDefault();
      const data = getFormData();
      if (!data) return;

      const subject = encodeURIComponent(`Project Inquiry: ${data.service} - ${data.name}`);
      const body = encodeURIComponent(
`Hi Pallavi,

I am interested in collaborating on a digital project.

Client Name: ${data.name}
Email: ${data.email || 'Not provided'}
Phone/WhatsApp: ${data.phone || 'Not provided'}
Service: ${data.service}

Project Scope & Goals:
${data.message}

Best regards,
${data.name}`
      );

      const mailtoUrl = `mailto:pallavisharma204@gmail.com?subject=${subject}&body=${body}`;
      window.location.href = mailtoUrl;
      showToast("Opening your email client...");
    });
  }
}

// --------------------------------------------------------------------------
// Password-Protected Admin Project Manager
// --------------------------------------------------------------------------
function setupAdminManager() {
  const openBtn = document.getElementById("btn-open-admin");
  const modal = document.getElementById("admin-modal");
  const closeBtn = document.getElementById("btn-close-admin");

  const loginView = document.getElementById("admin-login-view");
  const dashboardView = document.getElementById("admin-dashboard-view");
  const loginForm = document.getElementById("admin-login-form");
  const pwdInput = document.getElementById("admin-password-input");

  const logoutBtn = document.getElementById("btn-admin-logout");
  const addProjectForm = document.getElementById("admin-add-project-form");
  const resetDefaultsBtn = document.getElementById("btn-reset-projects");

  if (!modal) return;

  function updateView() {
    const isAuthed = sessionStorage.getItem(STORAGE_KEYS.ADMIN_SESSION) === "true";
    if (isAuthed) {
      loginView.style.display = "none";
      dashboardView.style.display = "block";
      renderAdminProjectList();
    } else {
      loginView.style.display = "block";
      dashboardView.style.display = "none";
      if (pwdInput) pwdInput.value = "";
    }
  }

  function openModal() {
    updateView();
    modal.classList.add("active");
  }

  function closeModal() {
    modal.classList.remove("active");
  }

  if (openBtn) openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });

  // Handle Authentication
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const enteredPwd = pwdInput.value.trim();
      const masterPwd = localStorage.getItem(STORAGE_KEYS.ADMIN_PWD) || DEFAULT_ADMIN_PASSWORD;

      if (enteredPwd === masterPwd) {
        sessionStorage.setItem(STORAGE_KEYS.ADMIN_SESSION, "true");
        showToast("Authenticated! Welcome to Admin Studio.");
        updateView();
      } else {
        showToast("Incorrect admin password. (Default is pallavi2026)", false);
        pwdInput.focus();
      }
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      sessionStorage.removeItem(STORAGE_KEYS.ADMIN_SESSION);
      showToast("Signed out of Admin Manager");
      updateView();
    });
  }

  // Render Admin Projects List for Deletion
  function renderAdminProjectList() {
    const list = document.getElementById("admin-project-list");
    if (!list) return;

    list.innerHTML = projectsData.map((p, idx) => `
      <div class="project-admin-item">
        <div class="project-admin-item-info">
          <h5>${p.title}</h5>
          <span>${p.categoryLabel || p.category} ${p.metric ? '• ' + p.metric : ''}</span>
        </div>
        <button type="button" class="btn-del-project" data-id="${p.id}">
          <i class="fas fa-trash-can"></i> Delete
        </button>
      </div>
    `).join("");

    // Attach delete listeners
    list.querySelectorAll(".btn-del-project").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        deleteProject(id);
      });
    });
  }

  function deleteProject(id) {
    if (confirm("Are you sure you want to remove this project?")) {
      projectsData = projectsData.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projectsData));
      renderAdminProjectList();
      renderProjects();
      showToast("Project removed successfully!");
    }
  }

  // Add New Project Form Submission
  if (addProjectForm) {
    addProjectForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("new-proj-title").value.trim();
      const category = document.getElementById("new-proj-category").value;
      const categoryLabel = document.getElementById("new-proj-category").selectedOptions[0].text;
      const metric = document.getElementById("new-proj-metric").value.trim();
      const description = document.getElementById("new-proj-desc").value.trim();
      const tagsRaw = document.getElementById("new-proj-tags").value.trim();
      const link = document.getElementById("new-proj-link").value.trim();
      const linkLabel = document.getElementById("new-proj-link-label").value.trim() || "View Project";

      if (!title || !description) {
        showToast("Please provide both title and description", false);
        return;
      }

      const tags = tagsRaw.split(",").map(t => t.trim()).filter(Boolean);

      const newProj = {
        id: "proj-" + Date.now(),
        title,
        category,
        categoryLabel,
        metric,
        description,
        tags: tags.length ? tags : ["Digital Project"],
        link: link || "#contact",
        linkLabel
      };

      projectsData.unshift(newProj);
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projectsData));

      addProjectForm.reset();
      renderAdminProjectList();
      renderProjects();
      showToast("New project published to portfolio!");
    });
  }

  // Reset to Defaults
  if (resetDefaultsBtn) {
    resetDefaultsBtn.addEventListener("click", () => {
      if (confirm("Reset all projects back to Pallavi's default showcase?")) {
        projectsData = [...DEFAULT_PROJECTS];
        localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projectsData));
        renderAdminProjectList();
        renderProjects();
        showToast("Restored default verified showcase!");
      }
    });
  }

  // Admin Tab Navigation
  const tabBtns = document.querySelectorAll(".admin-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".admin-tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) targetPanel.classList.add("active");
    });
  });

  // Change Password Form
  const changePwdForm = document.getElementById("admin-change-password-form");
  if (changePwdForm) {
    changePwdForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const currentPwd = document.getElementById("admin-current-pwd").value;
      const newPwd = document.getElementById("admin-new-pwd").value.trim();
      const storedPwd = localStorage.getItem(STORAGE_KEYS.ADMIN_PWD) || DEFAULT_ADMIN_PASSWORD;

      if (currentPwd !== storedPwd) {
        showToast("Current password is incorrect", false);
        return;
      }
      if (newPwd.length < 4) {
        showToast("New password must be at least 4 characters", false);
        return;
      }

      localStorage.setItem(STORAGE_KEYS.ADMIN_PWD, newPwd);
      changePwdForm.reset();
      showToast("Admin password updated successfully!");
    });
  }
}

// --------------------------------------------------------------------------
// Navigation, Sticky Header, & Mobile Menu
// --------------------------------------------------------------------------
function setupNavigation() {
  const header = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Sticky header on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    highlightActiveNav();
  });

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      const icon = mobileToggle.querySelector("i");
      if (navMenu.classList.contains("open")) {
        icon.className = "fas fa-xmark";
      } else {
        icon.className = "fas fa-bars";
      }
    });
  }

  // Close mobile menu on link click
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("open");
      if (mobileToggle) {
        const icon = mobileToggle.querySelector("i");
        if (icon) icon.className = "fas fa-bars";
      }
    });
  });

  // Scroll spy highlight active link
  function highlightActiveNav() {
    const sections = document.querySelectorAll("section[id]");
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }
}

// --------------------------------------------------------------------------
// Image Fallback Handler for Headshot
// --------------------------------------------------------------------------
function setupImageFallback() {
  const portrait = document.getElementById("pallavi-portrait");
  const fallback = document.getElementById("portrait-fallback");

  if (!portrait || !fallback) return;

  portrait.addEventListener("error", () => {
    console.warn("Portrait image at ./assets/pallavi-gupta.jpg could not be loaded. Showing editorial monogram fallback.");
    portrait.style.display = "none";
    fallback.classList.add("active");
  });
}

// --------------------------------------------------------------------------
// Toast Notification Utility
// --------------------------------------------------------------------------
function showToast(message, isSuccess = true) {
  const toast = document.getElementById("site-toast");
  const toastMsg = document.getElementById("toast-message");
  const toastIcon = document.getElementById("toast-icon");
  if (!toast) return;

  toastMsg.textContent = message;
  toastIcon.className = isSuccess ? "fas fa-circle-check" : "fas fa-circle-exclamation";
  toastIcon.style.color = isSuccess ? "var(--gold-primary)" : "#EF4444";

  toast.classList.add("active");
  setTimeout(() => {
    toast.classList.remove("active");
  }, 3800);
}

// --------------------------------------------------------------------------
// DOM Ready Bootstrap
// --------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  initProjectStore();
  setupProjectFilters();
  setupContactForm();
  setupAdminManager();
  setupNavigation();
  setupImageFallback();
});
