// ================= ERROR LIST (11 Errors Found) =================
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" is missing 'return'; should be onsubmit="return checkMark()" so returning false stops form reload.
// Error 2 (grade.html, Line 17): onclick="showtable()" has wrong casing; should be showTable() to match the JS function name.
// Error 3 (grade.html, Line 19): <script src="grades.js"> has the wrong filename; should be grade.js.
// Error 4 (grade.js, Line 5): if (name = "") uses assignment (=) instead of comparison (===); empty name is always accepted.
// Error 5 (grade.js, Line 9): isNan(mark) has wrong casing; should be isNaN(mark).
// Error 6 (grade.js, Line 14): if (mark < 0 && mark > 100) uses && instead of ||; a number cannot be both < 0 and > 100, so 150 is accepted.
// Error 7 (grade.js, Line 28): document.getElementByID("result") has wrong casing (ID); should be getElementById.
// Error 8 (grade.js, Line 30): style.colour uses British spelling; should be style.color.
// Error 9 (grade.js, Line 31): return true; causes the form to submit and reload the page, making the result disappear immediately; should be return false;.
// Error 10 (grade.js, Line 38): for (let i = 1; ...) starts at index 1 instead of 0, skipping grade "A" in the table.
// Error 11 (grade.js, Line 42): .innerHtml has wrong casing; should be .innerHTML.
// ================================================================

// Validates input, calculates grade, sets colour, and displays timestamp
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let markInput = document.forms["gradeForm"]["mark"].value.trim();

    // Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // New Extension: Check for empty mark
    if (markInput === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Check for non-numeric input
    if (isNaN(markInput)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    let mark = parseInt(markInput, 10);

    // Check for out-of-range mark (fixed && to ||)
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and corresponding colour
    let grade;
    let colour;

    if (mark >= 80) {
        grade = "A";
        colour = "green";
    } else if (mark >= 65) {
        grade = "B";
        colour = "green";
    } else if (mark >= 50) {
        grade = "C";
        colour = "orange";
    } else {
        grade = "F";
        colour = "red";
    }

    // Display result with grade-based colour
    let resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;
    resultEl.style.color = colour;

    // New Extension: Display date and time checked
    document.getElementById("checkedTime").innerHTML = "Checked on: " + Date();

    // Return false to prevent page reload so result stays visible
    return false;
}

// New Extension: Generates a random whole number from 0 to 100
function randomMark() {
    let rand = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = rand;
}

// Displays the full grade table (fixed loop to start at i = 0)
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table class='grade-table'>";
    tableHTML += "<tr><th>Grade</th><th>Mark Range</th></tr>";

    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
    }

    tableHTML += "</table>";
    document.getElementById("tableContainer").innerHTML = tableHTML;
}