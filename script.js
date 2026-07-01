// ================================
// Navbar Scroll Effect
// ================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});

// ================================
// Scroll Animation
// ================================

const hiddenElements = document.querySelectorAll(
    ".about, .card, .class-box, .review, .contact-box"
);

function showOnScroll() {

    hiddenElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        const visible = window.innerHeight - 120;

        if (top < visible) {
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll", showOnScroll);

showOnScroll();


// ================================
// Active Navbar Link
// ================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ================================
// Button Animation
// ================================

const buttons = document.querySelectorAll(".btn,.btn2,button");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.05)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});


// ================================
// Smooth Fade In Hero
// ================================

window.addEventListener("load", () => {

    document.querySelector(".hero-content").style.opacity = "1";
    document.querySelector(".hero-content").style.transform = "translateY(0)";

});


// ================================
// Small Floating Effect
// ================================

const image = document.querySelector(".hero-image");

let angle = 0;

setInterval(() => {

    angle += 0.02;

    image.style.transform =
        `translateY(${Math.sin(angle) * 8}px)`;

}, 30);


// ================================
// Future Ready
// ================================

console.log("History Portfolio Loaded Successfully");
