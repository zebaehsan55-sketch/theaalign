
// =====================================
// THE AALIGN — JAVASCRIPT
// =====================================


// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navbar nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        navigation.classList.toggle("show");

        const isOpen = navigation.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

}


// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navigation) {
            navigation.classList.remove("show");
        }

        if (menuToggle) {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

});


// HEADER, PROGRESS, DEPTH

const navbar = document.querySelector(".navbar");
const progress = document.createElement("div");
progress.className = "scroll-progress";
document.body.appendChild(progress);

const spotlight = document.createElement("div");
spotlight.className = "spotlight";
document.body.appendChild(spotlight);

window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (navbar) {
        navbar.classList.toggle("scrolled", scrolled > 12);
    }

    progress.style.width = max > 0 ? `${(scrolled / max) * 100}%` : "0";
}, { passive: true });

window.addEventListener("pointermove", (event) => {
    spotlight.style.left = `${event.clientX}px`;
    spotlight.style.top = `${event.clientY}px`;
}, { passive: true });


// 3D STAGE FOLLOWS THE CURSOR

const stageInner = document.querySelector(".stage-inner");

if (stageInner) {
    const stage = stageInner.parentElement;

    stage.addEventListener("pointermove", (event) => {
        const bounds = stage.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        stageInner.style.transform =
            `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
    });

    stage.addEventListener("pointerleave", () => {
        stageInner.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
}


// CARD TILT

document.querySelectorAll(
    ".service-card, .detail-card, .value-card, .project-card, .team-page-card, .contact-card, .home-portrait, .inner-highlight"
).forEach((card) => {
    card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.transform =
            `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener("pointerleave", () => {
        card.style.transform = "";
    });
});


// REVEAL SECTIONS WHEN SCROLLING

const revealElements = document.querySelectorAll(
    ".inner-section h2, .inner-section .section-label, .service-card, .detail-card, .value-card, .project-card, .team-page-card, .home-portrait, .inner-highlight, .inner-two-column > div, .inner-cta h2"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    revealElements.forEach((element, index) => {
        element.classList.add("reveal");
        element.style.transitionDelay = `${(index % 4) * 70}ms`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    revealElements.forEach((element) => observer.observe(element));
}


// UPDATE FOOTER YEAR AUTOMATICALLY

const copyrightText = document.querySelector(".footer-bottom p");

if (copyrightText) {

    copyrightText.textContent =
        `© ${new Date().getFullYear()} The Aalign. All Rights Reserved.`;

}


// PREVENT EMPTY LINKS FROM JUMPING TO TOP

document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {
        event.preventDefault();
    });

});


// CONSOLE MESSAGE

console.log(
    "%cWelcome to The Aalign.",
    "color: #B8894B; font-size: 20px; font-weight: bold;"
);

console.log(
    "Where Vision Meets Strategy."
);
