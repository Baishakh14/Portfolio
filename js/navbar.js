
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
