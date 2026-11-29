/**
 * IMPACT DIGITAL — CORE JAVASCRIPT ENGINE
 * Handles: 15 Benefit Headline Rotator, 20 CTA Switcher, Pricing Calculation,
 * Interactive Lead Capture with LocalStorage, WhatsApp Dispatcher,
 * Password-Protected Admin Panel, FAQ Accordions, and UPI Copy.
 */

// 1. Data Definitions
const HEADLINES_15 = [
  "Turn Your Social Media Into Daily Paying Customers & Leads",
  "Stop Wasting Hours on Videos That Never Bring Clients",
  "We Plan, Shoot & Edit Your Content While You Run Business",
  "Get Predictable Customer Enquiries Without Complicated Tech Or Big Budgets",
  "From Zero Views to Real Walk-in Enquiries in 30 Days",
  "Look Like a Category Leader in Your City or Niche",
  "Convert Silent Profile Lurkers Into High-Paying Clients Fast",
  "High-Quality Reels & Carousels Written and Edited For You",
  "Grow Your Brand With Clear Strategy, Consistency, and Real Impact",
  "Get Direct WhatsApp Enquiries Every Single Week On Autopilot",
  "Dominate Instagram, YouTube Shorts, and Facebook With Done-For-You Marketing",
  "Never Worry What to Post Tomorrow — Complete Done-For-You Content",
  "Build Unshakable Trust & Authority That Makes Clients Choose You",
  "Scale Your Revenue and Customer Base Without Feeling Overwhelmed",
  "Ideas. Strategy. Visibility. Growth. Everything Handled by Impact Digital"
];

const CTAS_20 = [
  "Start My Growth Today",
  "Book Free Strategy Call",
  "Claim ₹6,000 Free Bonus",
  "Get More Customer Enquiries",
  "Speak With Our Strategist",
  "Choose My Growth Plan",
  "Send WhatsApp Enquiry Now",
  "Lock My Month's Slot",
  "Transform My Social Media",
  "Get Daily Paying Clients",
  "Stop Posting In The Dark",
  "Yes, Build My Brand",
  "Claim Free Business Audit",
  "Start 3-Month Growth Sprint",
  "Upgrade To Gold Plan",
  "Speak With Pallavi Gupta",
  "Consult Coach Sanjeev Jaiswal",
  "Chat With Impact Team",
  "Scale With Done-For-You Media",
  "Claim Limited Onboarding Spot"
];

const DEFAULT_PACKAGES = {
  premium: { name: "PREMIUM", monthly: 3000, quarterly: 2700, tag: "Online pehchaan ki shuruaat" },
  gold: { name: "GOLD (Most Popular)", monthly: 5000, quarterly: 4500, tag: "Growth aur enquiries" },
  diamond: { name: "DIAMOND", monthly: 10000, quarterly: 9000, tag: "Poora brand aur business growth" }
};

const TEAM_CONTACTS = {
  sanjeev: { name: "Sanjeev Jaiswal", phone: "+917307303355", role: "Mentor, AI & Business Coach" },
  pallavi: { name: "Pallavi Gupta", phone: "+917006181540", role: "Social Media Strategist & Partner" },
  jasmine: { name: "Jasmine Kaur", phone: "+918899722256", role: "Content & Reel Strategist" },
  sagar: { name: "Sagar Chandrabhash", phone: "+916006886434", role: "Growth & Video Specialist" }
};

let currentHeadlineIndex = 0;
let isQuarterly = false;
let currentCTAText = CTAS_20[0];

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  initHeadlines();
  initCTASwitcher();
  initPricingToggle();
  initFAQs();
  initLeadForm();
  initAdminPanel();
  initUrgencyCountdown();
  initMobileNav();
});

// Toast notification helper
function showToast(message) {
  let toast = document.getElementById("toastNotice");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toastNotice";
    toast.className = "toast-notice";
    document.body.appendChild(toast);
  }
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

