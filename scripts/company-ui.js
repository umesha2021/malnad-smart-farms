(() => {
  const LANG_KEY = "msf_lang";
  const isLoggedIn = () => sessionStorage.getItem("verdant_logged_in") === "1";

  const appHref = (target, portal = "portals/login-farming.html") => {
    if (isLoggedIn()) return target;
    return `${portal}?next=${encodeURIComponent(target)}`;
  };

  const NAV_ITEMS = [
    { id: "home", label: "Home", kn: "ಮುಖಪುಟ", href: "index.html" },
    { id: "about", label: "About", kn: "ನಮ್ಮ ಬಗ್ಗೆ", href: "about.html" },
    { id: "smartmeter", label: "Smart Meter", kn: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್", href: "smart-meter.html" },
    { id: "dairy", label: "Dairy", kn: "ಡೈರಿ", href: "dairy-farm.html" },
    { id: "hydroponics", label: "Vertical", kn: "ವರ್ಟಿಕಲ್", href: "vertical-farm.html" },
    { id: "robotics", label: "Robotics", kn: "ರೋಬೋಟಿಕ್ಸ್", href: "robotics-agri.html" },
    { id: "services", label: "Services", kn: "ಸೇವೆಗಳು", href: "services.html" }
  ];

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

    mountNavbar(activeId, options = {}) {
      const mount = document.getElementById("company-navbar");
      if (!mount) return;
      const overlayClass = options.overlay ? "is-overlay" : "is-solid";

      const linksHtml = NAV_ITEMS.map(
        (item) => `<a href="${item.href}" class="${item.id === activeId ? "active" : ""}" data-kn="${item.kn}">${item.label}</a>`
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

            <nav class="nav-pill-group" aria-label="Main navigation">${linksHtml}</nav>

            <div class="nav-controls">
              <div class="lang-toggle" role="group" aria-label="Language switch">
                <button type="button" class="lang-btn lang-btn-kn" data-lang-btn="kn" aria-pressed="false">ಕನ್ನಡ</button>
                <button type="button" class="lang-btn" data-lang-btn="en" aria-pressed="true">EN</button>
              </div>

              <div class="nav-cta-desktop">
                <a class="btn-glass-link" href="${authHref}" data-kn="${authKn}">${authLabel}</a>
                <a class="btn-lime-cta" href="contact.html">
                  <span data-kn="ಸಂಪರ್ಕಿಸಿ">Contact Us</span>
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
              <nav class="mobile-nav-links" aria-label="Mobile navigation">${linksHtml}</nav>
              <div class="mobile-nav-actions">
                <a class="btn-glass-link" href="${authHref}" data-kn="${authKn}">${authLabel}</a>
                <a class="btn-primary" href="contact.html" data-kn="ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ">Talk to us</a>
              </div>
            </div>
          </div>
        </header>
      `;

      const menuBtn = document.getElementById("mobile-menu-btn");
      const drawer = document.getElementById("mobile-nav-drawer");
      if (menuBtn && drawer) {
        menuBtn.addEventListener("click", () => {
          const isOpen = drawer.classList.toggle("open");
          menuBtn.setAttribute("aria-expanded", String(isOpen));
          menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
        });
      }

      mount.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          applyLanguage(btn.dataset.langBtn);
        });
      });

      // Defer slightly so page body elements exist if mountFooter runs right after
      if (document.readyState !== "loading") {
        applyLanguage(getLang());
      } else {
        document.addEventListener("DOMContentLoaded", () => applyLanguage(getLang()), { once: true });
      }
    },

    mountFooter() {
      const mount = document.getElementById("company-footer");
      if (!mount) return;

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
              </div>

              <div class="footer-col">
                <h4 data-kn="ನಮ್ಮ ಪರಿಹಾರಗಳು">Solutions</h4>
                <a href="smart-meter.html" data-kn="ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಮತ್ತು ಪಂಪ್">Smart Meter &amp; Pumps</a>
                <a href="dairy-farm.html" data-kn="ಡೈರಿ ಫಾರ್ಮ್">Dairy Farm</a>
                <a href="vertical-farm.html" data-kn="ವರ್ಟಿಕಲ್ ಮತ್ತು ಪಾಲಿಹೌಸ್">Vertical &amp; Polyhouse</a>
                <a href="robotics-agri.html" data-kn="ಕೃಷಿ ರೋಬೋಟಿಕ್ಸ್">Robotics in Agri</a>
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
