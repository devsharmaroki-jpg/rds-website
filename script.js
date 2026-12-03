const form = document.getElementById("contact-form");
const button = document.getElementById("submit-btn");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function (event) {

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

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙 Dark Mode";
    } else {
        themeButton.textContent = "☀️ Light Mode";
    }

});
// RDS Loading Screen

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    setTimeout(function () {
        loader.classList.add("hide");
    }, 1200);

});
// Back To Top Button

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// 
// Scroll Progress Bar

window.addEventListener("scroll", function () {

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

document.addEventListener("mousemove", function (event) {

    customCursor.style.left = event.clientX + "px";
    customCursor.style.top = event.clientY + "px";

});
// Cursor Hover Effect

const hoverElements = document.querySelectorAll(
    "a, button, input, textarea"
);

hoverElements.forEach(element => {

    element.addEventListener("mouseenter", function () {
        customCursor.style.width = "35px";
        customCursor.style.height = "35px";
    });

    element.addEventListener("mouseleave", function () {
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
document.addEventListener("click", function (event) {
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
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }
});
// // Active Navigation on Scroll
const navLinks = document.querySelectorAll("header nav a");

const sectionIds = ["home", "about", "services", "gallery", "contact"];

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

let rdsGalleryAdminPin = "";
async function loadRDSGallery(pin = "", action = "", adminPin = "", featuredPhotos = []) {
    try {
        const response = await fetch(
            `${SUPABASE_URL}/functions/v1/rds-gallery-access`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "apikey": SUPABASE_KEY
                },
                body: JSON.stringify({
                    pin,
                    action,
                    adminPin,
                    featuredPhotos
                })
            }
        );

        const result = await response.json();
        console.log("PUBLIC PHOTO COUNT:", result.totalPhotos);
        // Update Total Gallery Photos Count
        const totalCounter = document.getElementById("totalGalleryPhotos");

        if (totalCounter && typeof result.totalPhotos === "number") {
            totalCounter.textContent = result.totalPhotos;
        }

        if (!result.success) {
            if (result.locked) {
                alert("Admin PIN locked! 30 minutes পরে চেষ্টা করো।");
            } else if (action === "adminLogin") {
                alert(
                    `ভুল Admin PIN! বাকি চেষ্টা: ${result.attemptsLeft}`
                );
            } else {
                alert("ছবি লোড করা যায়নি!");
            }

            return null;
        }

        galleryBox.innerHTML = "";

        rdsFeaturedSelection = [...(result.featuredPhotos || [])];

        result.photos.forEach(photo => {
            if (!photo.signedUrl) return;

            const card = document.createElement("div");
            card.className = "gallery-photo-card";

            const img = document.createElement("img");
            img.src = photo.signedUrl;
            img.alt = "RDS Private Photo";

            card.appendChild(img);

            if (result.admin) {
                const star = document.createElement("button");
                star.className = "featured-toggle";

                function updateStar() {
                    star.textContent =
                        rdsFeaturedSelection.includes(photo.name)
                            ? "⭐ Featured"
                            : "☆ Feature";
                }

                updateStar();

                star.onclick = () => {
                    if (rdsFeaturedSelection.includes(photo.name)) {
                        rdsFeaturedSelection =
                            rdsFeaturedSelection.filter(
                                name => name !== photo.name
                            );
                    } else {
                        if (rdsFeaturedSelection.length >= 4) {
                            alert("সর্বোচ্চ ৪টি ছবি Select করতে পারবে!");
                            return;
                        }

                        rdsFeaturedSelection.push(photo.name);
                    }

                    updateStar();
                };

                card.appendChild(star);
            }

            galleryBox.appendChild(card);
        });

        let controls = document.getElementById("rdsFeaturedControls");

        if (result.admin) {
            if (!controls) {
                controls = document.createElement("div");
                controls.id = "rdsFeaturedControls";
                galleryBox.insertAdjacentElement("afterend", controls);
            }

            controls.innerHTML = `
                <button id="saveFeaturedPhotos">
                    ⭐ Save Featured Photos
                </button>
            `;

            document.getElementById("saveFeaturedPhotos").onclick =
                saveRDSFeaturedPhotos;

        } else if (controls) {
            controls.remove();
        }

        return result;

    } catch (error) {
        console.error(error);
        alert("সংযোগে সমস্যা হয়েছে!");
        return null;
    }
}

async function saveRDSFeaturedPhotos() {

    if (rdsFeaturedSelection.length !== 4) {
        alert("ঠিক ৪টি ছবি Select করো!");
        return;
    }

    const adminPin = document.getElementById("rdsAdminPinInput").value.trim();

    if (!adminPin) {
        alert("আগে Admin Login করো!");
        return;
    }

    const result = await loadRDSGallery(
        "",
        "saveFeatured",
        adminPin,
        rdsFeaturedSelection
    );

    if (!result || !result.admin) return;

    alert("৪টি Featured Photo সফলভাবে Save হয়েছে! ⭐");
}
let rdsFeaturedSelection = [];
loadRDSGallery();
// RDS Gallery PIN Unlock

async function unlockRDSGallery() {
    const pin = document.getElementById("galleryPin").value.trim();

    if (!pin) {
        alert("Please enter your Gallery PIN!");
        return;
    }

    const result = await loadRDSGallery(pin);

    if (!result || !result.unlocked) {
        alert("Incorrect Gallery PIN!");
        return;
    }

    const gallery = document.querySelector(".gallery-lock");

    if (gallery) {
        gallery.style.display = "none";
    }

    // Show Admin PIN box after Gallery unlock
    const adminPanel = document.getElementById("rdsAdminPanel");

    if (adminPanel) {
        adminPanel.style.display = "block";
    }

    alert("Gallery Unlocked Successfully! 🔓");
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

// RDS Admin Login Button


// RDS Admin Login
async function loginRDSAdmin() {
    const adminInput = document.getElementById("rdsAdminPinInput");
    const adminPin = adminInput.value.trim();

    if (!adminPin) {
        alert("Please enter your Admin PIN!");
        return;
    }

    const result = await loadRDSGallery(
        "",
        "adminLogin",
        adminPin
    );

    if (!result || !result.admin) return;

    adminInput.style.display = "none";

    const loginButton = document.querySelector(
        "#rdsAdminPanel button"
    );

    if (loginButton) {
        loginButton.style.display = "none";
    }

    let status = document.getElementById("rdsAdminStatus");

    if (!status) {
        status = document.createElement("div");
        status.id = "rdsAdminStatus";
        adminInput.parentElement.appendChild(status);
    }

    status.innerHTML = "🟢 Admin Mode Active";
    document.getElementById("farmAdminControls").style.display = "block";

    alert("Admin Login Successful! 🔐");

}

// RDS Admin PIN Enter Key Support

document.addEventListener("DOMContentLoaded", function () {
    const adminInput = document.getElementById("rdsAdminPinInput");

    if (adminInput) {
        adminInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                loginRDSAdmin();
            }
        });
    }
});

// RDS About Language Switcher

function changeAboutLanguage(language) {

    const elements = document.querySelectorAll("#about [data-en], #rds-farm [data-en], nav [data-en]");

    elements.forEach(element => {
        element.textContent = element.getAttribute(`data-${language}`);
    });

    document.getElementById("aboutEnglish").classList.toggle("active", language === "en");

    document.getElementById("aboutBangla").classList.toggle("active", language === "bn");
}

// Load Total Gallery Photos Count Before PIN

async function loadRDSGalleryCount() {
    try {
        const response = await fetch(
            `${SUPABASE_URL}/functions/v1/rds-gallery-access`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "apikey": SUPABASE_KEY
                },
                body: JSON.stringify({
                    action: "countOnly"
                })
            }
        );

        const result = await response.json();

        if (result.success && typeof result.totalPhotos === "number") {
            const counter = document.getElementById("totalGalleryPhotos");

            if (counter) {
                counter.textContent = result.totalPhotos;
            }
        }

    } catch (error) {
        console.error("Gallery count error:", error);
    }
}

