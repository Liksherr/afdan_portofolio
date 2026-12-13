
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Membuka dan menutup menu
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Menutup menu setelah memilih halaman
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// Animasi tampil per section saat discroll
const revealTargets = document.querySelectorAll(
    ".section-title, .about-card, .about-info, .contact-box, footer"
);

revealTargets.forEach(function (target, index) {
    target.classList.add("reveal");

    if (target.classList.contains("about-card")) {
        target.classList.add("reveal-left");
        target.classList.remove("reveal");
    }

    if (target.classList.contains("about-info")) {
        target.classList.add("reveal-right");
        target.classList.remove("reveal");
    }

    target.style.transitionDelay = `${(index % 2) * 0.12}s`;
});

const revealObserver = new IntersectionObserver(
    function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealTargets.forEach(function (target) {
    revealObserver.observe(target);
});
