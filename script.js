
const themeToggle = document.getElementById("themeToggle");

function updateTheme(theme) {
    document.body.classList.toggle("light", theme === "light");

    themeToggle.innerHTML = theme === "light"
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';

    themeToggle.setAttribute(
        "aria-label",
        theme === "light"
            ? "Switch to dark mode"
            : "Switch to light mode"
    );

    localStorage.setItem("theme", theme);
}

updateTheme(localStorage.getItem("theme") || "dark");

themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light")
        ? "dark"
        : "light";

    updateTheme(nextTheme);
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    });
});

const words = [
    "DevOps Enthusiast",
    "Linux Learner",
    "Docker Explorer",
    "Aspiring Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
    const word = words[wordIndex];

    charIndex += deleting ? -1 : 1;

    typing.textContent = word.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === word.length) {
        deleting = true;
        speed = 1300;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 350;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

document.getElementById("year").textContent =
    new Date().getFullYear();
