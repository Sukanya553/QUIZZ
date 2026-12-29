
const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    correct: 0,
    explanation: "HTML defines the structure of a web page."
  },
  {
    question: "Which language is used to style a website?",
    answers: ["Python", "CSS", "SQL", "C++"],
    correct: 1,
    explanation: "CSS controls colors, layouts, fonts, and appearance."
  },
  {
    question: "Which language adds interactivity to websites?",
    answers: ["HTML", "CSS", "JavaScript", "XML"],
    correct: 2,
    explanation: "JavaScript makes websites interactive and dynamic."
  },
  {
    question: "Which HTML tag creates a hyperlink?",
    answers: ["<link>", "<p>", "<a>", "<h1>"],
    correct: 2,
    explanation: "The <a> tag creates links to other pages or locations."
  },
  {
    question: "Which CSS property changes text color?",
    answers: ["font-style", "background", "text-size", "color"],
    correct: 3,
    explanation: "The CSS color property changes the text color."
  },
  {
    question: "Which symbol starts a single-line JavaScript comment?",
    answers: ["//", "<!--", "**", "##"],
    correct: 0,
    explanation: "JavaScript uses // for single-line comments."
  },
  {
    question: "Which HTML tag is used to display an image?",
    answers: ["<picture-text>", "<img>", "<image>", "<src>"],
    correct: 1,
    explanation: "The <img> tag displays an image using its src attribute."
  },
  {
    question: "Which method selects an element by its ID?",
    answers: [
      "document.getElementById()",
      "document.getClass()",
      "window.getID()",
      "document.selectID()"
    ],
    correct: 0,
    explanation: "getElementById() finds an element using its unique ID."
  }
];

// Get HTML elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const screenTitle = document.getElementById("screen-title");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");

const questionCount = document.getElementById("question-count");
const questionText = document.getElementById("question-text");
const answerList = document.getElementById("answer-list");
const feedback = document.getElementById("feedback");

const timer = document.getElementById("timer");
const timeLeft = document.getElementById("time-left");
const scoreDisplay = document.getElementById("score");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.getElementById("progress-track");

const resultEmoji = document.getElementById("result-emoji");
const resultHeading = document.getElementById("result-heading");
const resultMessage = document.getElementById("result-message");
const finalScore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const resultFill = document.getElementById("result-fill");

const letters = ["A", "B", "C", "D"];

let currentIndex = 0;
let score = 0;
let seconds = 20;
let timerId = null;
let answered = false;

// Start the quiz
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);
homeBtn.addEventListener("click", goHome);

function startQuiz() {
  stopTimer();

  currentIndex = 0;
  score = 0;
  scoreDisplay.textContent = score;

  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;

  screenTitle.textContent = "Let's test your knowledge!";
  showQuestion();
}

// Display a question
function showQuestion() {
  stopTimer();

  answered = false;
  seconds = 20;

  const q = questions[currentIndex];

  questionCount.textContent =
    `QUESTION ${currentIndex + 1} / ${questions.length}`;

  questionText.textContent = q.question;
  timeLeft.textContent = seconds;

  progressFill.style.width =
    `${(currentIndex / questions.length) * 100}%`;

  progressTrack.setAttribute("aria-valuenow", currentIndex);

  timer.classList.remove("warning");
  feedback.hidden = true;
  feedback.className = "feedback";
  nextBtn.hidden = true;

  answerList.replaceChildren();

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.textContent = letters[index];

    const text = document.createElement("span");
    text.textContent = answer;

    button.append(letter, text);

    button.addEventListener("click", () => {
      checkAnswer(index);
    });

    answerList.appendChild(button);
  });

  startTimer();
}

// Countdown timer
function startTimer() {
  stopTimer();

  timerId = setInterval(() => {
    seconds--;
    timeLeft.textContent = seconds;

    if (seconds <= 5) {
      timer.classList.add("warning");
    }

    if (seconds <= 0) {
      stopTimer();
      checkAnswer(null);
    }
  }, 1000);
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

// Check selected answer or handle timeout
function checkAnswer(selectedIndex) {
  if (answered) return;

  answered = true;
  stopTimer();

  const q = questions[currentIndex];
  const buttons = answerList.querySelectorAll(".answer-btn");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === q.correct) {
      button.classList.add("correct");

      const letter = button.querySelector(".answer-letter");
      letter.textContent = "✓";
    }

    if (
      selectedIndex !== null &&
      index === selectedIndex &&
      selectedIndex !== q.correct
    ) {
      button.classList.add("wrong");

      const letter = button.querySelector(".answer-letter");
      letter.textContent = "✕";
    }
  });

  if (selectedIndex === q.correct) {
    score++;
    scoreDisplay.textContent = score;

    feedback.textContent = `🎉 Correct! ${q.explanation}`;
    feedback.className = "feedback good";
  } else if (selectedIndex === null) {
    feedback.textContent =
      `⏰ Time's up! ${q.explanation}`;
    feedback.className = "feedback bad";
  } else {
    feedback.textContent =
      `💡 Not quite! ${q.explanation}`;
    feedback.className = "feedback bad";
  }

  feedback.hidden = false;

  nextBtn.textContent =
    currentIndex === questions.length - 1
      ? "See My Results →"
      : "Next Question →";

  nextBtn.hidden = false;
}

// Move to the next question
function nextQuestion() {
  if (!answered) return;

  currentIndex++;

  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResults();
  }
}

// Display final results
function showResults() {
  stopTimer();

  quizScreen.hidden = true;
  startScreen.hidden = true;
  resultScreen.hidden = false;

  screenTitle.textContent = "Your results are here!";

  const total = questions.length;
  const percent = Math.round((score / total) * 100);

  finalScore.textContent = score;
  percentage.textContent = `${percent}% accuracy`;

  resultFill.style.width = `${percent}%`;

  if (score === total) {
    resultEmoji.textContent = "🏆";
    resultHeading.textContent = "Perfect Score!";
    resultMessage.textContent =
      "Incredible! You answered every question correctly.";
  } else if (score >= 6) {
    resultEmoji.textContent = "🌟";
    resultHeading.textContent = "Amazing Work!";
    resultMessage.textContent =
      "Excellent job! You really know your web development basics.";
  } else if (score >= 4) {
    resultEmoji.textContent = "🎉";
    resultHeading.textContent = "Great Effort!";
    resultMessage.textContent =
      "You're making progress. Keep learning and practising!";
  } else {
    resultEmoji.textContent = "🚀";
    resultHeading.textContent = "Keep Growing!";
    resultMessage.textContent =
      "Every attempt helps you learn. Try again and beat your score!";
  }
}

// Return to the welcome screen
function goHome() {
  stopTimer();

  currentIndex = 0;
  score = 0;

  quizScreen.hidden = true;
  resultScreen.hidden = true;
  startScreen.hidden = false;

  screenTitle.textContent = "Ready to play?";
  progressFill.style.width = "0%";
  progressTrack.setAttribute("aria-valuenow", 0);
  scoreDisplay.textContent = "0";
  timer.classList.remove("warning");
}
