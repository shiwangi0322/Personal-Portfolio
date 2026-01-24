document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // 1. Sticky Header on Scroll
    // ===============================
    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {
        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 50);
    });


    // ===============================
    // 2. Active Navbar Link (Multi-page)
    // ===============================
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        if (link.pathname === window.location.pathname) {
            link.classList.add("active");
        }
    });


    // ===============================
    // 3. Smooth Scroll (Same-page anchors)
    // ===============================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });


    // ===============================
    // 4. Fade-in Animation on Scroll
    // ===============================
    const revealElements = document.querySelectorAll(
        ".about-card, .skill-card, .project-card-modern, .contact-left, .contact-right"
    );

    if (revealElements.length) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                    }
                });
            },
            { threshold: 0.15 }
        );

        revealElements.forEach(el => revealObserver.observe(el));
    }


    // ===============================
    // 5. Subtle Hover Pulse
    // ===============================
    const hoverPulse = document.querySelectorAll(
        ".skill-card, .project-card-modern, .btn, .send-btn"
    );

    hoverPulse.forEach(item => {
        item.addEventListener("mouseenter", () => item.classList.add("pulse"));
        item.addEventListener("mouseleave", () => item.classList.remove("pulse"));
    });


    // ===============================
    // 6. Contact Form Validation
    // ===============================
    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", e => {
            e.preventDefault();

            const inputs = contactForm.querySelectorAll("input, textarea");
            const valid = [...inputs].every(input =>
                !input.hasAttribute("required") || input.value.trim()
            );

            if (!valid) {
                alert("⚠️ Please fill in all required fields");
                return;
            }

            alert("✅ Message sent successfully!");
            contactForm.reset();
        });
    }

});
