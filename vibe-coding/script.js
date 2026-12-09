// Quiz Master game logic

// ---------- Settings ----------
const TIME_PER_QUESTION = 15; // seconds
const NEXT_DELAY = 1000; // ms to wait before the next question
const HIGH_SCORE_KEY = "quizMasterHighScore";

// ---------- DOM elements ----------
const startBtn = document.getElementById("start-btn");
const playAgainBtn = document.getElementById("play-again-btn");
const startHighScoreEl = document.getElementById("start-high-score");
const questionNumberEl = document.getElementById("question-number");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const answerButtons = document.querySelectorAll(".answer-btn");
const finalScoreEl = document.getElementById("final-score");
const resultHighScoreEl = document.getElementById("result-high-score");
const newRecordEl = document.getElementById("new-record");

// ---------- Game state ----------
let currentIndex = 0; // which question we are on
let score = 0; // number of correct answers
let timeLeft = TIME_PER_QUESTION;
let timerId = null; // id from setInterval
let answered = false; // lock: true once the current question is answered

// ---------- Screens ----------
function showScreen(id) {
  const screens = ["start-screen", "question-screen", "result-screen"];
  screens.forEach(function (screenId) {
    document.getElementById(screenId).classList.add("hidden");
  });
  document.getElementById(id).classList.remove("hidden");
}

// ---------- High score ----------
function getHighScore() {
  return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
}

function showHighScore() {
  const highScore = getHighScore();
  startHighScoreEl.textContent = highScore;
  resultHighScoreEl.textContent = highScore;
}

// ---------- Game flow ----------
function startQuiz() {
  currentIndex = 0;
  score = 0;
  newRecordEl.classList.add("hidden");
  showScreen("question-screen");
  showQuestion();
}

function showQuestion() {
  answered = false;
  const q = questions[currentIndex];

  questionNumberEl.textContent = (currentIndex + 1) + "/" + questions.length;
  questionTextEl.textContent = q.question;

  answerButtons.forEach(function (button, i) {
    button.textContent = q.answers[i];
    button.classList.remove("correct", "wrong");
    button.disabled = false;
  });

  startTimer();
}

// ---------- Timer ----------
function startTimer() {
  clearInterval(timerId); // never let two timers run at once
  timeLeft = TIME_PER_QUESTION;
  updateTimerDisplay();

  timerId = setInterval(function () {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
      handleTimeout();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function updateTimerDisplay() {
  timerEl.textContent = timeLeft;
  // turn the timer red for the last 5 seconds
  timerEl.classList.toggle("timer-warning", timeLeft <= 5);
}

// ---------- Answering ----------
function handleAnswer(index) {
  if (answered) return; // only the first click counts
  answered = true;
  stopTimer();

  if (index === questions[currentIndex].correct) {
    score++;
  }

  revealAnswer(index);
  setTimeout(nextQuestion, NEXT_DELAY);
}

function handleTimeout() {
  if (answered) return;
  answered = true;
  stopTimer();

  revealAnswer(-1); // -1 = nothing was clicked, just show the right answer
  setTimeout(nextQuestion, NEXT_DELAY);
}

function revealAnswer(clickedIndex) {
  const correctIndex = questions[currentIndex].correct;

  answerButtons.forEach(function (button, i) {
    button.disabled = true;
    if (i === correctIndex) {
      button.classList.add("correct");
    } else if (i === clickedIndex) {
      button.classList.add("wrong");
    }
  });
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    endQuiz();
  }
}

// ---------- End ----------
function endQuiz() {
  stopTimer();

  if (score > getHighScore()) {
    localStorage.setItem(HIGH_SCORE_KEY, score);
    newRecordEl.classList.remove("hidden");
  }

  finalScoreEl.textContent = score;
  showHighScore();
  showScreen("result-screen");
}

// ---------- Event listeners ----------
startBtn.addEventListener("click", startQuiz);
playAgainBtn.addEventListener("click", startQuiz);

answerButtons.forEach(function (button, i) {
  button.addEventListener("click", function () {
    handleAnswer(i);
  });
});

// ---------- On page load ----------
showHighScore();
