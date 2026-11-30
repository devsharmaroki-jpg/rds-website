const form = document.getElementById("contact-form");
const button = document.getElementById("submit-btn");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    button.disabled = true;
    button.textContent = "Sending...";

    status.innerHTML = "";

    try {

        const response = await fetch(form.action, {
            method: "POST",
            body: new FormData(form),
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error("Sending failed");
        }

        form.reset();

        status.innerHTML = `
            <div class="success-box">
                <div class="success-circle">
                    <svg viewBox="0 0 52 52">
                        <path d="M14 27 L22 35 L39 17"/>
                    </svg>
                </div>
                <p class="success-text">
                    Message Sent Successfully!
                </p>
            </div>
        `;

        const box = status.querySelector(".success-box");
        box.classList.add("show");

    } catch (error) {

        status.textContent =
            "Message failed! Please try again.";

        status.className = "error-message";

    }

    button.disabled = false;
    button.textContent = "Send Message";

});

// sction2
// Typing Animation

const typingText = document.getElementById("typing-text");

const words = [
    "Welcome to RDS",
    "I'm Roki Deb Sharma",
    "This is My Personal Website",
    "Explore My Journey"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        typingText.textContent = currentWord.substring(0, charIndex--);
    } else {
        typingText.textContent = currentWord.substring(0, charIndex++);
    }

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex < 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
// section2
// Scroll Reveal Animation

const revealElements = document.querySelectorAll(
    ".profile-card, #about, #services, #contact, .social-links"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
    entry.target.classList.add("active");
} else {
    entry.target.classList.remove("active");
}
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});
// Dark / Light Mode

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙 Dark Mode";
    } else {
        themeButton.textContent = "☀️ Light Mode";
    }

});
// RDS Loading Screen

window.addEventListener("load", function() {

    const loader = document.getElementById("loader");

    setTimeout(function() {
        loader.classList.add("hide");
    }, 1200);

});
// Back To Top Button

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// 
// Scroll Progress Bar

window.addEventListener("scroll", function() {

    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

});
// Custom Mouse Cursor

const customCursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", function(event) {

    customCursor.style.left = event.clientX + "px";
    customCursor.style.top = event.clientY + "px";

});
// Cursor Hover Effect

const hoverElements = document.querySelectorAll(
    "a, button, input, textarea"
);

hoverElements.forEach(element => {

    element.addEventListener("mouseenter", function() {
        customCursor.style.width = "35px";
        customCursor.style.height = "35px";
    });

    element.addEventListener("mouseleave", function() {
        customCursor.style.width = "18px";
        customCursor.style.height = "18px";
    });

});
// Animated Background Particles
const particlesContainer = document.getElementById("particles");

if (particlesContainer) {
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement("span");

        particle.classList.add("particle");

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDuration = (5 + Math.random() * 10) + "s";
        particle.style.animationDelay = Math.random() * 5 + "s";

        particlesContainer.appendChild(particle);
    }
}

// Mobile Hamburger Menu
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.querySelector("header nav");

menuToggle.addEventListener("click", function () {
    navigation.classList.toggle("active");

    if (navigation.classList.contains("active")) {
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// Close menu after clicking a link
document.querySelectorAll("header nav a").forEach(link => {
    link.addEventListener("click", function () {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
// Close Menu When Clicking Outside
document.addEventListener("click", function(event) {
    if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});

// Close Menu with Escape Key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});
// // Active Navigation on Scroll
const navLinks = document.querySelectorAll("header nav a");

const sectionIds = ["home", "about", "services", "contact"];

function updateActiveLink() {
    let currentSection = "home";

    sectionIds.forEach(id => {
        const section = document.getElementById(id);

        if (section && window.scrollY >= section.offsetTop - 180) {
            currentSection = id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active-link",
            link.getAttribute("href") === `#${currentSection}`
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);
window.addEventListener("resize", updateActiveLink);

// Automatic Copyright Year
const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}