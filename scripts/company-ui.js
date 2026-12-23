(() => {
  const LANG_KEY = "msf_lang";
  const isLoggedIn = () => sessionStorage.getItem("verdant_logged_in") === "1";

  const appHref = (target, portal = "portals/login-farming.html") => {
    if (isLoggedIn()) return target;
    return `${portal}?next=${encodeURIComponent(target)}`;
  };

  // Modules are shown grouped (menu, home page, footer). Order inside MODULES = order inside each group.
  const GROUPS = [
    { id: "grow", icon: "🌱", title: "Grow", kn: "ಬೆಳೆ ಮತ್ತು ಸಾಕಣೆ", sub: "Ways of farming", subKn: "ಕೃಷಿ ವಿಧಾನಗಳು" },
    { id: "water", icon: "💧", title: "Sense & Save Water", kn: "ಸೆನ್ಸಾರ್ ಮತ್ತು ನೀರು", sub: "Sensors and meters", subKn: "ಸೆನ್ಸಾರ್ ಮತ್ತು ಮೀಟರ್" },
    { id: "machines", icon: "⚙️", title: "Machines", kn: "ಯಂತ್ರಗಳು", sub: "Field robots and drones", subKn: "ಹೊಲದ ರೋಬೋಟ್ ಮತ್ತು ಡ್ರೋನ್" },
    { id: "digital", icon: "📱", title: "Digital Tools", kn: "ಡಿಜಿಟಲ್ ಪರಿಕರಗಳು", sub: "Guides and planners", subKn: "ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಯೋಜಕ" }
  ];

  const MODULES = [
    {
      id: "organic",
      group: "grow",
      icon: "🪱",
      title: "Organic & Natural Farming",
      kn: "ಸಾವಯವ ಮತ್ತು ನೈಸರ್ಗಿಕ ಕೃಷಿ",
      short: "Soil, inputs, PGS certification",
      shortKn: "ಮಣ್ಣು, ಒಳಸುರಿ, PGS ಪ್ರಮಾಣೀಕರಣ",
      badge: "Guide",
      badgeKn: "ಮಾರ್ಗದರ್ಶಿ",
      href: "organic-farming.html"
    },
    {
      id: "smartapp",
      group: "digital",
      icon: "📱",
      title: "Smart Farming App",
      kn: "ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮಿಂಗ್ ಆ್ಯಪ್",
      short: "81+ crop guides & planners",
      shortKn: "81+ ಬೆಳೆ ಮಾರ್ಗದರ್ಶಿಗಳು",
      badge: "Demo App",
      badgeKn: "ಡೆಮೋ ಆ್ಯಪ್",
      href: "smart-farming-app.html"
    },
    {
      id: "lora",
      group: "water",
      icon: "📡",
      title: "LoRa Water Sensor",
      kn: "ಲೋರಾ ನೀರಿನ ಸೆನ್ಸಾರ್",
      short: "Paddy AWD water-level node",
      shortKn: "ಭತ್ತದ ನೀರಿನ ಮಟ್ಟದ ಸೆನ್ಸಾರ್",
      badge: "Pilot",
      badgeKn: "ಪೈಲಟ್",
      href: "lora-water-sensor.html"
    },
    {
      id: "transplanter",
      group: "machines",
      icon: "🌾",
      title: "Rice Transplanter (TVSD)",
      kn: "ಭತ್ತ ನಾಟಿ ಯಂತ್ರ (TVSD)",
      short: "4-row robot, coming 2 Sep 2027",
      shortKn: "2 ಸೆಪ್ಟೆಂಬರ್ 2027",
      badge: "2027",
      badgeKn: "2027",
      href: "rice-transplanter.html"
    },
    {
      id: "smartmeter",
      group: "water",
      icon: "⚡",
      title: "Smart Meter for Pumps",
      kn: "ಪಂಪ್ ಸ್ಮಾರ್ಟ್ ಮೀಟರ್",
      short: "Energy, flow & dry-run alerts",
      shortKn: "ವಿದ್ಯುತ್ ಮತ್ತು ಹರಿವು ದಾಖಲೆ",
      badge: "Pilot",
      badgeKn: "ಪೈಲಟ್",
      href: "smart-meter.html"
    },
    {
      id: "dairy",
      group: "grow",
      icon: "🐄",
      title: "Dairy Farming",
      kn: "ಡೈರಿ ಫಾರ್ಮಿಂಗ್",
      short: "A2 breeds, milk & fodder",
      shortKn: "ತಳಿ, ಹಾಲು ಮತ್ತು ಮೇವು",
      badge: "Demo",
      badgeKn: "ಡೆಮೋ",
      href: "dairy-farm.html"
    },
    {
      id: "hydroponics",
      group: "grow",
      icon: "🥬",
      title: "Vertical Farming",
      kn: "ವರ್ಟಿಕಲ್ ಫಾರ್ಮಿಂಗ್",
      short: "NFT racks, EC & pH tools",
      shortKn: "NFT ಹೈಡ್ರೋಪೋನಿಕ್ಸ್",
      badge: "Demo",
      badgeKn: "ಡೆಮೋ",
      href: "vertical-farm.html"
    },
    {
      id: "polyhouse",
      group: "grow",
      icon: "🏡",
      title: "Polyhouse Farming",
      kn: "ಪಾಲಿಹೌಸ್ ಕೃಷಿ",
      short: "Climate control & drip crops",
      shortKn: "ವಾತಾವರಣ ಮತ್ತು ಡ್ರಿಪ್",
      badge: "Demo",
      badgeKn: "ಡೆಮೋ",
      href: "polyhouse.html"
    },
    {
      id: "drone",
      group: "machines",
      icon: "🛸",
      title: "Agri Drone",
      kn: "ಕೃಷಿ ಡ್ರೋನ್",
      short: "10 L hexacopter sprayer design",
      shortKn: "10 ಲೀ. ಆರು-ರೆಕ್ಕೆ ಸಿಂಪಡಣಾ ಡ್ರೋನ್ ವಿನ್ಯಾಸ",
      badge: "Design",
      badgeKn: "ವಿನ್ಯಾಸ",
      href: "agri-drone.html"
    }
  ];

  const MODULE_IDS = new Set(MODULES.map((m) => m.id));
  const inGroup = (gid) => MODULES.filter((m) => m.group === gid);

  const getLang = () => {
    try {
      return localStorage.getItem(LANG_KEY) === "kn" ? "kn" : "en";
    } catch {
      return "en";
    }
  };

  const applyLanguage = (lang) => {
    const safeLang = lang === "kn" ? "kn" : "en";
    try {
      localStorage.setItem(LANG_KEY, safeLang);
    } catch {
      // ignore storage errors
    }

    document.documentElement.lang = safeLang;
    document.body.classList.toggle("lang-kn", safeLang === "kn");

    document.querySelectorAll("[data-kn]").forEach((el) => {
      if (!el.dataset.enOriginal) {
        el.dataset.enOriginal = el.textContent;
      }
      el.textContent = safeLang === "kn" ? el.dataset.kn : el.dataset.enOriginal;
    });

    document.querySelectorAll("[data-kn-placeholder]").forEach((el) => {
      if (!el.dataset.enPlaceholder) {
        el.dataset.enPlaceholder = el.getAttribute("placeholder") || "";
      }
      el.setAttribute(
        "placeholder",
        safeLang === "kn" ? el.dataset.knPlaceholder : el.dataset.enPlaceholder
      );
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.dataset.langBtn === safeLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    window.dispatchEvent(new CustomEvent("msf:langchange", { detail: { lang: safeLang } }));
  };

  window.CompanyUI = {
    isLoggedIn,
    appHref,
    getLang,
    setLang: applyLanguage,
    modules: MODULES,
    groups: GROUPS,

    mountNavbar(activeId, options = {}) {
      const mount = document.getElementById("company-navbar");
      if (!mount) return;
      const overlayClass = options.overlay ? "is-overlay" : "is-solid";
      const isSolutionActive = MODULE_IDS.has(activeId) || activeId === "robotics";

      const desktopModulesHtml = GROUPS.map(
        (g) => `
          <div class="nav-dropdown-group" role="presentation">
            <span class="nav-dropdown-group-title" data-kn="${g.kn}">${g.title}</span>
            ${inGroup(g.id).map(
              (m) => `
          <a href="${m.href}" class="nav-dropdown-item ${m.id === activeId ? "active" : ""}" role="menuitem">
            <span class="nav-dropdown-icon" aria-hidden="true">${m.icon}</span>
            <span class="nav-dropdown-copy">
              <span class="nav-dropdown-title" data-kn="${m.kn}">${m.title}</span>
              <span class="nav-dropdown-sub" data-kn="${m.shortKn}">${m.short}</span>
            </span>
          </a>`
            ).join("")}
          </div>
        `
      ).join("");

      const mobileModulesHtml = GROUPS.map(
        (g) => `
          <span class="mobile-group-title" data-kn="${g.kn}">${g.title}</span>
          ${inGroup(g.id).map(
            (m) => `
          <a href="${m.href}" class="${m.id === activeId ? "active" : ""}">
            <span aria-hidden="true">${m.icon}</span>
            <span data-kn="${m.kn}">${m.title}</span>
          </a>`
          ).join("")}
        `
      ).join("");

      const authHref = isLoggedIn() ? "dashboard.html" : "portals/login-farming.html";
      const authLabel = isLoggedIn() ? "Smart App" : "Portal Login";
      const authKn = isLoggedIn() ? "ಸ್ಮಾರ್ಟ್ ಆ್ಯಪ್" : "ಪೋರ್ಟಲ್ ಲಾಗಿನ್";

      mount.innerHTML = `
        <a class="skip-link" href="#main-content" data-kn="ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹೋಗಿ">Skip to main content</a>
        <header class="site-header ${overlayClass}">
          <div class="container nav-bar">
            <a class="brand" href="index.html">
              <span class="brand-mark" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </span>
              <span class="brand-text" data-kn="ಮಲೆನಾಡು ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮ್ಸ್">Malnad Smart Farms</span>
            </a>

            <nav class="nav-pill-group" aria-label="Main navigation">
              <a href="index.html" class="${activeId === "home" ? "active" : ""}" data-kn="ಮುಖಪುಟ">Home</a>
              <a href="about.html" class="${activeId === "about" ? "active" : ""}" data-kn="ನಮ್ಮ ಬಗ್ಗೆ">About</a>
              <div class="nav-dropdown" id="desktop-solutions-dd">
                <button type="button" class="nav-dropdown-trigger ${isSolutionActive ? "active" : ""}" id="solutions-dd-btn" aria-expanded="false" aria-haspopup="menu" aria-controls="solutions-dd-menu">
                  <span data-kn="ಪರಿಹಾರಗಳು">Solutions</span>
                  <svg class="nav-chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </button>
                <div class="nav-dropdown-menu" id="solutions-dd-menu" role="menu" aria-label="Module pages">
                  ${desktopModulesHtml}
                </div>
              </div>
              <a href="services.html" class="${activeId === "services" ? "active" : ""}" data-kn="ಸೇವೆಗಳು">Services</a>
            </nav>

            <div class="nav-controls">
              <div class="lang-toggle" role="group" aria-label="Language switch">
                <button type="button" class="lang-btn lang-btn-kn" data-lang-btn="kn" aria-pressed="false">ಕನ್ನಡ</button>
                <button type="button" class="lang-btn" data-lang-btn="en" aria-pressed="true">EN</button>
              </div>

              <div class="nav-cta-desktop">
                <a class="btn-glass-link" href="${authHref}" data-kn="${authKn}">${authLabel}</a>
                <a class="btn-lime-cta" href="contact.html" aria-current="${activeId === "contact" ? "page" : "false"}">
                  <span data-kn="ಸಂಪರ್ಕಿಸಿ">Contact</span>
                  <span class="btn-dark-circle" aria-hidden="true">&nearr;</span>
                </a>
              </div>

              <button type="button" class="menu-toggle" id="mobile-menu-btn" aria-expanded="false" aria-controls="mobile-nav-drawer" aria-label="Open menu">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
            </div>
          </div>

          <div class="mobile-nav" id="mobile-nav-drawer">
            <div class="container">
              <nav class="mobile-nav-links" aria-label="Mobile navigation">
                <a href="index.html" class="${activeId === "home" ? "active" : ""}" data-kn="ಮುಖಪುಟ">Home</a>
                <a href="about.html" class="${activeId === "about" ? "active" : ""}" data-kn="ನಮ್ಮ ಬಗ್ಗೆ">About</a>
                <div>
                  <button type="button" class="mobile-dropdown-trigger ${isSolutionActive ? "active" : ""}" id="mobile-solutions-btn" aria-expanded="${isSolutionActive ? "true" : "false"}" aria-controls="mobile-solutions-list">
                    <span data-kn="ಪರಿಹಾರಗಳು (8 ಮಾಡ್ಯೂಲ್‌ಗಳು)">Solutions (8 Modules)</span>
                    <svg class="nav-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </button>
                  <div class="mobile-dropdown-list ${isSolutionActive ? "open" : ""}" id="mobile-solutions-list">
                    ${mobileModulesHtml}
                  </div>
                </div>
                <a href="services.html" class="${activeId === "services" ? "active" : ""}" data-kn="ಸೇವೆಗಳು">Services</a>
                <a href="contact.html" class="${activeId === "contact" ? "active" : ""}" data-kn="ಸಂಪರ್ಕಿಸಿ">Contact</a>
              </nav>
              <div class="mobile-nav-actions">
                <a class="btn-glass-link" href="${authHref}" data-kn="${authKn}">${authLabel}</a>
                <a class="btn-primary" href="contact.html" data-kn="ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ">Talk to us</a>
              </div>
            </div>
          </div>
        </header>
      `;

      // Desktop Solutions dropdown (click/tap, outside click, Escape)
      const ddWrap = document.getElementById("desktop-solutions-dd");
      const ddBtn = document.getElementById("solutions-dd-btn");
      const ddMenu = document.getElementById("solutions-dd-menu");
      const setDesktopOpen = (open) => {
        if (!ddBtn || !ddMenu) return;
        ddMenu.classList.toggle("open", open);
        ddBtn.setAttribute("aria-expanded", String(open));
      };
      if (ddBtn && ddMenu) {
        ddBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          setDesktopOpen(!ddMenu.classList.contains("open"));
        });
        document.addEventListener("click", (e) => {
          if (ddWrap && !ddWrap.contains(e.target)) {
            setDesktopOpen(false);
          }
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && ddMenu.classList.contains("open")) {
            setDesktopOpen(false);
            ddBtn.focus();
          }
        });
      }

      // Mobile drawer toggle
      const menuBtn = document.getElementById("mobile-menu-btn");
      const drawer = document.getElementById("mobile-nav-drawer");
      if (menuBtn && drawer) {
        menuBtn.addEventListener("click", () => {
          const isOpen = drawer.classList.toggle("open");
          menuBtn.setAttribute("aria-expanded", String(isOpen));
          menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && drawer.classList.contains("open")) {
            drawer.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open menu");
            menuBtn.focus();
          }
        });
      }

      // Mobile Solutions accordion (tap to open/close)
      const mobSolBtn = document.getElementById("mobile-solutions-btn");
      const mobSolList = document.getElementById("mobile-solutions-list");
      if (mobSolBtn && mobSolList) {
        mobSolBtn.addEventListener("click", () => {
          const isOpen = mobSolList.classList.toggle("open");
          mobSolBtn.setAttribute("aria-expanded", String(isOpen));
        });
      }

      mount.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          applyLanguage(btn.dataset.langBtn);
        });
      });

      if (document.readyState !== "loading") {
        applyLanguage(getLang());
      } else {
        document.addEventListener("DOMContentLoaded", () => applyLanguage(getLang()), { once: true });
      }
    },

    mountOtherSolutions(currentId) {
      const mount = document.getElementById("other-solutions");
      if (!mount) return;
      const cur = MODULES.find((m) => m.id === currentId);
      const others = MODULES.filter((m) => m.id !== currentId)
        .sort((a, b) => (cur && b.group === cur.group) - (cur && a.group === cur.group)
          || GROUPS.findIndex((g) => g.id === a.group) - GROUPS.findIndex((g) => g.id === b.group));

      const cardsHtml = others.map(
        (m) => `
          <a class="other-solution-card" href="${m.href}">
            <div class="other-solution-head">
              <span class="other-solution-icon" aria-hidden="true">${m.icon}</span>
              <span class="other-solution-badge" data-kn="${m.badgeKn}">${m.badge}</span>
            </div>
            <h3 data-kn="${m.kn}">${m.title}</h3>
            <p data-kn="${m.shortKn}">${m.short}</p>
            <span class="other-solution-arrow" data-kn="ತೆರೆಯಿರಿ &rarr;">Explore &rarr;</span>
          </a>
        `
      ).join("");

      mount.innerHTML = `
        <section class="section other-solutions-section" aria-labelledby="other-solutions-heading">
          <div class="container">
            <div class="section-header-block">
              <span class="section-eyebrow" data-kn="ಇತರ ಪರಿಹಾರಗಳು">Explore More</span>
              <h2 class="section-heading" id="other-solutions-heading" data-kn="ಇತರ ಕೃಷಿ ಮಾಡ್ಯೂಲ್‌ಗಳು">Other Solutions</h2>
              <p data-kn="ಇನ್ನೊಂದು ಮಾಡ್ಯೂಲ್ ಪುಟವನ್ನು ತೆರೆಯಲು ಕೆಳಗಿನ ಯಾವುದೇ ಕಾರ್ಡ್ ಕ್ಲಿಕ್ ಮಾಡಿ.">
                Click any card below to open the dedicated page for another module.
              </p>
            </div>
            <div class="other-solutions-grid">
              ${cardsHtml}
            </div>
          </div>
        </section>
      `;

      applyLanguage(getLang());
    },

    mountFooter() {
      const mount = document.getElementById("company-footer");
      if (!mount) return;

      const footerSolutionsHtml = GROUPS.flatMap((g) => inGroup(g.id)).map(
        (m) => `<a href="${m.href}" data-kn="${m.kn}">${m.title}</a>`
      ).join("");

      mount.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-brand-col">
                <a class="brand" href="index.html">
                  <span class="brand-mark" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                    </svg>
                  </span>
                  <span data-kn="ಮಲೆನಾಡು ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮ್ಸ್">Malnad Smart Farms</span>
                </a>
                <p data-kn="ಕರ್ನಾಟಕದ ಮಲೆನಾಡಿನಲ್ಲಿ ಆರಂಭವಾಗಿ, ಎಲ್ಲೆಡೆಯ ರೈತರಿಗಾಗಿ ಸರಳ ಮತ್ತು ಉಪಯುಕ್ತ ಕೃಷಿ ತಂತ್ರಜ್ಞಾನ. ಸಂಸ್ಥಾಪಕರು: ಉಮೇಶ ಟಿ.">
                  Started in Malnad, Karnataka — simple, practical farming tools built for farmers everywhere. Founded by Umesha T.
                </p>
              </div>

              <div class="footer-col">
                <h4 data-kn="ಕಂಪನಿ">Company</h4>
                <a href="index.html" data-kn="ಮುಖಪುಟ">Home</a>
                <a href="about.html" data-kn="ನಮ್ಮ ಬಗ್ಗೆ">About Us</a>
                <a href="services.html" data-kn="ಸೇವೆಗಳು">Services</a>
                <a href="contact.html" data-kn="ಸಂಪರ್ಕಿಸಿ">Contact Us</a>
                <a href="robotics-agri.html" data-kn="ರೋಬೋಟಿಕ್ಸ್ ಅವಲೋಕನ">Robotics Overview</a>
              </div>

              <div class="footer-col">
                <h4 data-kn="ನಮ್ಮ ಪರಿಹಾರಗಳು">Solutions</h4>
                ${footerSolutionsHtml}
              </div>

              <div class="footer-col">
                <h4 data-kn="ಡೆಮೋ ಪೋರ್ಟಲ್‌ಗಳು">Demo Portals</h4>
                <a href="portals/login-farming.html" data-kn="ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮಿಂಗ್ ಆ್ಯಪ್">Smart Farming App</a>
                <a href="portals/login-smartmeter.html" data-kn="ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಪೋರ್ಟಲ್">Smart Meter Portal</a>
                <a href="portals/login-dairy.html" data-kn="ಡೈರಿ ಫಾರ್ಮ್ ಪೋರ್ಟಲ್">Dairy Portal</a>
                <a href="portals/login-vertical.html" data-kn="ವರ್ಟಿಕಲ್ ಫಾರ್ಮ್ ಪೋರ್ಟಲ್">Vertical Portal</a>
                <a href="portals/login-robotics.html" data-kn="ರೋಬೋಟಿಕ್ಸ್ ಪೋರ್ಟಲ್">Robotics Portal</a>
              </div>
            </div>

            <div class="footer-legal">
              <span data-kn="ಮಲೆನಾಡಿನಲ್ಲಿ ಆರಂಭ · ಎಲ್ಲೆಡೆಯ ರೈತರಿಗಾಗಿ">Started in Malnad, Karnataka &middot; For farmers everywhere</span>
              <span>&copy; 2026 Malnad Smart Farms</span>
              <span data-kn="ಪೋರ್ಟಲ್‌ಗಳು ಸದ್ಯಕ್ಕೆ ಡೆಮೋ ಮಾತ್ರ">Portals are demo only</span>
            </div>
          </div>
        </footer>
      `;

      applyLanguage(getLang());
    }
  };
})();