// ==========================================================================
// 1. HEADLINE ROTATOR & INTERACTIVE SWITCHER
// ==========================================================================
function initHeadlines() {
  const headlineEl = document.getElementById("heroMainHeadline");
  const pillsContainer = document.getElementById("hookPillsContainer");
  const counterEl = document.getElementById("hookCounter");

  if (!headlineEl || !pillsContainer) return;

  // Render 15 pills
  pillsContainer.innerHTML = "";
  HEADLINES_15.forEach((hook, idx) => {
    const pill = document.createElement("button");
    pill.className = `hook-pill ${idx === 0 ? "active" : ""}`;
    pill.innerText = `Hook #${idx + 1}: ${hook.substring(0, 24)}...`;
    pill.title = hook;
    pill.addEventListener("click", () => {
      setHeadline(idx);
    });
    pillsContainer.appendChild(pill);
  });

  // Auto rotation every 6 seconds
  setInterval(() => {
    const nextIdx = (currentHeadlineIndex + 1) % HEADLINES_15.length;
    setHeadline(nextIdx);
  }, 6000);

  function setHeadline(idx) {
    currentHeadlineIndex = idx;
    headlineEl.style.opacity = "0";
    headlineEl.style.transform = "translateY(8px)";
    setTimeout(() => {
      headlineEl.innerText = HEADLINES_15[idx];
      headlineEl.style.opacity = "1";
      headlineEl.style.transform = "translateY(0)";
    }, 200);

    if (counterEl) {
      counterEl.innerText = `${idx + 1} of 15 Hook Variations`;
    }

    const pills = pillsContainer.querySelectorAll(".hook-pill");
    pills.forEach((p, i) => {
      p.classList.toggle("active", i === idx);
    });
  }
}

// ==========================================================================
// 2. 20 STRONG CTAs SWITCHER & WHATSAPP DISPATCHER
// ==========================================================================
function initCTASwitcher() {
  const ctaContainer = document.getElementById("ctaGrid20");
  const mainBtn = document.getElementById("primaryCtaTrigger");
  const heroBtn = document.getElementById("heroCtaBtn");

  if (!ctaContainer) return;

  ctaContainer.innerHTML = "";
  CTAS_20.forEach((cta, idx) => {
    const chip = document.createElement("button");
    chip.className = `cta-chip ${idx === 0 ? "active" : ""}`;
    chip.innerText = cta;
    chip.addEventListener("click", () => {
      currentCTAText = cta;
      ctaContainer.querySelectorAll(".cta-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      
      if (mainBtn) mainBtn.innerHTML = `<span>${cta}</span> ➔`;
      if (heroBtn) heroBtn.innerHTML = `<span>${cta}</span> ➔`;

      showToast(`CTA Selected: "${cta}"`);
    });
    ctaContainer.appendChild(chip);
  });
}

// Function to open WhatsApp directly with selected package / CTA
function openWhatsAppAction(packageChosen = "Gold Plan", customMsg = "") {
  const phone = "917006181540"; // Pallavi Gupta / Impact Digital Lead Desk
  const ctaAction = currentCTAText || "Start My Growth Today";
  const defaultText = `Hello Impact Digital Team! 👋%0A%0AI want to ${ctaAction}.%0AInterested in: *${packageChosen}*%0APlease share details and free business consultation availability.`;
  const textToSend = customMsg ? encodeURIComponent(customMsg) : defaultText;
  window.open(`https://wa.me/${phone}?text=${textToSend}`, "_blank");
}

// ==========================================================================
// 3. PRICING & QUARTERLY TOGGLE
// ==========================================================================
function initPricingToggle() {
  const toggle = document.getElementById("pricingSwitch");
  const labelMonthly = document.getElementById("labelMonthly");
  const labelQuarterly = document.getElementById("labelQuarterly");

  if (!toggle) return;

  toggle.addEventListener("click", () => {
    isQuarterly = !isQuarterly;
    toggle.classList.toggle("active", isQuarterly);
    if (labelMonthly) labelMonthly.classList.toggle("active", !isQuarterly);
    if (labelQuarterly) labelQuarterly.classList.toggle("active", isQuarterly);
    updatePricingCards();
  });
}

function updatePricingCards() {
  const premiumPrice = document.getElementById("pricePremium");
  const goldPrice = document.getElementById("priceGold");
  const diamondPrice = document.getElementById("priceDiamond");

  const plans = getSavedPackages();

  if (premiumPrice) premiumPrice.innerText = isQuarterly ? plans.premium.quarterly.toLocaleString() : plans.premium.monthly.toLocaleString();
  if (goldPrice) goldPrice.innerText = isQuarterly ? plans.gold.quarterly.toLocaleString() : plans.gold.monthly.toLocaleString();
  if (diamondPrice) diamondPrice.innerText = isQuarterly ? plans.diamond.quarterly.toLocaleString() : plans.diamond.monthly.toLocaleString();
}

function getSavedPackages() {
  const saved = localStorage.getItem("impact_packages");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return DEFAULT_PACKAGES;
    }
  }
  return DEFAULT_PACKAGES;
}

