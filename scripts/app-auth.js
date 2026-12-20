/* Malnad Smart Farms — shared helpers for app-welcome, app-signin, app-signup
 * Shares localStorage "msf_lang" with company-ui.js & agri-data.js.
 * Demo auth only — no backend, no real accounts.
 */
(() => {
  const LANG_KEY = "msf_lang";
  const REMEMBER_EMAIL_KEY = "msf_remember_email";
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
      if (!Object.prototype.hasOwnProperty.call(el.dataset, "enOriginal")) {
        el.dataset.enOriginal = el.textContent;
      }
      el.textContent = safeLang === "kn" ? el.dataset.kn : el.dataset.enOriginal;
    });

    document.querySelectorAll("[data-kn-placeholder]").forEach((el) => {
      if (!Object.prototype.hasOwnProperty.call(el.dataset, "enPlaceholder")) {
        el.dataset.enPlaceholder = el.getAttribute("placeholder") || "";
      }
      el.setAttribute(
        "placeholder",
        safeLang === "kn" ? el.dataset.knPlaceholder : el.dataset.enPlaceholder
      );
    });

    document.querySelectorAll("[data-kn-aria-label]").forEach((el) => {
      if (!Object.prototype.hasOwnProperty.call(el.dataset, "enAriaLabel")) {
        el.dataset.enAriaLabel = el.getAttribute("aria-label") || "";
      }
      el.setAttribute(
        "aria-label",
        safeLang === "kn" ? el.dataset.knAriaLabel : el.dataset.enAriaLabel
      );
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.dataset.langBtn === safeLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const pageTitleKn = document.body.dataset.titleKn;
    if (pageTitleKn) {
      if (!document.body.dataset.titleEn) {
        document.body.dataset.titleEn = document.title;
      }
      document.title = safeLang === "kn" ? pageTitleKn : document.body.dataset.titleEn;
    }

    window.dispatchEvent(new CustomEvent("msf:langchange", { detail: { lang: safeLang } }));
  };

  const getSafeNextUrl = (fallback = "app/modules.html") => {
    const raw = new URLSearchParams(window.location.search).get("next") || "";
    const clean = raw.trim();
    if (!clean) return fallback;
    const lower = clean.toLowerCase();
    if (
      lower.startsWith("http:") ||
      lower.startsWith("https:") ||
      lower.startsWith("javascript:") ||
      lower.startsWith("data:") ||
      clean.startsWith("//")
    ) {
      return fallback;
    }
    return clean;
  };

  const nameFromEmail = (email) => {
    const local = String(email || "").split("@")[0] || "";
    const cleaned = local
      .replace(/[._-]+/g, " ")
      .trim()
      .replace(/\b\w/g, (ch) => ch.toUpperCase());
    return cleaned || "Grower";
  };

  const getRememberedEmail = () => {
    try {
      return localStorage.getItem(REMEMBER_EMAIL_KEY) || "";
    } catch {
      return "";
    }
  };

  const setRememberedEmail = (email) => {
    try {
      if (email) {
        localStorage.setItem(REMEMBER_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBER_EMAIL_KEY);
      }
    } catch {
      // ignore storage errors
    }
  };

  const openAppSession = (displayName, email, targetUrl) => {
    sessionStorage.setItem("verdant_logged_in", "1");
    sessionStorage.setItem("verdant_user_name", displayName);
    sessionStorage.setItem("verdant_user_email", email);
    sessionStorage.setItem("msf_module", "all");
    window.location.href = targetUrl || getSafeNextUrl("app/modules.html");
  };

  const bindPasswordEye = (inputId, buttonId) => {
    const input = document.getElementById(inputId);
    const btn = document.getElementById(buttonId);
    if (!input || !btn) return;
    const openIcon = btn.querySelector("[data-eye-open]");
    const closedIcon = btn.querySelector("[data-eye-closed]");

    btn.addEventListener("click", () => {
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      if (openIcon) openIcon.hidden = !showing;
      if (closedIcon) closedIcon.hidden = showing;
      const isKn = getLang() === "kn";
      btn.setAttribute(
        "aria-label",
        showing
          ? (isKn ? "ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ" : "Show password")
          : (isKn ? "ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ" : "Hide password")
      );
      btn.setAttribute("aria-pressed", String(!showing));
    });
  };

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
    });
    applyLanguage(getLang());
  });

  window.MsfAppAuth = {
    EMAIL_RE,
    getLang,
    setLang: applyLanguage,
    getSafeNextUrl,
    nameFromEmail,
    getRememberedEmail,
    setRememberedEmail,
    openAppSession,
    bindPasswordEye
  };
})();
