// Automatic Slideshow Logic
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}
showSlides();

// Volunteer Registration Progress Bar & Reset Logic
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        bar.textContent = progress + "%";
    }
    if (progress === 100) {
        statusMsg.textContent = "Registration full!";
        joinBtn.disabled = true;
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false;
});

// Independent Collapsible FAQ Logic
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});