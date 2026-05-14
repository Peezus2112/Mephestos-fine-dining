// ==========================
// NAVBAR SCROLL EFFECT
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(0, 0, 0, 0.82)";
        navbar.style.padding = "18px 8%";

    } else {

        navbar.style.background = "rgba(0, 0, 0, 0.35)";
        navbar.style.padding = "24px 8%";

    }

});

// ==========================
// FADE-IN ANIMATIONS
// ==========================

const sections = document.querySelectorAll(
    ".about-section, .menu-card, .experience-content, .reservation-container"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach((section) => {

    section.classList.add("hidden");

    observer.observe(section);

});

// ==========================
// HERO IMAGE PARALLAX EFFECT
// ==========================

const heroImage = document.querySelector(".hero-video");

window.addEventListener("scroll", () => {

    const scrollPosition = window.pageYOffset;

    heroImage.style.transform =
        `scale(1.05) translateY(${scrollPosition * 0.15}px)`;

});

// ==========================
// MENU CARD HOVER GLOW
// ==========================

const cards = document.querySelectorAll(".menu-card");

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
            `radial-gradient(circle at ${x}px ${y}px,
            rgba(246,216,167,0.12),
            #121212 55%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#121212";

    });

});

// ==========================
// BUTTON CLICK EFFECT
// ==========================

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn"
);

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        button.style.transform = "scale(0.96)";

        setTimeout(() => {

            button.style.transform = "";

        }, 120);

    });

});// ==========================
// SCROLL PROGRESS BAR
// ==========================

const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const docHeight =
        document.body.scrollHeight - window.innerHeight;

    const scrollPercent =
        (scrollTop / docHeight) * 100;

    progressBar.style.width = `${scrollPercent}%`;

});

// ==========================
// CURSOR GLOW
// ==========================

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;

});

// ==========================
// FLOATING PARTICLES
// ==========================

const particlesContainer =
    document.querySelector(".particles-container");

for (let i = 0; i < 45; i++) {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = `${Math.random() * 100}%`;

    particle.style.animationDuration =
        `${8 + Math.random() * 14}s`;

    particle.style.animationDelay =
        `${Math.random() * 8}s`;

    particle.style.opacity = Math.random();

    particle.style.transform =
        `scale(${0.5 + Math.random()})`;

    particlesContainer.appendChild(particle);

}// ==========================
// 3D MENU CARD TILT EFFECT
// ==========================

cards.forEach((card) => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 18) * -1;
        const rotateY = (x - centerX) / 18;

        card.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "rotateX(0deg) rotateY(0deg) translateY(0px)";

    });

});// ==========================
// MOBILE MENU TOGGLE
// ==========================

const menuToggle =
    document.querySelector(".menu-toggle");

const navLinks =
    document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

    menuToggle.classList.toggle("active");

    navLinks.classList.toggle("active");

});

// CLOSE MENU WHEN LINK CLICKED

document.querySelectorAll(".nav-links a")
.forEach((link) => {

    link.addEventListener("click", () => {

        menuToggle.classList.remove("active");

        navLinks.classList.remove("active");

    });

});// ==========================
// CINEMATIC LOADER
// ==========================

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".loader");

    setTimeout(() => {

        loader.classList.add("hidden-loader");

    }, 2600);

});