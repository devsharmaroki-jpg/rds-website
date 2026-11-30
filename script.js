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
// RDS Gallery Lightbox

document.querySelectorAll(".gallery-container img").forEach(image => {
    image.addEventListener("click", () => {
        const lightbox = document.createElement("div");

        lightbox.className = "gallery-lightbox";

        lightbox.innerHTML = `
            <span class="lightbox-close">&times;</span>
            <img src="${image.src}" alt="${image.alt}">
        `;

        document.body.appendChild(lightbox);

        lightbox.addEventListener("click", () => {
            lightbox.remove();
        });
    });
});

// RDS Private Gallery

const SUPABASE_URL = "https://nvurdpqzsghdgugjvjcm.supabase.co";
const SUPABASE_KEY = "sb_publishable_ub887LaAGHtqJG9H8HKd_Q_1dw8uzps";

const galleryBox = document.querySelector(".gallery-container");

async function loadRDSGallery(pin = "") {
    try {
        const response = await fetch(
            `${SUPABASE_URL}/functions/v1/rds-gallery-access`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "apikey": SUPABASE_KEY
                },
                body: JSON.stringify({ pin })
            }
        );

        const result = await response.json();

        if (!result.success) {
            alert("ছবি লোড করা যায়নি!");
            return;
        }

        galleryBox.innerHTML = "";

        result.photos.forEach(photo => {
            if (!photo.signedUrl) return;

            const img = document.createElement("img");
            img.src = photo.signedUrl;
            img.alt = "RDS Private Photo";
            galleryBox.appendChild(img);
        });

    } catch (error) {
        console.error(error);
        alert("সংযোগে সমস্যা হয়েছে!");
    }
}
loadRDSGallery();
// RDS Gallery PIN Unlock

async function unlockRDSGallery() {
    const pin = document.getElementById("galleryPin").value.trim();

    if (!pin) {
        alert("Please enter your PIN!");
        return;
    }

    await loadRDSGallery(pin);

    const gallery = document.querySelector(".gallery-lock");

    if (gallery && document.querySelectorAll(".gallery-container img").length > 0) {
        gallery.style.display = "none";
    }
}

// RDS Gallery Lightbox with Download

(function () {
    const box = document.querySelector(".gallery-container");
    if (!box) return;

    function openPhoto(index) {
        const photos = [...box.querySelectorAll("img")];

        const lightbox = document.createElement("div");
        lightbox.className = "gallery-lightbox";
        lightbox.id = "rdsAutoLightbox";

        lightbox.innerHTML = `
            <button class="gallery-prev">&#10094;</button>
            <img class="gallery-preview" alt="RDS Photo">
            <button class="gallery-next">&#10095;</button>
            <button class="gallery-close">&times;</button>
            <button class="gallery-download">⬇ Download</button>
        `;

        document.body.appendChild(lightbox);

        let current = index;
        const preview = lightbox.querySelector(".gallery-preview");
        const prev = lightbox.querySelector(".gallery-prev");
        const next = lightbox.querySelector(".gallery-next");
        const download = lightbox.querySelector(".gallery-download");

        function showPhoto() {
            preview.src = photos[current].src;
            prev.style.display = current === 0 ? "none" : "block";
            next.style.display =
                current === photos.length - 1 ? "none" : "block";
        }

        prev.onclick = () => {
            if (current > 0) {
                current--;
                showPhoto();
            }
        };

        next.onclick = () => {
            if (current < photos.length - 1) {
                current++;
                showPhoto();
            }
        };

        download.onclick = async () => {
            try {
                const response = await fetch(photos[current].src);
                if (!response.ok) throw new Error("Download failed");

                const blob = await response.blob();
                const url = URL.createObjectURL(blob);

                const link = document.createElement("a");
                link.href = url;
                link.download = `RDS-Photo-${current + 1}.jpg`;
                link.click();

                URL.revokeObjectURL(url);
            } catch (error) {
                alert("ডাউনলোড হচ্ছে না। আবার চেষ্টা করো!");
            }
        };

        lightbox.querySelector(".gallery-close").onclick = () => lightbox.remove();

        lightbox.onclick = (e) => {
            if (e.target === lightbox) lightbox.remove();
        };

        showPhoto();
    }

    box.addEventListener("click", function (e) {
        if (e.target.tagName !== "IMG") return;

        const photos = [...box.querySelectorAll("img")];
        openPhoto(photos.indexOf(e.target));
    });

    document.addEventListener("keydown", function (e) {
        const lightbox = document.getElementById("rdsAutoLightbox");
        if (!lightbox) return;

        if (e.key === "Escape") lightbox.remove();
        if (e.key === "ArrowRight") lightbox.querySelector(".gallery-next").click();
        if (e.key === "ArrowLeft") lightbox.querySelector(".gallery-prev").click();
    });
})();

// RDS Total Gallery Photo Counter

const galleryObserver = new MutationObserver(() => {
    const photos = document.querySelectorAll(".gallery-container img");
    const counter = document.getElementById("totalGalleryPhotos");

    if (counter) {
        counter.textContent = photos.length;
    }
});

const galleryContainer = document.querySelector(".gallery-container");

if (galleryContainer) {
    galleryObserver.observe(galleryContainer, {
        childList: true
    });
}
// RDS Gallery Enter Key Support

document.addEventListener("DOMContentLoaded", function () {
    const pinInput = document.getElementById("galleryPin");

    if (pinInput) {
        pinInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                unlockRDSGallery();
            }
        });
    }
});