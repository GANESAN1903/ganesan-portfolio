// ─── Tailwind config (must be set before Tailwind CDN runs) ──────────────────
window.tailwind = {
  config: {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          "on-secondary": "#2d3038", "surface-variant": "#343538",
          "outline": "#a48c80", "surface-dim": "#121316",
          "secondary": "#c4c6d0", "inverse-primary": "#9d4303",
          "on-tertiary-container": "#5f3612", "on-tertiary": "#4c2704",
          "surface-container-low": "#1b1b1f", "tertiary-fixed": "#ffdcc4",
          "error-container": "#93000a", "background": "#121316",
          "on-surface-variant": "#ddc1b4", "surface-bright": "#38393c",
          "secondary-fixed": "#e0e2ec", "secondary-container": "#43474f",
          "on-primary-fixed-variant": "#783100", "on-primary": "#341100",
          "on-error-container": "#ffdad6", "tertiary": "#f8ba8b",
          "surface-container-high": "#292a2d", "primary-fixed": "#ffdbcb",
          "surface-container-highest": "#343538", "surface": "#121316",
          "surface-container-lowest": "#0d0e11", "on-background": "#e3e2e6",
          "tertiary-container": "#da9f72", "error": "#ffb4ab",
          "outline-variant": "#564339", "on-secondary-fixed-variant": "#43474f",
          "on-primary-fixed": "#341100", "surface-container": "#1f1f23",
          "inverse-surface": "#e3e2e6", "primary-fixed-dim": "#ffb691",
          "on-error": "#690005", "on-secondary-container": "#b2b5be",
          "surface-tint": "#ffb691", "on-secondary-fixed": "#181c23",
          "primary-container": "#ff8d4d", "tertiary-fixed-dim": "#f8ba8b",
          "on-surface": "#e3e2e6", "inverse-on-surface": "#2f3034",
          "primary": "#ff8d4d", "on-tertiary-fixed": "#2f1400",
          "on-primary-container": "#341100", "on-tertiary-fixed-variant": "#673d18",
          "secondary-fixed-dim": "#c4c6d0"
        },
        borderRadius: {
          "DEFAULT": "0.125rem", "lg": "0.25rem",
          "xl": "0.5rem", "full": "0.75rem"
        },
        spacing: {
          "space-lg": "1.5rem", "space-xl": "2.5rem",
          "space-md": "1rem", "space-xs": "0.25rem",
          "margin": "1.5rem", "gutter": "1.5rem", "space-sm": "0.5rem"
        },
        fontFamily: {
          "body-md": ["Inter"], "title-sm": ["Space Grotesk"],
          "headline-lg": ["Space Grotesk"], "label-mono": ["JetBrains Mono", "Space Grotesk"],
          "body-sm": ["Inter"], "headline-md": ["Space Grotesk"],
          "body-lg": ["Inter"], "display-hero": ["Space Grotesk"],
          "label-mono-sm": ["JetBrains Mono"]
        }
      }
    }
  }
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
function esc(v) {
  return String(v)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// ─── Render: HERO ─────────────────────────────────────────────────────────────
function renderHero(d) {
  const mca = d.education[0];
  document.getElementById("hero-content").innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
      <!-- Left -->
      <div class="lg:col-span-7 flex flex-col items-start">
        <div class="flex items-center gap-space-md mb-space-lg">
          <div class="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-primary/40 bg-surface-container-high shadow-[0_0_24px_rgba(255,141,77,0.18)] shrink-0 flex items-center justify-center">
            <img src="/images/profile.jpg?v=2" alt="${esc(d.name)}" class="w-full h-full object-cover object-top" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"/>
            <span class="hidden w-full h-full items-center justify-center font-label-mono text-2xl font-bold text-primary bg-surface-container-high">GR</span>
          </div>
          <div class="flex flex-col items-start gap-space-xs">
            <h1 class="font-display-hero text-3xl sm:text-5xl lg:text-[52px] text-on-surface tracking-tight font-bold leading-[1.1]">
              ${esc(d.name)}
            </h1>
            <div class="flex items-center gap-space-xs flex-wrap">
              <span class="font-headline-md text-base sm:text-lg text-primary font-semibold">Full Stack Developer</span>
              <span class="text-outline font-label-mono px-space-xs">/</span>
              <span class="font-headline-md text-base sm:text-lg text-tertiary font-medium">Java Developer</span>
              <span class="text-outline font-label-mono px-space-xs">/</span>
              <span class="font-headline-md text-base sm:text-lg text-on-surface-variant font-normal">Web Developer</span>
            </div>
          </div>
        </div>

        <!-- Contact quick-links -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-space-sm w-full mb-space-xl">
          <a href="tel:${esc(d.phone)}"
             class="flex items-center gap-space-sm p-3 rounded-xl bg-surface-container border border-outline-variant/60 hover:border-primary/50 hover:bg-surface-container-high transition-all group">
            <span class="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 text-primary flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-lg">call</span>
            </span>
            <div>
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant block">PHONE</span>
              <span class="font-body-sm text-sm text-on-surface font-medium group-hover:text-primary transition-colors">${esc(d.phone)}</span>
            </div>
          </a>
          <a href="mailto:${esc(d.email)}"
             class="flex items-center gap-space-sm p-3 rounded-xl bg-surface-container border border-outline-variant/60 hover:border-primary/50 hover:bg-surface-container-high transition-all group">
            <span class="w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 text-primary flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-lg">mail</span>
            </span>
            <div class="min-w-0">
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant block">EMAIL</span>
              <span class="font-body-sm text-sm text-on-surface font-medium truncate block group-hover:text-primary transition-colors">${esc(d.email)}</span>
            </div>
          </a>
          <a href="${esc(d.linkedin)}" target="_blank" rel="noopener noreferrer"
             class="flex items-center gap-space-sm p-3 rounded-xl bg-surface-container border border-outline-variant/60 hover:border-primary/50 hover:bg-surface-container-high transition-all group">
            <span class="w-9 h-9 rounded-lg bg-tertiary-container/20 border border-tertiary/30 text-tertiary flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-lg">work</span>
            </span>
            <div class="min-w-0">
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant block">LINKEDIN</span>
              <span class="font-body-sm text-sm text-on-surface font-medium truncate block group-hover:text-primary transition-colors">linkedin.com/in/ganesan1903/</span>
            </div>
          </a>
          <a href="${esc(d.github)}" target="_blank" rel="noopener noreferrer"
             class="flex items-center gap-space-sm p-3 rounded-xl bg-surface-container border border-outline-variant/60 hover:border-primary/50 hover:bg-surface-container-high transition-all group">
            <span class="w-9 h-9 rounded-lg bg-tertiary-container/20 border border-tertiary/30 text-tertiary flex items-center justify-center shrink-0">
              <span class="material-symbols-outlined text-lg">code</span>
            </span>
            <div class="min-w-0">
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant block">GITHUB</span>
              <span class="font-body-sm text-sm text-on-surface font-medium truncate block group-hover:text-primary transition-colors">github.com/GANESAN1903</span>
            </div>
          </a>
        </div>

        <!-- CTA Buttons -->
        <div class="flex items-center gap-space-md flex-wrap">
          <a href="#projects"
             class="inline-flex items-center gap-space-xs px-space-lg py-3 rounded-xl bg-primary text-on-primary font-headline-md text-sm font-semibold shadow-md transition-all hover:bg-[#ff9d66] hover:shadow-[0_0_24px_rgba(255,141,77,0.4)]">
            <span>View Projects</span>
            <span class="material-symbols-outlined text-lg">arrow_downward</span>
          </a>
          <a href="mailto:${esc(d.email)}"
             class="inline-flex items-center gap-space-xs px-space-lg py-3 rounded-xl bg-surface-container-high border border-outline-variant text-on-surface font-headline-md text-sm font-semibold shadow-sm transition-all hover:bg-surface-bright hover:border-primary/40 hover:text-primary">
            <span>Contact Me</span>
            <span class="material-symbols-outlined text-lg">mail</span>
          </a>
          <a href="${esc(d.linkedin)}" target="_blank" rel="noopener noreferrer"
             class="inline-flex items-center justify-center p-3 rounded-xl bg-surface-container border border-outline-variant/60 text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-surface-container-high transition-colors"
             title="LinkedIn Profile">
            <span class="material-symbols-outlined text-xl">open_in_new</span>
          </a>
        </div>
      </div>

      <!-- Right: Telemetry card -->
      <div class="lg:col-span-5 w-full">
        <div class="w-full rounded-2xl bg-surface-container-lowest border border-outline-variant/80 shadow-2xl p-space-lg relative overflow-hidden group">
          <div class="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-surface-container-highest/30 pointer-events-none"></div>
          <!-- Terminal bar -->
          <div class="flex items-center justify-between pb-space-sm mb-space-md border-b border-surface-container-high">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-error/80"></div>
              <div class="w-3 h-3 rounded-full bg-tertiary/80"></div>
              <div class="w-3 h-3 rounded-full bg-primary"></div>
              <span class="font-label-mono-sm text-xs text-on-surface-variant ml-2">profile: ganesan-r</span>
            </div>
            <span class="px-space-xs py-0.5 rounded bg-primary/15 border border-primary/30 text-primary font-label-mono-sm text-[11px] font-semibold">MCA</span>
          </div>
          <!-- Metrics -->
          <div class="grid grid-cols-2 gap-space-sm mb-space-md">
            <div class="bg-surface-container-high/70 border border-outline-variant/50 rounded-lg p-space-md">
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant block mb-1">CURRENT ${esc(mca.scoreLabel)}</span>
              <div class="flex items-baseline gap-1">
                <span class="font-headline-lg text-3xl text-primary font-bold">${esc(mca.score)}</span>
              </div>
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant">MCA (${esc(mca.years)})</span>
            </div>
            <div class="bg-surface-container-high/70 border border-outline-variant/50 rounded-lg p-space-md">
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant block mb-1">PORTFOLIO</span>
              <span class="font-headline-md text-base text-tertiary font-bold block">${d.projects.length} Projects</span>
              <span class="font-label-mono-sm text-[11px] text-on-surface-variant">${d.internships.length} Internships • ${d.certifications.length} Certs</span>
            </div>
          </div>
          <!-- Stack snapshot -->
          <div class="bg-surface-container rounded-lg p-space-md font-label-mono text-xs text-on-surface-variant space-y-1.5 leading-relaxed border border-outline-variant/40">
            <div class="text-on-surface flex items-center gap-2">
              <span class="text-primary font-bold">&gt;</span>
              <span>${esc(mca.institution)}</span>
            </div>
            <div class="text-tertiary pl-3 flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span>JAVA • SpringBoot • MySQL • DBMS</span>
            </div>
            <div class="text-tertiary pl-3 flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span>HTML • CSS • JavaScript • BootStrap</span>
            </div>
            <div class="text-primary-fixed-dim pl-3 flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full bg-tertiary"></span>
              <span>C Programming</span>
            </div>
            <div class="text-on-surface-variant/70 pl-3">
              <span>MCA Student — Karpagam Academy, 2025–2027</span>
            </div>
          </div>
          <!-- Footnote -->
          <div class="mt-space-md pt-space-sm flex items-center justify-between text-on-surface-variant font-label-mono-sm text-xs border-t border-surface-container-high/60">
            <span class="flex items-center gap-1 text-primary">
              <span class="material-symbols-outlined text-sm text-primary">verified</span>
              Verified Academic Record
            </span>
            <span class="text-on-surface-variant font-label-mono">CGPA ${esc(mca.score)}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ─── Render: EDUCATION ───────────────────────────────────────────────────────
function renderEducation(education) {
  document.getElementById("education-list").innerHTML = education.map((item, i) => {
    const accent = i === 0
      ? "border-primary/30 hover:border-primary/60"
      : "border-outline-variant/60 hover:border-primary/40";
    const iconBg = i === 0
      ? "bg-primary/15 border-primary/30 text-primary"
      : "bg-surface-container-high border-outline-variant text-tertiary";
    const icon = item.scoreLabel === "CGPA" ? "school" : "menu_book";
    const badgeBg = item.scoreLabel === "CGPA"
      ? "bg-primary/15 border-primary/30 text-primary"
      : "bg-tertiary-container/20 border-tertiary/30 text-tertiary";
    return `
      <div class="p-space-lg rounded-xl bg-surface-container border ${accent} shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md transition-colors">
        <div class="flex items-start gap-space-md">
          <div class="w-12 h-12 rounded-xl ${iconBg} border flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-2xl">${icon}</span>
          </div>
          <div>
            <h3 class="font-headline-md text-lg sm:text-xl text-on-surface font-bold">${esc(item.course)}</h3>
            <p class="font-body-md text-sm sm:text-base text-on-surface-variant">${esc(item.institution)}</p>
          </div>
        </div>
        <div class="flex items-center gap-space-sm flex-wrap self-start md:self-auto">
          <span class="px-space-md py-1.5 rounded-lg bg-surface-container-high border border-outline-variant/60 font-label-mono text-xs text-on-surface">${esc(item.years)}</span>
          <span class="px-space-md py-1.5 rounded-lg ${badgeBg} border font-label-mono text-xs font-semibold">${esc(item.scoreLabel)}: ${esc(item.score)}</span>
        </div>
      </div>`;
  }).join("");
}

// ─── Render: PROJECTS ─────────────────────────────────────────────────────────
function renderProjects(projects) {
  document.getElementById("projects-list").innerHTML = projects.map((p) => {
    const isWide = !!p.github;
    const colSpan = isWide ? "lg:col-span-12 p-space-xl border-primary/30 hover:border-primary/60" : "lg:col-span-6 p-space-lg border-outline-variant/60 hover:border-primary/50";
    const githubBtn = p.github ? `
      <a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"
         class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-high border border-primary/30 text-primary font-label-mono text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors self-start md:self-auto">
        <span class="material-symbols-outlined text-base">code</span>
        <span>github.com/GANESAN1903</span>
        <span class="material-symbols-outlined text-sm">open_in_new</span>
      </a>` : "";
    return `
      <article class="project-card ${colSpan} flex flex-col justify-between rounded-xl bg-surface-container border shadow-md group hover:shadow-[0_8px_32px_rgba(255,141,77,0.15)] transition-all duration-300" data-year="${esc(p.year)}">
        <div>
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-sm">
            <span class="px-space-sm py-0.5 rounded bg-primary/15 border border-primary/30 text-primary font-label-mono-sm text-[11px] font-semibold self-start">${esc(p.date)}</span>
            ${githubBtn}
          </div>
          <h3 class="font-headline-md text-xl text-on-surface font-bold group-hover:text-primary transition-colors mb-space-xs">${esc(p.title)}</h3>
          <p class="font-body-md text-sm text-on-surface font-medium mb-space-sm">
            <span class="text-primary font-label-mono text-xs uppercase mr-1">Description:</span>${esc(p.description)}
          </p>
          <div class="p-space-md rounded-lg bg-surface-container-high border border-outline-variant/40 mb-space-md flex items-start gap-space-sm">
            <span class="material-symbols-outlined text-primary text-lg mt-0.5">check_circle</span>
            <p class="font-body-sm text-xs sm:text-sm text-on-surface">
              <strong class="font-label-mono text-xs text-tertiary uppercase block mb-0.5">Abstract</strong>
              ${esc(p.abstract)}
            </p>
          </div>
        </div>
      </article>`;
  }).join("");
}

// ─── Render: INTERNSHIPS ──────────────────────────────────────────────────────
function renderInternships(internships) {
  document.getElementById("internships-list").innerHTML = internships.map((item) => `
    <div class="p-space-xl rounded-xl bg-surface-container border border-outline-variant/60 shadow-md hover:border-primary/40 transition-colors relative overflow-hidden">
      <div class="flex flex-col lg:flex-row lg:items-start justify-between gap-space-md mb-space-lg">
        <div>
          <h3 class="font-headline-md text-xl sm:text-2xl text-on-surface font-bold">${esc(item.jobTitle)}</h3>
          <div class="flex items-center gap-space-sm text-on-surface-variant font-headline-md text-sm sm:text-base mt-1">
            <span class="text-primary font-medium">${esc(item.companyName)}</span>
          </div>
        </div>
        <div class="flex items-center gap-space-sm font-label-mono text-xs text-primary bg-surface-container-high border border-outline-variant/60 px-space-md py-1.5 rounded-lg self-start">
          <span class="material-symbols-outlined text-base">calendar_month</span>
          <span>${esc(item.dates)}</span>
        </div>
      </div>
      <div class="p-space-md rounded-lg bg-surface-container-high border border-outline-variant/40 flex items-start gap-space-sm">
        <span class="material-symbols-outlined text-primary text-lg mt-0.5">work_history</span>
        <p class="font-body-md text-sm sm:text-base text-on-surface-variant leading-relaxed">${esc(item.abstract)}</p>
      </div>
    </div>
  `).join("");
}

// ─── Render: CERTIFICATIONS ───────────────────────────────────────────────────
function renderCertifications(certs) {
  document.getElementById("certifications-list").innerHTML = certs.map((cert, i) => {
    const accent = i < 2 ? "bg-primary/15 border-primary/30 text-primary" : "bg-tertiary-container/20 border-tertiary/30 text-tertiary";
    return `
      <div class="p-space-lg rounded-xl bg-surface-container border border-outline-variant/60 shadow-sm flex items-start gap-space-md hover:border-primary/40 transition-colors">
        <div class="w-10 h-10 rounded-lg ${accent} border flex items-center justify-center shrink-0">
          <span class="material-symbols-outlined text-xl">verified</span>
        </div>
        <p class="font-headline-md text-base text-on-surface font-medium leading-snug pt-1">${esc(cert)}</p>
      </div>`;
  }).join("");
}

// ─── Render: TECHNICAL SKILLS (4-box grid like reference) ────────────────────
function renderTechnicalSkills(skills) {
  const groups = [
    {
      icon: "terminal", iconClass: "bg-primary/15 border-primary/30 text-primary",
      title: "Languages", foot: "Core Programming",
      items: skills.filter(s => ["JAVA","C Programming","JavaScript"].includes(s))
    },
    {
      icon: "hub", iconClass: "bg-surface-bright border-outline-variant text-tertiary",
      title: "Frontend", foot: "Web Development",
      items: skills.filter(s => ["HTML","CSS","BootStrap"].includes(s))
    },
    {
      icon: "database", iconClass: "bg-primary/15 border-primary/30 text-primary",
      title: "Database", foot: "Data & Persistence",
      items: skills.filter(s => ["MySQL","DBMS"].includes(s))
    },
    {
      icon: "build", iconClass: "bg-surface-bright border-outline-variant text-tertiary",
      title: "Frameworks", foot: "Backend Stack",
      items: skills.filter(s => ["SpringBoot"].includes(s))
    }
  ];
  document.getElementById("technical-skills-list").innerHTML = groups.map(g => `
    <div class="p-space-lg rounded-xl bg-surface-container border border-outline-variant/60 shadow-md flex flex-col justify-between hover:border-primary/40 transition-colors">
      <div>
        <div class="w-10 h-10 rounded-lg ${g.iconClass} border flex items-center justify-center mb-space-md">
          <span class="material-symbols-outlined text-2xl">${g.icon}</span>
        </div>
        <h3 class="font-headline-md text-lg text-on-surface font-semibold mb-space-xs">${g.title}</h3>
        <ul class="space-y-space-xs mt-space-sm">
          ${g.items.map(s => `
            <li class="flex items-center gap-space-xs text-on-surface font-body-sm text-xs sm:text-sm">
              <span class="w-1.5 h-1.5 rounded-full bg-primary"></span>
              <span>${esc(s)}</span>
            </li>`).join("")}
        </ul>
      </div>
      <div class="mt-space-lg pt-space-sm border-t border-surface-container-high">
        <span class="font-label-mono-sm text-xs text-primary font-medium">${g.foot}</span>
      </div>
    </div>
  `).join("");
}

// ─── Render: SOFT SKILLS ──────────────────────────────────────────────────────
function renderSoftSkills(skills) {
  const icons = ["sync_alt", "psychology", "groups", "schedule", "forum", "sentiment_satisfied"];
  document.getElementById("soft-skills-list").innerHTML = skills.map((skill, i) => `
    <div class="p-space-md rounded-xl bg-surface-container border border-outline-variant/60 flex items-center gap-space-sm hover:border-primary/40 transition-colors">
      <span class="w-8 h-8 rounded-lg ${i < 3 ? "bg-primary/15 text-primary" : "bg-tertiary-container/20 text-tertiary"} flex items-center justify-center shrink-0">
        <span class="material-symbols-outlined text-lg">${icons[i] || "star"}</span>
      </span>
      <span class="font-headline-md text-base text-on-surface font-medium">${esc(skill)}</span>
    </div>
  `).join("");
}

// ─── Interactive controls ─────────────────────────────────────────────────────
function bindControls() {
  // Mobile menu
  const btn  = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const icon = document.getElementById("mobile-menu-icon");
  if (btn && menu && icon) {
    btn.addEventListener("click", () => {
      const hidden = menu.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", String(!hidden));
      icon.textContent = hidden ? "menu" : "close";
    });
  }

  const navLinks = document.querySelectorAll("#desktop-nav a");
  function setActiveNav(id) {
    navLinks.forEach(l => {
      const active = l.getAttribute("href") === id;
      l.setAttribute("aria-current", active ? "page" : "false");
      if (active) {
        l.classList.add("bg-primary/10", "text-primary", "border", "border-primary/30", "font-medium");
        l.classList.remove("text-on-surface-variant");
      } else {
        l.classList.remove("bg-primary/10", "text-primary", "border", "border-primary/30", "font-medium");
        l.classList.add("text-on-surface-variant");
      }
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", function(e) {
      const id = this.getAttribute("href");
      if (id && id !== "#") {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveNav(id);
          if (menu && !menu.classList.contains("hidden")) {
            menu.classList.add("hidden");
            icon.textContent = "menu";
            if (btn) btn.setAttribute("aria-expanded", "false");
          }
        }
      }
    });
  });

  // Active nav on scroll
  const sections = Array.from(navLinks).map(l => document.querySelector(l.getAttribute("href"))).filter(Boolean);
  if (sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveNav("#" + entry.target.id);
        }
      });
    }, { rootMargin: "-25% 0px -60% 0px", threshold: 0 });
    sections.forEach(s => observer.observe(s));
  }

  // Project year filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach(b => {
        b.classList.toggle("bg-primary", b === btn);
        b.classList.toggle("text-on-primary", b === btn);
        b.classList.toggle("border-primary", b === btn);
      });
      document.querySelectorAll(".project-card").forEach(card => {
        const show = filter === "all" || card.dataset.year === filter;
        card.style.display = show ? "" : "none";
      });
    });
  });
}

// ─── Boot ─────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("/api/profile");
    if (!res.ok) throw new Error("Failed to load profile");
    const d = await res.json();

    renderHero(d);
    document.getElementById("objective-content").textContent = d.careerObjective;
    renderEducation(d.education);
    renderProjects(d.projects);
    renderInternships(d.internships);
    renderCertifications(d.certifications);
    renderTechnicalSkills(d.technicalSkills);
    renderSoftSkills(d.softSkills);
    bindControls();
  } catch (err) {
    console.error("Portfolio load error:", err);
  }
});
