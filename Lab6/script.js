// Questions Array: stores questions, possible options, and the correct answer
const questions = [
    {
        question: "Which HTML5 semantic tag is used to define navigation links?",
        options: ["<navigate>", "<nav>", "<links>", "<menu-bar>"],
        answer: "<nav>"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["font-color", "text-style", "color", "fg-color"],
        answer: "color"
    },
    {
        question: "How do you link an external JavaScript file named 'script.js' in HTML?",
        options: [
            "<script href='script.js'>",
            "<script name='script.js'>",
            "<script src='script.js'></script>",
            "<link rel='script' href='script.js'>"
        ],
        answer: "<script src='script.js'></script>"
    },
    {
        question: "Which JavaScript method selects an HTML element by its ID?",
        options: [
            "document.getElementById()",
            "document.querySelectorAll()",
            "document.getElementsByClass()",
            "document.findId()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style System",
            "Colorful Styling Syntax"
        ],
        answer: "Cascading Style Sheets"
    }
];

// Quiz State Variables
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let timerInterval = null;
const TIME_LIMIT = 15;
let timeLeft = TIME_LIMIT;

// DOM Elements
const questionProgressEl = document.getElementById("question-progress");
const timerEl = document.getElementById("timer");
const timerBadgeEl = document.querySelector(".timer-badge");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const feedbackSectionEl = document.getElementById("feedback-section");
const feedbackTextEl = document.getElementById("feedback-text");
const scoreDisplayEl = document.getElementById("score-display");

// 1. Randomly shuffles the questions (Fisher-Yates Algorithm)
function shuffleQuestions() {
    shuffledQuestions = [...questions];
    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
    }
}

// 2. Sets a countdown timer for answering each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = TIME_LIMIT;
    timerEl.textContent = timeLeft;
    timerBadgeEl.classList.remove("warning");

    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = timeLeft;

        if (timeLeft <= 5) {
            timerBadgeEl.classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

// Handles when the timer hits 0
function handleTimeUp() {
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    disableOptions();
    highlightCorrectAnswer(currentQuestion.answer);

    feedbackTextEl.textContent = `Time's up! The correct answer is: ${currentQuestion.answer}`;
    feedbackSectionEl.className = "feedback incorrect";
    feedbackSectionEl.classList.remove("hidden");

    submitBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

// 3. Displays the current question and answer options
function displayQuestion() {
    selectedOption = null;
    submitBtn.disabled = true;
    submitBtn.classList.remove("hidden");
    nextBtn.classList.add("hidden");
    feedbackSectionEl.classList.add("hidden");

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionProgressEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    questionTextEl.textContent = currentQuestion.question;

    optionsContainerEl.innerHTML = "";

    currentQuestion.options.forEach((option) => {
        const button = document.createElement("button");
        button.classList.add("option-btn");
        button.textContent = option;

        button.addEventListener("click", () => {
            document.querySelectorAll(".option-btn").forEach((btn) => btn.classList.remove("selected"));
            button.classList.add("selected");
            selectedOption = option;
            submitBtn.disabled = false;
        });

        optionsContainerEl.appendChild(button);
    });
}

// 4. Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    if (!selectedOption) return;

    clearInterval(timerInterval);
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.answer;

    disableOptions();

    document.querySelectorAll(".option-btn").forEach((btn) => {
        if (btn.textContent === currentQuestion.answer) {
            btn.classList.add("correct");
        } else if (btn.textContent === selectedOption && !isCorrect) {
            btn.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        feedbackTextEl.textContent = "Correct! Great job.";
        feedbackSectionEl.className = "feedback correct";
    } else {
        feedbackTextEl.textContent = `Incorrect! The correct answer is: ${currentQuestion.answer}`;
        feedbackSectionEl.className = "feedback incorrect";
    }

    feedbackSectionEl.classList.remove("hidden");
    scoreDisplayEl.textContent = `Current Score: ${score} / ${shuffledQuestions.length}`;

    submitBtn.classList.add("hidden");
    nextBtn.classList.remove("hidden");
}

// 5. Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
        startTimer();
    } else {
        endQuiz();
    }
}

// Displays final results in the footer and shows Restart button
function endQuiz() {
    clearInterval(timerInterval);
    questionProgressEl.textContent = "Quiz Completed!";
    questionTextEl.textContent = "Thank you for completing the quiz.";
    optionsContainerEl.innerHTML = "";
    feedbackSectionEl.classList.add("hidden");
    submitBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
    restartBtn.classList.remove("hidden");

    const percentage = Math.round((score / shuffledQuestions.length) * 100);
    scoreDisplayEl.textContent = `Final Score: ${score} / ${shuffledQuestions.length} (${percentage}%)`;
}

// Helper functions
function disableOptions() {
    document.querySelectorAll(".option-btn").forEach((btn) => {
        btn.disabled = true;
    });
}

function highlightCorrectAnswer(correctAnswer) {
    document.querySelectorAll(".option-btn").forEach((btn) => {
        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });
}

// 6. Starts the quiz by shuffling questions, displaying the first question, and starting the timer
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    restartBtn.classList.add("hidden");
    scoreDisplayEl.textContent = "Complete the quiz to see your final score.";

    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize Quiz on Page Load
startQuiz();