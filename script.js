const TARGET_YEAR = 2026;
const TARGET_MONTH_INDEX = 10;
const TARGET_DAY = 14;

const timerIds = {
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds")
};

const countdownMessage = document.getElementById("countdownMessage");

function pad(value) {
    return String(value).padStart(2, "0");
}

function getTargetDate() {
    const selected = new Date(TARGET_YEAR, TARGET_MONTH_INDEX, TARGET_DAY, 0, 0, 0, 0);
    if (!Number.isNaN(selected.getTime())) {
        return selected;
    }

    const now = new Date();
    const fallback = new Date(now.getFullYear(), TARGET_MONTH_INDEX, TARGET_DAY, 0, 0, 0, 0);
    if (fallback < now) {
        fallback.setFullYear(fallback.getFullYear() + 1);
    }
    return fallback;
}

const targetDate = getTargetDate();

function updateCountdown() {
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();

    if (diff <= 0) {
        timerIds.days.textContent = "00";
        timerIds.hours.textContent = "00";
        timerIds.minutes.textContent = "00";
        timerIds.seconds.textContent = "00";
        countdownMessage.textContent = "Today is the joyful celebration of Rev. Priscilla Nketia at 70!";
        return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    timerIds.days.textContent = pad(days);
    timerIds.hours.textContent = pad(hours);
    timerIds.minutes.textContent = pad(minutes);
    timerIds.seconds.textContent = pad(seconds);

    const readableTarget = targetDate.toLocaleDateString(undefined, {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
    countdownMessage.textContent = `Countdown to ${readableTarget}`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

const slides = [
    {
        src: "assets/photos/photo1.svg",
        caption: "Photo 1 - Replace this file with Rev. Priscilla Nketia's picture"
    },
    {
        src: "assets/photos/photo2.svg",
        caption: "Photo 2 - Replace this file with another favorite moment"
    },
    {
        src: "assets/photos/photo3.svg",
        caption: "Photo 3 - Replace this file with a family or ministry memory"
    },
    {
        src: "assets/photos/photo4.svg",
        caption: "Photo 4 - Replace this file with one more beautiful picture"
    }
];

const slideImage = document.getElementById("slideImage");
const slideCaption = document.getElementById("slideCaption");
const slideDots = document.getElementById("slideDots");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let slideIndex = 0;
let slideTimer;

function renderDots() {
    slideDots.innerHTML = "";
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.className = `dot${index === slideIndex ? " active" : ""}`;
        dot.type = "button";
        dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
        dot.addEventListener("click", () => {
            slideIndex = index;
            renderSlide();
            restartSlideTimer();
        });
        slideDots.appendChild(dot);
    });
}

function renderSlide() {
    const current = slides[slideIndex];
    slideImage.style.opacity = "0";

    window.setTimeout(() => {
        slideImage.src = current.src;
        slideImage.alt = current.caption;
        slideCaption.textContent = current.caption;
        slideImage.style.opacity = "1";
        renderDots();
    }, 170);
}

function moveSlide(direction) {
    slideIndex = (slideIndex + direction + slides.length) % slides.length;
    renderSlide();
}

function restartSlideTimer() {
    window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => {
        moveSlide(1);
    }, 5000);
}

prevSlide.addEventListener("click", () => {
    moveSlide(-1);
    restartSlideTimer();
});

nextSlide.addEventListener("click", () => {
    moveSlide(1);
    restartSlideTimer();
});

renderSlide();
restartSlideTimer();

const rsvpForm = document.getElementById("rsvpForm");
const rsvpStatus = document.getElementById("rsvpStatus");

function getExistingRsvps() {
    try {
        return JSON.parse(window.localStorage.getItem("pn70-rsvps") || "[]");
    } catch {
        return [];
    }
}

rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!rsvpForm.checkValidity()) {
        rsvpStatus.textContent = "Please complete all required fields correctly.";
        rsvpStatus.style.color = "#ffd0d0";
        return;
    }

    const data = new FormData(rsvpForm);
    const entry = {
        fullName: String(data.get("fullName") || "").trim(),
        email: String(data.get("email") || "").trim(),
        guests: Number(data.get("guests") || 1),
        message: String(data.get("message") || "").trim(),
        submittedAt: new Date().toISOString()
    };

    const allRsvps = getExistingRsvps();
    allRsvps.push(entry);
    window.localStorage.setItem("pn70-rsvps", JSON.stringify(allRsvps));

    rsvpStatus.textContent = "Thank you! Your RSVP has been received.";
    rsvpStatus.style.color = "#d9ffdf";
    rsvpForm.reset();
});