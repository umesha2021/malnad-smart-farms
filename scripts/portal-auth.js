(() => {
  const PORTALS = {
    farming: {
      brand: "Malnad Smart Farms App",
      badge: "Smart Farming App",
      eyebrow: "Bilingual Crop & IoT Guides",
      title: "Cultivate smarter.<br />Harvest with clarity.",
      desc: "Explore 81+ English & Kannada crop guides, Land Registry, intercrop & beekeeping planners for farmers everywhere.",
      backHref: "../index.html",
      backLabel: "← Main Site",
      nextDefault: "../app/farming.html",
      img: "../assets/hero-farm.jpg",
      kpis: [
        { label: "Crop Guides", val: "81+", sub: "English & Kannada" },
        { label: "Access Mode", val: "Demo", sub: "No real accounts yet" }
      ],
      btnLabel: "Open Smart Farming Demo"
    },
    smartmeter: {
      brand: "Malnad Smart Farms App",
      badge: "Smart Meter Portal",
      eyebrow: "LoRa & Pump Monitoring",
      title: "Meter every watt.<br />Save every drop.",
      desc: "Preview solar pump metering, borewell dry-run alerts, and LoRa paddy water sensor concepts.",
      backHref: "../smart-meter.html",
      backLabel: "← Smart Meter Site",
      nextDefault: "../app/smart-meter.html",
      img: "../assets/smart-meter.jpg",
      kpis: [
        { label: "Radio Band", val: "866 MHz", sub: "LoRa / Sub-GHz design" },
        { label: "Access Mode", val: "Demo", sub: "No real accounts yet" }
      ],
      btnLabel: "Open Smart Meter Demo"
    },
    dairy: {
      brand: "Malnad Smart Farms App",
      badge: "Dairy Farm Portal",
      eyebrow: "A2 Indigenous & Commercial Herd",
      title: "From our farmers<br />to pure A2 dairy.",
      desc: "Preview herd records for Malnad Gidda, Gir, HF Cross & Murrah buffalo, Fat/SNF & CO-4 fodder.",
      backHref: "../dairy-farm.html",
      backLabel: "← Dairy Farm Site",
      nextDefault: "../app/dairy.html",
      img: "../assets/dairy-farm.jpg",
      kpis: [
        { label: "Breeds", val: "A2 & Dairy", sub: "Local & mixed herds" },
        { label: "Access Mode", val: "Demo", sub: "No real accounts yet" }
      ],
      btnLabel: "Open Dairy Demo"
    },
    vertical: {
      brand: "Malnad Smart Farms App",
      badge: "Vertical & Polyhouse",
      eyebrow: "NFT Hydroponics & UV Polyhouse",
      title: "Soil-less planning.<br />Clear climate checks.",
      desc: "Preview EC (mS/cm), PPM, pH, chiller temperature, and polyhouse VPD planning tools.",
      backHref: "../vertical-farm.html",
      backLabel: "← Vertical Farm Site",
      nextDefault: "../app/hydroponics.html",
      img: "../assets/vertical-hydroponics.jpg",
      kpis: [
        { label: "Systems", val: "NFT + UV", sub: "Hydro & polyhouse" },
        { label: "Access Mode", val: "Demo", sub: "No real accounts yet" }
      ],
      btnLabel: "Open Vertical Demo"
    },
    robotics: {
      brand: "Malnad Smart Farms App",
      badge: "Robotics Fleet Portal",
      eyebrow: "TVSD Transplanter • Target 2 Sep 2027",
      title: "Compact machines.<br />Built for every farm.",
      desc: "Preview field robotics concepts. Any speed or coverage numbers shown are computer simulation only.",
      backHref: "../robotics-agri.html",
      backLabel: "← Robotics Site",
      nextDefault: "../app/robotics.html",
      img: "../assets/agri-robotics.jpg",
      kpis: [
        { label: "TVSD Target", val: "Sep 2027", sub: "2 September 2027" },
        { label: "Metrics", val: "Simulation", sub: "Computer simulation" }
      ],
      btnLabel: "Open Robotics Demo"
    }
  };

  window.mountModulePortal = (portalKey) => {
    const cfg = PORTALS[portalKey] || PORTALS.farming;
    const rawNext = new URLSearchParams(window.location.search).get("next") || "";
    const safeNext = rawNext && !rawNext.startsWith("http:") && !rawNext.startsWith("https:") && !rawNext.startsWith("//")
      ? `../${rawNext.replace(/^\/+/, "")}`
      : cfg.nextDefault;

    document.title = `${cfg.brand} — ${cfg.badge} Demo Login`;
    document.getElementById("portal-root").innerHTML = `
      <main class="auth-shell">
        <section class="brand-panel" style="background: linear-gradient(160deg, rgba(9,38,29,0.9), rgba(15,61,46,0.84)), url('${cfg.img}') center / cover no-repeat;">
          <a class="brand-badge" href="${cfg.backHref}" style="color: #fff; text-decoration: none;">
            <div class="brand-logo" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#09261d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
            <span>${cfg.brand}</span>
          </a>

          <div class="hero-copy">
            <div class="hero-eyebrow"><span class="dot"></span>${cfg.eyebrow}</div>
            <h1>${cfg.title}</h1>
            <p>${cfg.desc}</p>
          </div>

          <div class="field-metrics">
            ${cfg.kpis.map((k) => `
              <div class="metric-card">
                <div class="metric-label"><span>${k.label}</span></div>
                <div class="metric-value">${k.val}</div>
                <div class="metric-sub">${k.sub}</div>
              </div>
            `).join("")}
          </div>
        </section>

        <section class="form-panel">
          <div class="form-container">
            <div class="form-topbar">
              <span class="portal-tag">${cfg.badge}</span>
              <a href="${cfg.backHref}" class="portal-tag" style="text-decoration: none;">${cfg.backLabel}</a>
            </div>

            <div class="form-header">
              <h2>Sign in to ${cfg.badge}</h2>
              <p>Enter any email and a 6+ character password to preview this workspace.</p>
            </div>

            <p class="demo-note" role="note">Demo login, no real accounts yet.</p>

            <form id="portal-form" novalidate>
              <div class="form-group">
                <div class="label-row"><label for="p-email">Email address</label></div>
                <input class="p-input" type="email" id="p-email" placeholder="you@example.com" autocomplete="email" required />
              </div>

              <div class="form-group">
                <div class="label-row"><label for="p-pass">Password</label></div>
                <input class="p-input" type="password" id="p-pass" placeholder="Min 6 characters (demo only)" autocomplete="current-password" required />
              </div>

              <p id="p-err" class="err-msg" role="alert"></p>

              <button type="submit" class="submit-btn">${cfg.btnLabel} &rarr;</button>
            </form>
          </div>
        </section>
      </main>
    `;

    const enterModule = (name, email) => {
      sessionStorage.setItem("verdant_logged_in", "1");
      sessionStorage.setItem("verdant_user_name", name);
      sessionStorage.setItem("verdant_user_email", email);
      sessionStorage.setItem("msf_module", PORTALS[portalKey] ? portalKey : "farming");
      window.location.href = safeNext;
    };

    document.getElementById("portal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("p-email").value.trim();
      const pass = document.getElementById("p-pass").value;
      const err = document.getElementById("p-err");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || pass.length < 6) {
        err.textContent = "Please enter a valid email and at least a 6-character password.";
        return;
      }
      const name = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      enterModule(name || "Demo Grower", email);
    });
  };
})();