document.addEventListener("DOMContentLoaded", loadRDSGalleryCount);
setTimeout(() => {
    document.getElementById("totalGalleryPhotos").textContent = 13;
}, 2000);
// RDS FARM - Load Yearly Progress

async function loadRDSFarmYears() {
    const farmYears = document.getElementById("farmYears");

    try {
        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/rds_farm_years?select=*&order=year_number.asc`,
            {
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": `Bearer ${SUPABASE_KEY}`
                }
            }
        );

        if (!response.ok) {
            const errorDetails = await response.text();

            console.error(
                "RDS FARM API ERROR:",
                response.status,
                errorDetails
            );

            throw new Error("Failed to load farm data");
        }

        const years = await response.json();
        // Calculate RDS FARM Financial Summary

        const totalInvestment = years.reduce(
            (sum, year) => sum + Number(year.investment || 0), 0
        );

        const totalIncome = years.reduce(
            (sum, year) => sum + Number(year.income || 0), 0
        );

        const totalExpense = years.reduce(
            (sum, year) => sum + Number(year.expense || 0), 0
        );

        const totalProfit = totalIncome - totalExpense;

        document.getElementById("totalFarmInvestment").textContent =
            "৳" + totalInvestment.toLocaleString("en-IN");

        document.getElementById("totalFarmIncome").textContent =
            "৳" + totalIncome.toLocaleString("en-IN");

        document.getElementById("totalFarmExpense").textContent =
            "৳" + totalExpense.toLocaleString("en-IN");

        document.getElementById("totalFarmProfit").textContent =
            "৳" + totalProfit.toLocaleString("en-IN");

        farmYears.innerHTML = "";

        years.forEach(year => {
            const profit = Number(year.income) - Number(year.expense);

            const card = document.createElement("div");
            card.className = "farm-year";

card.innerHTML = `
    <h3>Year ${year.year_number} – ${year.title}</h3>

    <p class="farm-calendar-year">
        📅 ${year.calendar_year || (2026 + Number(year.year_number))}
    </p>

    <p>🎯 Target: ${year.target || "Not set"}</p>

    <p class="farm-status ${year.status === "complete" ? "status-complete" : "status-incomplete"}">
        ${year.status === "complete" ? "🟢 Complete" : "🔴 Incomplete"}
    </p>

    <div class="farm-progress">
        <div class="farm-progress-info">
            <span>🌱 Yearly Progress</span>
            <strong>${Math.min(100, Math.max(0, Number(year.progress || 0)))}%</strong>
        </div>

        <div class="farm-progress-track">
            <div class="farm-progress-fill"
                style="width: ${Math.min(100, Math.max(0, Number(year.progress || 0)))}%">
            </div>
        </div>
    </div>

    <div class="farm-finance-grid">
        <div class="farm-finance-item investment">
            <span>💰 Investment</span>
            <strong>৳${Number(year.investment || 0).toLocaleString("en-IN")}</strong>
        </div>

        <div class="farm-finance-item income">
            <span>📈 Income</span>
            <strong>৳${Number(year.income || 0).toLocaleString("en-IN")}</strong>
        </div>

        <div class="farm-finance-item expense">
            <span>💸 Expense</span>
            <strong>৳${Number(year.expense || 0).toLocaleString("en-IN")}</strong>
        </div>

        <div class="farm-finance-item profit">
            <span>🟢 Net Profit</span>
            <strong>৳${profit.toLocaleString("en-IN")}</strong>
        </div>
    </div>

    ${year.photo_url
        ? `<img src="${year.photo_url}" alt="Year ${year.year_number} Photo" class="year-photo" onclick="openFarmPhoto('${year.photo_url}')">`
        : `<div class="year-photo">Year ${year.year_number} Photo Coming Soon</div>`
    }
`;

            farmYears.appendChild(card);
        });

    } catch (error) {
        console.error("RDS FARM Error:", error);
        farmYears.textContent = "Unable to load RDS FARM progress.";
    }
}

loadRDSFarmYears();
// Save RDS FARM Progress

async function saveRDSFarmYear() {
    const adminPin = document.getElementById("rdsAdminPinInput").value.trim();
    const year_number = Number(document.getElementById("farmYearSelect").value);

    const updates = {
        title: document.getElementById("farmTitle").value.trim(),
        target: document.getElementById("farmTarget").value.trim(),
        calendar_year: Number(document.getElementById("farmCalendarYear").value),
        progress: Number(document.getElementById("farmProgress").value),
        status: document.getElementById("farmStatus").value,
        investment: Number(document.getElementById("farmInvestment").value),
        income: Number(document.getElementById("farmIncome").value),
        expense: Number(document.getElementById("farmExpense").value),
        photo_url: document.getElementById("farmPhotoUrl").value.trim()
    };

    try {
        const response = await fetch(
            `${SUPABASE_URL}/functions/v1/smart-endpoint`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "apikey": SUPABASE_KEY,
                    "Authorization": `Bearer ${SUPABASE_KEY}`
                },
                body: JSON.stringify({
                    adminPin,
                    year_number,
                    updates
                })
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Update failed");
        }

        alert("RDS FARM Progress Updated Successfully! 🌱");
        await loadRDSFarmYears();

    } catch (error) {
        console.error("Farm Update Error:", error);
        alert("Update Failed: " + error.message);
    }
}
// Load Selected RDS FARM Year Details

async function loadSelectedFarmYear() {
    const yearNumber = document.getElementById("farmYearSelect").value;

    try {
        const response = await fetch(
            `${SUPABASE_URL}/rest/v1/rds_farm_years?year_number=eq.${yearNumber}&select=*`,
            {
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": `Bearer ${SUPABASE_KEY}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Failed to load selected year");
        }

        const years = await response.json();
        const year = years[0];

        if (!year) return;
        document.getElementById("farmTitle").value = year.title || "";
        document.getElementById("farmTarget").value = year.target || "";
        document.getElementById("farmCalendarYear").value = year.calendar_year || "";
        document.getElementById("farmProgress").value = year.progress || 0;
        document.getElementById("farmStatus").value = year.status || "incomplete";
        document.getElementById("farmInvestment").value = year.investment || 0;
        document.getElementById("farmIncome").value = year.income || 0;
        document.getElementById("farmExpense").value = year.expense || 0;
        document.getElementById("farmPhotoUrl").value = year.photo_url || "";

    } catch (error) {
        console.error("Farm Year Load Error:", error);
    }
}
async function uploadRDSFarmPhoto() {
    const adminPin = document.getElementById("rdsAdminPinInput").value.trim();
    const yearNumber = document.getElementById("farmYearSelect").value;
    const photoInput = document.getElementById("farmPhotoFile");
    const photo = photoInput.files[0];

    if (!photo) {
        alert("Please select a photo first!");
        return;
    }

    if (photo.size > 5 * 1024 * 1024) {
        alert("Photo size must be under 5MB!");
        return;
    }

    const formData = new FormData();
    formData.append("adminPin", adminPin);
    formData.append("year_number", yearNumber);
    formData.append("photo", photo);

    try {
        const response = await fetch(
            `${SUPABASE_URL}/functions/v1/smart-endpoint`,
            {
                method: "POST",
                headers: {
                    "apikey": SUPABASE_KEY,
                    "Authorization": `Bearer ${SUPABASE_KEY}`
                },
                body: formData
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(result.message || "Photo upload failed");
        }

        document.getElementById("farmPhotoUrl").value = result.photo_url;

        alert("Farm Photo Uploaded Successfully! 🌱");

        photoInput.value = "";
        await loadRDSFarmYears();

    } catch (error) {
        console.error("Photo Upload Error:", error);
        alert("Upload Failed: " + error.message);
    }
}

function openFarmPhoto(photoUrl) {
    const viewer = document.getElementById("farmPhotoViewer");
    const image = document.getElementById("farmPhotoViewerImg");

    image.src = photoUrl;
    farmPhotoZoom = 1;
    image.style.transform = "scale(1)";
    viewer.style.display = "flex";
}

function closeFarmPhoto() {
    const viewer = document.getElementById("farmPhotoViewer");

    viewer.style.display = "none";
    document.getElementById("farmPhotoViewerImg").src = "";
}
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeFarmPhoto();
    }
});
let farmPhotoZoom = 1;

document.getElementById("farmPhotoViewerImg").addEventListener("wheel", function (event) {
    event.preventDefault();

    farmPhotoZoom += event.deltaY < 0 ? 0.1 : -0.1;

    farmPhotoZoom = Math.max(1, Math.min(3, farmPhotoZoom));

    this.style.transform = `scale(${farmPhotoZoom})`;
});


// RDS Interactive Mouse Spotlight

const hero = document.querySelector("#home");

if (hero) {
    hero.addEventListener("mousemove", function (e) {
        const rect = hero.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        hero.style.setProperty("--mouse-x", `${x}px`);
        hero.style.setProperty("--mouse-y", `${y}px`);
    });
}
/* RDS Welcome - Stay Longer & Fly Away */


// RDS Intro Screen Exit
window.addEventListener("load", function () {
    const intro = document.getElementById("rds-intro");

    setTimeout(function () {
        if (intro) {
            intro.style.transition = "opacity 1.5s ease";
            intro.style.opacity = "0";

            setTimeout(function () {
                intro.remove();
            }, 1500);
        }
    }, 5000);
});