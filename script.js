
/* =========================================
   RAJASHRI MALI — SOFTWARE ENGINEER PORTFOLIO
   Dynamic Rendering
========================================= */

const $ = (id) => document.getElementById(id);
const p = portfolio;


/* -----------------------------------------
   DOM HELPERS
----------------------------------------- */

function el(tag, text, parent, className = "") {
    const element = document.createElement(tag);

    if (text !== undefined && text !== null) {
        element.textContent = text;
    }

    if (className) {
        element.className = className;
    }

    if (parent) {
        parent.appendChild(element);
    }

    return element;
}

function clear(element) {
    if (element) element.replaceChildren();
}

function externalLink(parent, label, url) {
    if (!url) return;

    const link = el("a", label, parent);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    return link;
}


/* -----------------------------------------
   BASIC PROFILE
----------------------------------------- */

function renderProfile() {
    if ($("name")) {
        $("name").textContent = p.name || "Rajashri Savata Mali";
    }

    if ($("role")) {
        $("role").textContent = "Software Engineer";
    }
}


/* -----------------------------------------
   SOCIAL LINKS
----------------------------------------- */

function renderLinks() {
    const container = $("links");

    if (!container) return;

    clear(container);

    Object.entries(p.links || {}).forEach(([label, url]) => {
        externalLink(container, label, url);
    });
}


/* -----------------------------------------
   QUICK FACTS
----------------------------------------- */

function renderFacts() {
    const container = $("facts");

    if (!container) return;

    clear(container);

    (p.facts || []).forEach(([big, small]) => {
        const fact = el("div", "", container);

        el("strong", big, fact);
        el("span", small, fact);
    });
}


/* -----------------------------------------
   PROJECT CARDS
----------------------------------------- */

function renderProjects() {
    const container = $("projects-grid");

    if (!container) return;

    clear(container);

    // Show all projects in the Software Engineer portfolio
    const projects = p.projects || [];

    if (!projects.length) {
        el("p", "Projects coming soon.", container);
        return;
    }

    projects.forEach(project => {
        const card = el("article", "", container, "project-card");

        el("h3", project.title, card);
        el("p", project.description, card);

        // Technology tags
        if (project.tech && project.tech.length) {
            const tags = el("div", "", card, "tags");

            project.tech.forEach(technology => {
                el("span", technology, tags);
            });
        }

        // Project links
        if (project.code || project.demo) {
            const actions = el("div", "", card, "project-actions");

            if (project.code) {
                externalLink(actions, "GitHub ↗", project.code);
            }

            if (project.demo) {
                externalLink(actions, "Live Demo ↗", project.demo);
            }
        }
    });
}


/* -----------------------------------------
   SKILLS
----------------------------------------- */

function renderSkills() {
    const container = $("skills-grid");

    if (!container) return;

    clear(container);

    // Software Engineer skill categories
    const skillGroups =
        p.views?.software?.skills ||
        Object.keys(p.skills || {});

    skillGroups.forEach(group => {
        const skills = p.skills?.[group];

        if (!skills || !skills.length) return;

        const card = el("article", "", container, "skill-card");

        el("h3", group, card);
        el("p", skills.join(" · "), card);
    });
}


/* -----------------------------------------
   EDUCATION
----------------------------------------- */

function renderEducation() {
    const container = $("education-grid");

    if (!container) return;

    clear(container);

    (p.education || []).forEach(([title, detail]) => {
        const card = el("article", "", container, "education-card");

        el("h3", title, card);
        el("p", detail, card);
    });
}


/* -----------------------------------------
   ACHIEVEMENTS & CERTIFICATIONS
----------------------------------------- */

function renderAchievements() {
    const container = $("achievements");

    if (!container) return;

    clear(container);

    (p.achievements || []).forEach(achievement => {
        el("li", achievement, container);
    });
}


/* -----------------------------------------
   CONTACT INFORMATION
----------------------------------------- */

function renderContact() {
    const emailButton = $("email");

    if (emailButton && p.email) {
        emailButton.href =
            `mailto:${p.email}?subject=${encodeURIComponent("Let's Connect")}`;

        emailButton.removeAttribute("target");
    }

    if ($("address")) {
        $("address").textContent =
            p.location || "Pandharpur, Maharashtra, India";
    }
}


function setupAnimations() {
    const animatedElements = document.querySelectorAll(`
        .hero h1,
        .hero h2,
        .hero p,
        .hero a,
        .hero .terminal,
        section > h2,
        .project-card,
        .skill-card,
        .education-card,
        #facts > div,
        #achievements li
    `);

    // Respect accessibility preferences
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
        animatedElements.forEach(element => {
            element.classList.add("reveal", "is-visible");
        });
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    animatedElements.forEach((element, index) => {
        element.classList.add("reveal");

        // Stagger cards for a smoother appearance
        const parent = element.parentElement;
        const siblings = parent
            ? [...parent.children].filter(child =>
                child.matches(
                    ".project-card, .skill-card, .education-card, #facts > div, #achievements li"
                )
            )
            : [];

        const position = siblings.indexOf(element);
        const delay = position >= 0
            ? (position % 5) * 100
            : 0;

        element.style.setProperty(
            "--reveal-delay",
            `${delay}ms`
        );

        observer.observe(element);
    });
}


/* -----------------------------------------
   CONTINUOUS BACKGROUND ANIMATION
----------------------------------------- */

function setupContinuousAnimation() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    // Prevent duplicate animation layers
    if (document.querySelector(".ambient-effects")) return;

    const background = el("div", "", document.body, "ambient-effects");
    background.setAttribute("aria-hidden", "true");

    // Floating glowing orbs
    for (let i = 0; i < 3; i++) {
        const orb = el("div", "", background, `glow-orb orb-${i + 1}`);
    }

    // Floating particles
    const particles = 32;

    for (let i = 0; i < particles; i++) {
        const particle = el("span", "", background, "particle");

        particle.style.setProperty("--x", `${Math.random() * 100}%`);
        particle.style.setProperty("--duration", `${12 + Math.random() * 18}s`);
        particle.style.setProperty("--delay", `${-Math.random() * 25}s`);
        particle.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    }

    // Mouse-following glow
    const cursorGlow = el("div", "", background, "cursor-glow");

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        let mouseX = -500;
        let mouseY = -500;
        let ticking = false;

        document.addEventListener("pointermove", (event) => {
            mouseX = event.clientX;
            mouseY = event.clientY;

            if (!ticking) {
                requestAnimationFrame(() => {
                    cursorGlow.style.transform =
                        `translate3d(${mouseX - 150}px, ${mouseY - 150}px, 0)`;

                    ticking = false;
                });

                ticking = true;
            }
        });
    }
}


/* -----------------------------------------
   FLOATING TERMINAL EFFECT
----------------------------------------- */

function setupFloatingElements() {
    const terminal = document.querySelector(".hero .terminal");

    if (terminal) {
        terminal.classList.add("floating-terminal");
    }
}


/* -----------------------------------------
   INITIALIZE PORTFOLIO
----------------------------------------- */

function initializePortfolio() {
    renderProfile();
    renderLinks();
    renderFacts();
    renderProjects();
    renderSkills();
    renderEducation();
    renderAchievements();
    renderContact();

    setupAnimations();
    setupContinuousAnimation();
    setupFloatingElements();
}




/* -----------------------------------------
   INITIALIZE PORTFOLIO
----------------------------------------- */

function initializePortfolio() {
    renderProfile();
    renderLinks();
    renderFacts();
    renderProjects();
    renderSkills();
    renderEducation();
    renderAchievements();
    renderContact();
}


// Start application
initializePortfolio();
