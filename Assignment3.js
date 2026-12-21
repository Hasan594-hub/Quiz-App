
// STEP 1: Questions Array

const questions = [
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "float"],
        answer: "var"
    },
    {
        question: "Which operator is used to compare both value and data type?",
        options: ["==", "===", "=", "!="],
        answer: "==="
    },
    {
        question: "Which method is used to add an element at the end of an array?",
        options: ["pop()", "shift()", "push()", "unshift()"],
        answer: "push()"
    },
    {
        question: "Which function converts a JSON string into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.object()"],
        answer: "JSON.parse()"
    },
    {
        question: "Which method selects an element using its ID?",
        options: [
            "document.querySelectorAll()",
            "document.getElementById()",
            "document.getElementsByClassName()",
            "document.createElement()"
        ],
        answer: "document.getElementById()"
    },
    {
        question: "Which keyword is used to define a constant variable?",
        options: ["var", "let", "const", "static"],
        answer: "const"
    },
    {
        question: "Which event occurs when a user clicks a button?",
        options: ["mouseover", "change", "submit", "click"],
        answer: "click"
    },
    {
        question: "Which loop executes a block of code while a condition is true?",
        options: ["if", "while", "switch", "break"],
        answer: "while"
    }
];


// STEP 2: Get HTML Elements

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedback = document.getElementById("feedback");

const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");


// STEP 3: Variables

let currentQuestionIndex = 0;
let score = 0;


// STEP 4: Display Question

function showQuestion() {

    // Get current question object
    const currentQuestion = questions[currentQuestionIndex];

    // Display question number
    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    // Display current score
    scoreDisplay.textContent = `Score: ${score}`;

    // Display question
    questionText.textContent = currentQuestion.question;

    // Clear previous options
    optionsContainer.innerHTML = "";

    // Clear previous feedback
    feedback.textContent = "";

    // Disable Next button
    nextButton.disabled = true;

    // Create option buttons dynamically
    currentQuestion.options.forEach(function (option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option-btn");

        // Add click event to option button
        button.addEventListener("click", function () {

            checkAnswer(button, option);

        });

        // Add button to options container
        optionsContainer.appendChild(button);

    });

}


// STEP 5: Check Answer

function checkAnswer(selectedButton, selectedAnswer) {

    const currentQuestion = questions[currentQuestionIndex];

    const correctAnswer = currentQuestion.answer;

    // Get all option buttons
    const allButtons = optionsContainer.querySelectorAll(".option-btn");

    // Disable all buttons after selection
    allButtons.forEach(function (button) {

        button.disabled = true;

    });

    // Check whether selected answer is correct
    if (selectedAnswer === correctAnswer) {

        selectedButton.classList.add("correct");

        feedback.textContent = "Correct Answer! Well Done.";

        score++;

        scoreDisplay.textContent = `Score: ${score}`;

    } else {

        selectedButton.classList.add("wrong");

        feedback.textContent = `Wrong Answer! Correct Answer: ${correctAnswer}`;

        // Highlight the correct answer in green
        allButtons.forEach(function (button) {

            if (button.textContent === correctAnswer) {

                button.classList.add("correct");

            }

        });

    }

    // Enable Next button
    nextButton.disabled = false;

}


// STEP 6: Next Question

nextButton.addEventListener("click", function () {

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {

        showQuestion();

    } else {

        showResult();

    }

});


// STEP 7: Show Final Result

function showResult() {

    quizScreen.classList.add("hide");

    resultScreen.classList.remove("hide");

    finalScore.textContent =
        `You scored ${score} out of ${questions.length}`;

    // Feedback based on score
    if (score === 8) {

        resultMessage.textContent = "Excellent! Perfect Score!";

    } else if (score >= 6) {

        resultMessage.textContent = "Great Job! Keep it up.";

    } else if (score >= 4) {

        resultMessage.textContent = "Good effort! Keep practising.";

    } else {

        resultMessage.textContent = "Keep learning! You can improve.";

    }

}


// STEP 8: Restart Quiz

restartButton.addEventListener("click", function () {

    // Reset question index
    currentQuestionIndex = 0;

    // Reset score
    score = 0;

    // Show quiz screen
    resultScreen.classList.add("hide");

    quizScreen.classList.remove("hide");

    // Display first question again
    showQuestion();

});


// STEP 9: Start Quiz

showQuestion();
