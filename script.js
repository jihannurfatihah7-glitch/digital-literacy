
const levels = ["A1", "A2", "B1", "B2", "C1"];

const questions = [
  {
    question: "What is the main purpose of reading?",
    options: [
      "To understand information",
      "To sleep",
      "To play games",
      "To cook food"
    ],
    answer: 0
  },
  {
    question: "Choose the correct sentence.",
    options: [
      "She go to school.",
      "She goes to school.",
      "She going school.",
      "She gone school."
    ],
    answer: 1
  },
  {
    question: "What does 'improve' mean?",
    options: [
      "To make something better",
      "To make something worse",
      "To forget something",
      "To stop learning"
    ],
    answer: 0
  }
];

let currentQuestion = 0;
let score = 0;
let selected = null;
let currentType = "";
let currentLevel = "";

function toggleMenu() {
  document.getElementById("navigation").classList.toggle("show");
}

function saveIdentity() {
  const name = document.getElementById("studentName").value.trim();
  const studentClass = document.getElementById("studentClass").value.trim();

  if (!name || !studentClass) {
    alert("Please enter your name and class!");
    return;
  }

  localStorage.setItem("studentName", name);
  localStorage.setItem("studentClass", studentClass);

  document.getElementById("welcome").textContent =
    `Welcome, ${name}! Happy learning!`;
}

function createCards() {
  const reading = document.getElementById("readingCards");
  const listening = document.getElementById("listeningCards");

  levels.forEach(level => {
    reading.innerHTML += `
      <div class="card">
        <span class="level">LEVEL ${level}</span>
        <h3>Reading ${level}</h3>
        <p>Improve your reading comprehension with different texts.</p>
        <button onclick="startQuiz('Reading','${level}')">
          Start Reading →
        </button>
      </div>
    `;

    listening.innerHTML += `
      <div class="card">
        <span class="level">LEVEL ${level}</span>
        <h3>Listening ${level}</h3>
        <p>Practice understanding spoken English.</p>
        <button onclick="startQuiz('Listening','${level}')">
          Start Listening →
        </button>
      </div>
    `;
  });
}

function startQuiz(type, level) {
  currentType = type;
  currentLevel = level;
  currentQuestion = 0;
  score = 0;

  document.getElementById("quizModal").style.display = "flex";
  document.getElementById("quizLevel").textContent =
    `${type} • LEVEL ${level}`;

  document.getElementById("quizTitle").textContent =
    `${type} Practice`;

  showQuestion();
}

function showQuestion() {
  selected = null;

  const q = questions[currentQuestion];

  document.getElementById("quizContent").innerHTML = `
    <p>Question ${currentQuestion + 1} of ${questions.length}</p>
    <div class="question"><strong>${q.question}</strong></div>
    ${q.options.map((option, index) => `
      <label class="option">
        <input type="radio" name="answer" value="${index}">
        ${option}
      </label>
    `).join("")}
  `;

  document.getElementById("nextBtn").textContent =
    currentQuestion === questions.length - 1 ? "Submit →" : "Next →";
}

function nextQuestion() {
  const answer = document.querySelector('input[name="answer"]:checked');

  if (!answer) {
    alert("Please select an answer first!");
    return;
  }

  if (Number(answer.value) === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  const finalScore = Math.round(score / questions.length * 100);

  const attempts = JSON.parse(localStorage.getItem("attempts") || "[]");

  attempts.push({
    type: currentType,
    level: currentLevel,
    score: finalScore,
    date: new Date().toLocaleDateString()
  });

  localStorage.setItem("attempts", JSON.stringify(attempts));

  document.getElementById("quizContent").innerHTML = `
    <h2>Your Score: ${finalScore}/100</h2>
    <p>You answered ${score} out of ${questions.length} questions correctly.</p>
    <p>Thank you for practicing!</p>
    <button onclick="closeQuiz()">Finish</button>
  `;

  document.getElementById("nextBtn").style.display = "none";
  updateProgress();
}

function closeQuiz() {
  document.getElementById("quizModal").style.display = "none";
  document.getElementById("nextBtn").style.display = "inline-block";
  updateProgress();
}

function updateProgress() {
  const attempts = JSON.parse(localStorage.getItem("attempts") || "[]");
  const scores = attempts.map(item => item.score);

  document.getElementById("attempts").textContent = attempts.length;

  document.getElementById("highest").textContent =
    scores.length ? Math.max(...scores) : 0;

  document.getElementById("lowest").textContent =
    scores.length ? Math.min(...scores) : 0;

  document.getElementById("history").innerHTML = attempts.map(item => `
    <p>
      ${item.type} ${item.level} —
      Score: ${item.score} —
      ${item.date}
    </p>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  createCards();
  updateProgress();

  const name = localStorage.getItem("studentName");
  const studentClass = localStorage.getItem("studentClass");

  if (name) {
    document.getElementById("studentName").value = name;
    document.getElementById("studentClass").value = studentClass || "";
    document.getElementById("welcome").textContent =
      `Welcome back, ${name}!`;
  }
});
