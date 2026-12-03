
/* =========================================
   PORTFOLIO JAVASCRIPT
   Theme Toggle + Mobile Navigation
========================================= */

// ---------- THEME TOGGLE ----------

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load saved theme when the page opens
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeIcon.textContent = "☀";
} else {
    document.body.classList.remove("dark-theme");
    themeIcon.textContent = "☾";
}

// Switch between light and dark themes
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const isDark = document.body.classList.contains("dark-theme");

    if (isDark) {
        themeIcon.textContent = "☀";
        localStorage.setItem("portfolio-theme", "dark");
    } else {
        themeIcon.textContent = "☾";
        localStorage.setItem("portfolio-theme", "light");
    }
});


// ---------- MOBILE NAVIGATION ----------

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close mobile navigation
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Close menu when Escape is pressed
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});


// ---------- CURRENT YEAR ----------

// Automatically update copyright year
const copyright = document.querySelector(".copyright");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} Ponnam Saiprakash Goud. All rights reserved.`;
}