// ==========================================================================
// 4. FAQ ACCORDION
// ==========================================================================
function initFAQs() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");
      faqItems.forEach(i => i.classList.remove("active"));
      if (!isOpen) {
        item.classList.add("active");
      }
    });
  });
}

// ==========================================================================
// 5. LEAD FORM & LOCALSTORAGE HANDLER
// ==========================================================================
function initLeadForm() {
  const form = document.getElementById("leadCaptureForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("leadName").value.trim();
    const phone = document.getElementById("leadPhone").value.trim();
    const business = document.getElementById("leadBusiness").value.trim();
    const plan = document.getElementById("leadPlan").value;
    const message = document.getElementById("leadMessage").value.trim();

    if (!name || !phone) {
      showToast("Please provide your Name and WhatsApp phone number.");
      return;
    }

    const newLead = {
      id: "LEAD-" + Date.now(),
      name,
      phone,
      business: business || "Not specified",
      plan,
      message: message || "No extra note",
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      status: "New"
    };

    // Save into localStorage
    const existing = JSON.parse(localStorage.getItem("impact_digital_leads") || "[]");
    existing.unshift(newLead);
    localStorage.setItem("impact_digital_leads", JSON.stringify(existing));

    showToast("🎉 Details received! Opening WhatsApp to connect...");

    // Format WhatsApp message
    const waMessage = `*New Growth Inquiry — Impact Digital*%0A%0A👤 *Name:* ${name}%0A📱 *Phone:* ${phone}%0A🏢 *Business/Niche:* ${business}%0A📦 *Selected Plan:* ${plan}%0A💬 *Message:* ${message}%0A%0A_Sent via Impact Digital Official Website_`;
    
    setTimeout(() => {
      window.open(`https://wa.me/917006181540?text=${waMessage}`, "_blank");
      form.reset();
    }, 1000);
  });
}

// ==========================================================================
// 6. URGENCY COUNTDOWN & SPOTS REMAINING
// ==========================================================================
function initUrgencyCountdown() {
  const spotsEl = document.getElementById("remainingSlotsBadge");
  const timerEl = document.getElementById("announcementTimer");

  let remaining = localStorage.getItem("impact_spots_left") || "3";
  if (spotsEl) spotsEl.innerText = `Only ${remaining} Onboarding Slots Remaining`;

  // Countdown timer for end of month
  if (timerEl) {
    function updateTimer() {
      const now = new Date();
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      const diff = endOfMonth - now;

      if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / 1000 / 60) % 60);
        timerEl.innerText = `${days}d ${hours}h ${mins}m left`;
      } else {
        timerEl.innerText = "New Batch Enrolling";
      }
    }
    updateTimer();
    setInterval(updateTimer, 60000);
  }
}

// ==========================================================================
// 7. UPI COPY TO CLIPBOARD
// ==========================================================================
function copyUPIId() {
  const upiId = "pallavisharma204@okhdfcbank";
  navigator.clipboard.writeText(upiId).then(() => {
    showToast("✅ UPI ID Copied: " + upiId);
  }).catch(() => {
    showToast("UPI ID: " + upiId);
  });
}

// ==========================================================================
// 8. MOBILE NAV TOGGLE
// ==========================================================================
function initMobileNav() {
  const toggleBtn = document.getElementById("navToggleBtn");
  const navLinks = document.getElementById("navLinksMenu");
  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }
}

// ==========================================================================
// 9. PASSWORD-PROTECTED ADMIN PANEL
// ==========================================================================
function initAdminPanel() {
  const adminModal = document.getElementById("adminModalOverlay");
  const openBtn = document.getElementById("openAdminBtn");
  const closeBtn = document.getElementById("closeAdminBtn");
  const loginForm = document.getElementById("adminLoginForm");
  const dashboard = document.getElementById("adminDashboardView");
  const loginView = document.getElementById("adminLoginView");

  if (!adminModal) return;

  if (openBtn) {
    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      adminModal.classList.add("active");
      // Check if already logged in this session
      if (sessionStorage.getItem("impact_admin_auth") === "true") {
        showDashboard();
      } else {
        showLogin();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      adminModal.classList.remove("active");
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const pass = document.getElementById("adminPasswordInput").value;
      if (pass === "impact2026" || pass === "admin123") {
        sessionStorage.setItem("impact_admin_auth", "true");
        showDashboard();
        showToast("🔓 Welcome, Impact Digital Administrator!");
      } else {
        showToast("❌ Incorrect Password. Access Denied.");
      }
    });
  }

  function showLogin() {
    if (loginView) loginView.style.display = "block";
    if (dashboard) dashboard.style.display = "none";
  }

  function showDashboard() {
    if (loginView) loginView.style.display = "none";
    if (dashboard) dashboard.style.display = "block";
    renderAdminData();
  }

  // Setup Tab buttons
  const tabBtns = document.querySelectorAll(".admin-tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.tab;
      document.querySelectorAll(".admin-tab-content").forEach(c => c.style.display = "none");
      const targetContent = document.getElementById(target);
      if (targetContent) targetContent.style.display = "block";
    });
  });
}

