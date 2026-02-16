/* ----------------------- DOM Elements ----------------------- */
const start_btn = document.getElementById("start_btn");
const start_div = document.getElementById("start_div");
const questions_div = document.getElementById("questions_div");
const endGame_div = document.getElementById("endGame_div");

const question = document.getElementById("question");
const answerBtn = document.querySelectorAll(".answer");
const nextBtn = document.querySelector(".next-btn");
const progress = document.querySelector(".progress");


const scoreSpan = document.getElementById("score");
const endscoreSpan = document.getElementById("end-score");
const endSpan = document.getElementById("end-p");

const restartBtn = document.getElementById("restart_btn");
const numberOfQuestionsInEndSpan = document.getElementById(
  "numberOfQuestionsInEnd"
);
const numberOfQuestionsSpan = document.getElementById("numberOfQuestions");
const currentQuestionSpan = document.getElementById("currentQuestion");

/* ----------------------- Quiz Data ----------------------- */
const numberOfQuestions = 5;
let currentQuestion = 0;
let correctAnswers = 0;

const questions = [
  {
    question: "What is the capital of France?",
    answers: [
      { answer: "Paris", isCorrect: true },
      { answer: "London", isCorrect: false },
      { answer: "Berlin", isCorrect: false },
      { answer: "Madrid", isCorrect: false },
    ],
  },
  {
    question: "What is the capital of Germany?",
    answers: [
      { answer: "Paris", isCorrect: false },
      { answer: "London", isCorrect: false },
      { answer: "Berlin", isCorrect: true },
      { answer: "Madrid", isCorrect: false },
    ],
  },
  {
    question: "What is the capital of UK?",
    answers: [
      { answer: "Paris", isCorrect: false },
      { answer: "London", isCorrect: true },
      { answer: "Berlin", isCorrect: false },
      { answer: "Madrid", isCorrect: false },
    ],
  },
  {
    question: "What is the capital of Spain?",
    answers: [
      { answer: "Paris", isCorrect: false },
      { answer: "London", isCorrect: false },
      { answer: "Berlin", isCorrect: false },
      { answer: "Madrid", isCorrect: true },
    ],
  },
  {
    question: "What is the capital of Jordan?",
    answers: [
      { answer: "Amman", isCorrect: true },
      { answer: "Riyadh", isCorrect: false },
      { answer: "Cairo", isCorrect: false },
      { answer: "Dubai", isCorrect: false },
    ],
  },
];

/* ----------------------- Event Listeners ----------------------- */

// Start Quiz
start_btn.addEventListener("click", () => {
  start_div.classList.toggle("hidden");
  questions_div.classList.toggle("hidden");
  showQuestion();
});

// Answer Buttons
answerBtn.forEach((e1, index) => {
  e1.addEventListener("click", () => {
    if (questions[currentQuestion].answers[index].isCorrect) {
      e1.classList.add("correct-answer");
      correctAnswers++;
    } else {
      e1.classList.add("wrong-answer");
    }
    answerBtn.forEach((e) => {
      if (e1 !== e) e.classList.add("answered");
    });
    nextBtn.style.display = "inline";
  });
});

// Next Button
nextBtn.addEventListener("click", () => {
  currentQuestion++;
  reset();
  if (currentQuestion < numberOfQuestions) {
    showQuestion();
  } else {
    questions_div.classList.add("hidden");
    endGame_div.classList.remove("hidden");
    endGame();
  }
});

// Restart Quiz
restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  correctAnswers = 0;
  endGame_div.classList.add("hidden");
  start_div.classList.remove("hidden");
});

/* ----------------------- Functions ----------------------- */

function showQuestion() {
  scoreSpan.innerText = correctAnswers;
  numberOfQuestionsSpan.innerText = numberOfQuestions;
  currentQuestionSpan.innerText = currentQuestion + 1;

  const progressPercent = ((currentQuestion+1)/questions.length) *100
  progress.style.width = progressPercent +"%"

  nextBtn.style.display = "none";
  question.innerText = questions[currentQuestion].question;

  answerBtn.forEach((e, index) => {
    e.innerText = questions[currentQuestion].answers[index].answer;
  });
}

function reset() {
  answerBtn.forEach((e) => {
    e.classList.remove("correct-answer", "wrong-answer", "answered");
  });
}

function endGame() {
  if (correctAnswers === 5) {
    endSpan.innerText = "OMG That Is Amazing";
  } else if (correctAnswers >= 3) {
    endSpan.innerText = "Nice Score";
  } else {
    endSpan.innerText = "Hardluck";
  }

  endscoreSpan.innerText = correctAnswers;
  numberOfQuestionsInEndSpan.innerText = numberOfQuestions;
}
