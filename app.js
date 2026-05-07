// ================= BACK TO TOP BUTTON =================
const toTop = document.querySelector(".back-top");

if (toTop) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            toTop.classList.add("active");
        } else {
            toTop.classList.remove("active");
        }
    });

    toTop.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ================= MOBILE NAVBAR =================
const burger = document.querySelector(".burger");
const sidebar = document.querySelector(".links");
const links = document.querySelectorAll(".links li a");

if (burger && sidebar) {
    burger.addEventListener("click", toggleSidebar);

    links.forEach((link) => {
        link.addEventListener("click", toggleSidebar);
    });
}

function toggleSidebar() {
    sidebar.classList.toggle("show");
}

// ================= SMOOTH SCROLL LINKS =================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (href !== "#") {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: "smooth",
                });
            }
        }
    });
});

// ================= INTERSECTION OBSERVER FOR ANIMATIONS =================
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll(".project-card, .skill-category").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
});

// ================= SKILL COUNTER ANIMATION =================
const skillItems = document.querySelectorAll(".skill-item");
skillItems.forEach((item, index) => {
    item.style.setProperty("--delay", `${index * 0.1}s`);
    item.style.animation = `slideInLeft 0.6s ease ${item.style.getPropertyValue("--delay")} forwards`;
    item.style.opacity = "0";
});

// ================= DYNAMIC YEAR UPDATE =================
const currentYear = new Date().getFullYear();
const yearElement = document.querySelector(".year");
if (yearElement) {
    yearElement.textContent = currentYear;
}

// ================= ACTIVE NAV LINK HIGHLIGHT =================
window.addEventListener("scroll", () => {
    let current = "";

    document.querySelectorAll("section").forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    document.querySelectorAll("header nav a").forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").slice(1) === current) {
            link.classList.add("active");
        }
    });
});

// ================= PROJECT CARD HOVER EFFECT =================
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
    });
});

// ================= ANIMATE NUMBERS ON SCROLL =================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Observe stat elements for counter animation
const statElements = document.querySelectorAll(".stat h3");
const statsObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                const text = entry.target.textContent;
                const num = parseInt(text);
                if (!isNaN(num)) {
                    animateCounter(entry.target, num);
                    entry.target.dataset.animated = "true";
                }
            }
        });
    },
    { threshold: 0.5 }
);

statElements.forEach((el) => statsObserver.observe(el));

// ================= PARALLAX EFFECT =================
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    const shapes = document.querySelectorAll(".shape, .gradient-bg");
    shapes.forEach((shape) => {
        shape.style.transform = `translateY(${scrollY * 0.5}px)`;
    });
});

// ================= PRELOAD IMAGES =================
function preloadImages() {
    const images = document.querySelectorAll("img");
    images.forEach((img) => {
        const preloadImg = new Image();
        preloadImg.src = img.src;
    });
}

document.addEventListener("DOMContentLoaded", preloadImages);

// ================= CONSOLE LOG =================
console.log(
    "%cWelcome to Ganesh's Portfolio!",
    "font-size: 24px; font-weight: bold; color: #e49559;"
);
console.log(
    "%cFeel free to check out the projects and get in touch!",
    "font-size: 14px; color: #a8b2d1;"
);