function renderAdminData() {
  const leads = JSON.parse(localStorage.getItem("impact_digital_leads") || "[]");
  const totalLeadsEl = document.getElementById("adminTotalLeads");
  const popularPlanEl = document.getElementById("adminPopularPlan");
  const leadsTbody = document.getElementById("adminLeadsTbody");

  if (totalLeadsEl) totalLeadsEl.innerText = leads.length;

  // Plan frequency
  const counts = { PREMIUM: 0, GOLD: 0, DIAMOND: 0 };
  leads.forEach(l => {
    if (l.plan && l.plan.toUpperCase().includes("PREMIUM")) counts.PREMIUM++;
    else if (l.plan && l.plan.toUpperCase().includes("GOLD")) counts.GOLD++;
    else if (l.plan && l.plan.toUpperCase().includes("DIAMOND")) counts.DIAMOND++;
  });
  let topPlan = "GOLD (₹5,000)";
  if (counts.DIAMOND > counts.GOLD) topPlan = "DIAMOND (₹10,000)";
  if (popularPlanEl) popularPlanEl.innerText = topPlan;

  // Render Table
  if (leadsTbody) {
    if (leads.length === 0) {
      leadsTbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 2rem; color: #888;">No inquiries yet. Incoming submissions will appear here live.</td></tr>`;
    } else {
      leadsTbody.innerHTML = leads.map((lead, idx) => `
        <tr>
          <td>${idx + 1}</td>
          <td><strong>${escapeHtml(lead.name)}</strong><br><small style="color:#888;">${lead.timestamp}</small></td>
          <td><a href="tel:${escapeHtml(lead.phone)}" style="color:#ff5a00;">${escapeHtml(lead.phone)}</a></td>
          <td><span class="badge badge-fire">${escapeHtml(lead.plan)}</span></td>
          <td>${escapeHtml(lead.business)}</td>
          <td>
            <a href="https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}" target="_blank" class="btn btn-sm btn-whatsapp" style="padding:0.25rem 0.65rem; font-size:0.75rem;">WhatsApp</a>
            <button onclick="deleteLead('${lead.id}')" style="background:#222; border:1px solid #444; color:#ff4444; padding:0.25rem 0.5rem; border-radius:4px; font-size:0.75rem; cursor:pointer; margin-left:4px;">Del</button>
          </td>
        </tr>
      `).join("");
    }
  }
}

function deleteLead(id) {
  let leads = JSON.parse(localStorage.getItem("impact_digital_leads") || "[]");
  leads = leads.filter(l => l.id !== id);
  localStorage.setItem("impact_digital_leads", JSON.stringify(leads));
  renderAdminData();
  showToast("Lead removed.");
}

function exportLeadsCSV() {
  const leads = JSON.parse(localStorage.getItem("impact_digital_leads") || "[]");
  if (leads.length === 0) {
    showToast("No leads available to export.");
    return;
  }
  let csv = "ID,Name,Phone,Plan,Business,Message,Timestamp\n";
  leads.forEach(l => {
    csv += `"${l.id}","${l.name}","${l.phone}","${l.plan}","${l.business}","${l.message.replace(/"/g, '""')}","${l.timestamp}"\n`;
  });
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `impact_digital_leads_${new Date().toISOString().slice(0,10)}.csv`;
  a.click();
  showToast("📥 Exported leads to CSV!");
}

function saveAdminSlots() {
  const input = document.getElementById("adminSlotsInput");
  if (input && input.value) {
    localStorage.setItem("impact_spots_left", input.value);
    initUrgencyCountdown();
    showToast("✅ Onboarding slots updated!");
  }
}

function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
