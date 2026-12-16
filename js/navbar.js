
// ================= NAVBAR OFFSET =================
// Keeps body padding & anchor scrolling in sync with the fixed navbar height
// (the navbar changes height across breakpoints).

const navbar = document.querySelector("header");
const root = document.documentElement;

function updateNavOffset() {
    if (!navbar) return;

    const bottom = Math.ceil(navbar.getBoundingClientRect().bottom);
    root.style.setProperty("--nav-bottom", `${bottom}px`);
    root.style.setProperty("--nav-offset", `${bottom + 14}px`);
}

updateNavOffset();
window.addEventListener("load", updateNavOffset);
window.addEventListener("resize", updateNavOffset);

if ("ResizeObserver" in window && navbar) {
    new ResizeObserver(updateNavOffset).observe(navbar);
}


// ================= NAVBAR ACTIVE LINK =================

// Select all navbar links
const navLinks = document.querySelectorAll("nav ul li a");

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

            // Find the matching navbar link
            const activeLink = document.querySelector(
                `nav ul li a[href="#${entry.target.id}"]`
            );

            // Add active class to the matching link
            if (activeLink) {
                activeLink.classList.add("active");
            }
        }

    });

}, {
    rootMargin: "-20% 0px -60% 0px"
});

// Observe all sections
sections.forEach((section) => {
    observer.observe(section);
});
