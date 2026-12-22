const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

const revealElements = document.querySelectorAll(
    ".hero-content, .hero-image, .section-heading, .about-description, .product-card, .banner-container"
);

revealElements.forEach(element => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(element => revealObserver.observe(element));

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navItems.forEach(link => {
                link.classList.toggle("active-link", link.getAttribute("href") === "#" + entry.target.id);
            });
        }
    });
}, { threshold: 0.35 });

sections.forEach(section => sectionObserver.observe(section));

const promoMessages = [
    "STEP INTO STYLE.",
    "DISCOVER YOUR NEXT FAVORITE PAIR.",
    "COMFORT MEETS DESIGN.",
    "FIND YOUR PERFECT FIT."
];

const promoText = document.getElementById("promoText");
let promoIndex = 0;

function changePromo() {
    promoText.classList.add("fade-out");
    setTimeout(() => {
        promoIndex = (promoIndex + 1) % promoMessages.length;
        promoText.textContent = promoMessages[promoIndex];
        promoText.classList.remove("fade-out");
    }, 400);
}

if (promoText) {
    setInterval(changePromo, 3500);
}

const yearElement = document.getElementById("currentYear");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
