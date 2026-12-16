// ================= NAVBAR OFFSET =================
// Keeps body padding & anchor scrolling in sync with the fixed navbar height
// (the navbar changes height across breakpoints).

const navbar = document.querySelector("header");
const root = document.documentElement;

function updateNavOffset() {
    if (!navbar) return;

    // Measure the navbar in its full (unscrolled) state so the collapsed
    // hamburger doesn't shrink the reserved space while scrolling.
    const wasScrolled = navbar.classList.contains("scrolled");
    if (wasScrolled) navbar.classList.remove("scrolled");

    const bottom = Math.ceil(navbar.getBoundingClientRect().bottom);

    if (wasScrolled) navbar.classList.add("scrolled");

    root.style.setProperty("--nav-bottom", `${bottom}px`);
    root.style.setProperty("--nav-offset", `${bottom + 14}px`);
}

updateNavOffset();
window.addEventListener("load", updateNavOffset);
window.addEventListener("resize", updateNavOffset);


// ================= SCROLL COLLAPSE & HAMBURGER MENU =================

const navToggle = document.querySelector(".nav-toggle");
const scrollMenu = document.getElementById("scroll-menu");
const scrollMenuLinks = document.querySelectorAll(".scroll-menu-links a");

const SCROLL_SHOW = 10; // collapse as soon as scrolling starts
const SCROLL_HIDE = 3;  // restore full navbar right at the top

function setMenuOpen(open) {
    if (!navbar || !navToggle) return;

    navbar.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

function handleScroll() {
    if (!navbar) return;

    const y = window.scrollY || document.documentElement.scrollTop;
    const isScrolled = navbar.classList.contains("scrolled");

    if (!isScrolled && y > SCROLL_SHOW) {
        navbar.classList.add("scrolled");
        document.body.classList.add("nav-scrolled");
    } else if (isScrolled && y <= SCROLL_HIDE) {
        navbar.classList.remove("scrolled");
        document.body.classList.remove("nav-scrolled");
        setMenuOpen(false);
    }
}

handleScroll();
window.addEventListener("scroll", handleScroll, { passive: true });

// Toggle menu on hamburger click
if (navToggle) {
    navToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        setMenuOpen(!navbar.classList.contains("open"));
    });
}

// Close menu after choosing an option
scrollMenuLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
});

// Close menu when clicking outside the navbar
document.addEventListener("click", (event) => {
    if (!navbar || !navbar.classList.contains("open")) return;
    if (!navbar.contains(event.target)) setMenuOpen(false);
});

// Close menu with Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuOpen(false);
});


// ================= NAVBAR ACTIVE LINK =================

// Select all navbar links (full navbar + compact scroll menu)
const navLinks = document.querySelectorAll("nav ul li a, .scroll-menu-links a");

// Select all page sections
const sections = document.querySelectorAll("main section");

// Detect which section is currently visible
const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            // Remove active class from all links
            navLinks.forEach((link) => {
                link.classList.remove("active");
            });

            // Find the matching navbar links
            const selector = `nav ul li a[href="#${entry.target.id}"], .scroll-menu-links a[href="#${entry.target.id}"]`;
            const activeLinks = document.querySelectorAll(selector);

            // Add active class to the matching links
            activeLinks.forEach((link) => {
                link.classList.add("active");
            });
        }

    });

}, {
    rootMargin: "-20% 0px -60% 0px"
});

// Observe all sections
sections.forEach((section) => {
    observer.observe(section);
});


// ================= FOOTER YEAR =================

const footerYear = document.getElementById("footer-year");
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}
