// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital cityof Tanzania?",
    answers: [
      { text: "Mtwara", correct: false },
      { text: "Arusha", correct: false },
      { text: "Dodoma", correct: true },
      { text: "Zanzibar", correct: false },
    ],
  },
  {
    question: "Which tribe depends on primitive hunting and gathering?",
    answers: [
      { text: "Chagga", correct: false },
      { text: "Hadzabe and tindiga", correct: true },
      { text: "Luguru", correct: false },
      { text: "Hehe", correct: false },
    ],
  },
  {
    question: "What is the largest lake in Africa?",
    answers: [
      { text: "Lake Victoria", correct: true },
      { text: "Lake Tanganyika", correct: false },
      { text: "Lake Malawi", correct: false },
      { text: "Lake Chad", correct: false },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Bash", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is first element in the periodic table?",
    answers: [
      { text: "He", correct: false },
      { text: "Be", correct: false },
      { text: "H", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

//Quiz state variables
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

// Functions
function startQuiz() {
  //reset vars;
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = score;
  answersDisabled = false;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}
function showQuestion() {
  //reset answer state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  //clear previous answers
  answersContainer.innerHTML = "";
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  //options should be disabled after one is selected
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  //Array.from() is used to convert the HTMLCollection of answer buttons into an array, allowing us to use forEach to iterate over them and apply the appropriate classes based on whether they are correct or incorrect.
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    //check if there are more questions
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}
function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;
  const percentage = (score / quizQuestions.length) * 100;
  if (percentage === 100) {
    resultMessage.textContent = "Perfect score! You're a quiz monster!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You really know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent =
      "Not bad! A little more practice and you'll be a pro!";
  } else if (percentage >= 40) {
    resultMessage.textContent =
      "Keep practicing! You're on your way to becoming a quiz master!";
  } else {
    resultMessage.textContent =
      "Don't give up! With more practice, you'll get better!";
  }
}

function restartQuiz() {
  //reset state variables
  resultScreen.classList.remove("active");
  startQuiz();
}
