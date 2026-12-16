// ================= MOTION & MICRO-INTERACTIONS =================
// Scroll reveal, animated stat counters, back-to-top button and copy-email chip.

(function () {
    "use strict";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    // ================= SCROLL REVEAL =================

    const revealSelectors = [
        "#about .about-intro",
        "#about .about-cp",
        "#about .about-profiles",
        "#about .about-achievements",
        "#about .about-extra",
        "#project-details .project-overview",
        "#project-details .project-motivation",
        "#project-details .project-action",
        "#project-details .project-technologies",
        "#project-details .project-objectives",
        "#project-details .project-features",
        "#more-projects .github-banner",
        "#contact .contact-panel"
    ];

    if (!reduceMotion && "IntersectionObserver" in window) {
        const revealEls = [];
        revealSelectors.forEach((selector) => {
            document.querySelectorAll(selector).forEach((el) => revealEls.push(el));
        });

        if (revealEls.length) {
            revealEls.forEach((el) => el.classList.add("reveal"));

            const revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

            revealEls.forEach((el) => revealObserver.observe(el));
        }
    }


    // ================= COUNT-UP SUMMARY STATS =================

    const summary = document.querySelector(".achievement-summary");

    if (summary && !reduceMotion && "IntersectionObserver" in window) {
        const counters = [...summary.querySelectorAll("strong")].map((el) => {
            const match = el.textContent.trim().match(/^(\d+)(.*)$/);
            return match ? { el, target: parseInt(match[1], 10), suffix: match[2] } : null;
        }).filter(Boolean);

        if (counters.length) {
            counters.forEach((c) => { c.el.textContent = "0" + c.suffix; });

            const counterObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const duration = 1600;
                    const start = performance.now();

                    const tick = (now) => {
                        const progress = Math.min((now - start) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        counters.forEach((c) => {
                            c.el.textContent = Math.round(c.target * eased) + c.suffix;
                        });
                        if (progress < 1) requestAnimationFrame(tick);
                    };

                    requestAnimationFrame(tick);
                    observer.disconnect();
                });
            }, { threshold: 0.4 });

            counterObserver.observe(summary);
        }
    }


    // ================= BACK TO TOP BUTTON =================

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {
        const toggleBackToTop = () => {
            backToTop.classList.toggle("show", window.scrollY > 600);
        };

        toggleBackToTop();
        window.addEventListener("scroll", toggleBackToTop, { passive: true });
        window.addEventListener("resize", toggleBackToTop);

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
        });
    }


    // ================= COPY EMAIL CHIP =================

    const copyBtn = document.querySelector(".email-copy");

    if (copyBtn) {
        const email = copyBtn.dataset.email;
        const badge = copyBtn.querySelector(".email-copy-badge");
        let resetTimer = null;

        const copyText = async (text) => {
            if (navigator.clipboard && window.isSecureContext) {
                try {
                    await navigator.clipboard.writeText(text);
                    return true;
                } catch (err) {
                    // Fall through to the legacy copy method below
                }
            }

            const helper = document.createElement("textarea");
            helper.value = text;
            helper.setAttribute("readonly", "");
            helper.style.position = "fixed";
            helper.style.opacity = "0";
            document.body.appendChild(helper);
            helper.select();
            const ok = document.execCommand("copy");
            helper.remove();

            if (!ok) throw new Error("Copy command was blocked");
            return true;
        };

        copyBtn.addEventListener("click", async () => {
            let copied = false;
            try {
                copied = await copyText(email);
            } catch (err) {
                copied = false;
            }

            clearTimeout(resetTimer);

            if (copied) {
                copyBtn.classList.add("copied");
                badge.textContent = "Copied ✓";
            } else {
                // Last-resort fallback: select the address so the user can press Ctrl+C
                const textEl = copyBtn.querySelector(".email-copy-text");
                const range = document.createRange();
                range.selectNodeContents(textEl);
                const selection = window.getSelection();
                selection.removeAllRanges();
                selection.addRange(range);
                badge.textContent = "Ctrl+C";
            }

            resetTimer = setTimeout(() => {
                copyBtn.classList.remove("copied");
                badge.textContent = "Copy";
            }, 2000);
        });
    }
})();
