// Select all tracked form fields and progress bar elements
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("formProgressBar");
const readyMessage = document.getElementById("readyMessage");
const membershipForm = document.getElementById("membershipForm");
const contactBtn = document.getElementById("contactBtn");

// Function to calculate and update form completion percentage
function updateFormProgress() {
    let filledCount = 0;

    fields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    // Each of the 4 fields accounts for 25%
    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    // Display message when 100% complete
    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for typing or selection changes on all 4 fields
fields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// Coach Contact button feedback
contactBtn.addEventListener("click", function () {
    alert("Contact Coach Amirul at amirul.fit@kampusfit.edu.my");
});

// Handle form submission
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for signing up for KampusFit Club!");
});