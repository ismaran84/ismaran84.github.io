
// ==========================================
// SMARAN | CLOUD ENGINEERING PORTFOLIO
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("active");
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // SMOOTH SCROLLING

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (event) {
            const href = this.getAttribute("href");

            if (!href || href === "#") return;

            const target = document.getElementById(href.slice(1));

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // ACTIVE NAVIGATION ON SCROLL

    const sections = document.querySelectorAll("section[id]");
    const navigationItems = document.querySelectorAll(".nav-links a");

    function updateNavigation() {
        let currentSection = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.id;
            }
        });

        navigationItems.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentSection
            );
        });
    }

    window.addEventListener("scroll", updateNavigation, {
        passive: true
    });

    updateNavigation();

    // REDUCED MOTION ACCESSIBILITY

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // SCROLL REVEAL ANIMATIONS

    const revealElements = document.querySelectorAll(
        ".skill-card, .skill-category, .tech-card, " +
        ".project-card, .timeline-item, .experience-card, " +
        ".education-card, .stat-card, .contact-card, " +
        ".terminal-card, .section-header"
    );

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.translate = "0 0";
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08
            }
        );

        revealElements.forEach(element => {
            element.style.opacity = "0";
            element.style.translate = "0 25px";
            element.style.transition =
                "opacity 0.7s ease, translate 0.7s ease, " +
                "transform 0.35s ease, border-color 0.35s ease";

            revealObserver.observe(element);
        });
    }

    // TYPING TEXT ANIMATION

    const typingElement = document.querySelector(
        "#typing-text, .typing-text"
    );

    const roles = [
        "Cloud Engineer",
        "AWS Cloud Developer",
        "Cloud Infrastructure Engineer",
        "DevOps Enthusiast",
        "Cloud Solutions Builder"
    ];

    if (typingElement && !reducedMotion) {

        let roleIndex = 0;
        let characterIndex = 0;
        let isDeleting = false;

        function typeText() {
            const currentRole = roles[roleIndex];

            typingElement.textContent = currentRole.substring(
                0,
                characterIndex
            );

            let typingSpeed = isDeleting ? 45 : 90;

            if (!isDeleting &&
                characterIndex === currentRole.length) {

                isDeleting = true;
                typingSpeed = 1800;

            } else if (isDeleting && characterIndex === 0) {

                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typingSpeed = 400;

            } else {

                characterIndex += isDeleting ? -1 : 1;
            }

            setTimeout(typeText, typingSpeed);
        }

        typeText();
    }

    // ANIMATED STATISTICS COUNTERS

    const counters = document.querySelectorAll("[data-count]");

    function animateCounter(counter) {

        const target = Number(counter.dataset.count);

        if (!Number.isFinite(target)) return;

        const suffix = counter.dataset.suffix || "";
        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const value = Math.round(progress * target);

            counter.textContent = value + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }

        requestAnimationFrame(updateCounter);
    }

    if ("IntersectionObserver" in window && !reducedMotion) {

        const counterObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // PAGE SCROLL PROGRESS BAR

    const progressBar = document.createElement("div");

    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        width: 0%;
        background: linear-gradient(
            90deg,
            #38bdf8,
            #818cf8,
            #22d3ee
        );
        z-index: 9999;
        pointer-events: none;
    `;

    progressBar.setAttribute("aria-hidden", "true");

    document.body.appendChild(progressBar);

    function updateProgress() {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width =
            Math.min(100, Math.max(0, progress)) + "%";
    }

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    updateProgress();

    // BACK TO TOP BUTTON

    const backToTop = document.createElement("button");

    backToTop.textContent = "↑";
    backToTop.setAttribute("aria-label", "Back to top");

    backToTop.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        width: 48px;
        height: 48px;
        border-radius: 12px;
        border: 1px solid rgba(56,189,248,0.4);
        background: #101c33;
        color: #38bdf8;
        font-size: 24px;
        cursor: pointer;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s, visibility 0.3s;
        box-shadow: 0 0 20px rgba(56,189,248,0.15);
    `;

    document.body.appendChild(backToTop);

    function updateBackToTop() {

        const visible = window.scrollY > 500;

        backToTop.style.opacity = visible ? "1" : "0";

        backToTop.style.visibility =
            visible ? "visible" : "hidden";
    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });
    });

    updateBackToTop();

    // PROJECT CARD MOUSE GLOW

    if (!reducedMotion &&
        window.matchMedia("(pointer: fine)").matches) {

        document.querySelectorAll(".project-card").forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                card.style.background = `
                    radial-gradient(
                        circle at ${x}px ${y}px,
                        rgba(56,189,248,0.12),
                        transparent 65%
                    ),
                    #0c1326
                `;
            });

            card.addEventListener("mouseleave", () => {
                card.style.background = "";
            });
        });
    }

    // AUTOMATIC COPYRIGHT YEAR

    const yearElement = document.querySelector(
        "#year, #current-year"
    );

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // EXTERNAL LINK SECURITY

    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.relList.add("noopener", "noreferrer");
    });

    // DEVELOPER CONSOLE MESSAGE

    console.log(
        "%c SMARAN | CLOUD ENGINEERING ",
        "background:#0c1326;color:#38bdf8;" +
        "font-size:20px;font-weight:bold;padding:12px;"
    );

    console.log("Cloud Engineering Portfolio initialized.");
    console.log("System status: Operational");

});
