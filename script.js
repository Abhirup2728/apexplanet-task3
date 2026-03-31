// QUIZ DATA
let quiz = [
  {
    question: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Tech Machine Language", "Hyper Tool Multi Language"],
    answer: 0
  },
  {
    question: "CSS is used for?",
    options: ["Structure", "Styling", "Logic"],
    answer: 1
  },
  {
    question: "JavaScript is used for?",
    options: ["Styling", "Logic", "Database"],
    answer: 1
  },
  {
    question: "Which is a frontend language?",
    options: ["Python", "Java", "JavaScript"],
    answer: 2
  },
  {
    question: "Which tag is used for paragraph?",
    options: ["<h1>", "<p>", "<div>"],
    answer: 1
  }
];

let current = 0;
let score = 0;

// LOAD QUESTION
function loadQuestion() {
  let q = quiz[current];
  document.getElementById("question").innerText = q.question;

  let optionsHTML = "";
  q.options.forEach((opt, index) => {
    optionsHTML += `<button onclick="selectAnswer(${index})">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;
}

loadQuestion();

// SELECT ANSWER
function selectAnswer(index) {
  if (index === quiz[current].answer) {
    score++;
  }
}

// NEXT
function nextQuestion() {
  if (current < quiz.length - 1) {
    current++;
    loadQuestion();
  } else {
    document.getElementById("score").innerText = "Final Score: " + score;
  }
}

// PREVIOUS
function prevQuestion() {
  if (current > 0) {
    current--;
    loadQuestion();
  }
}


// API CALL (JOKE)
function getJoke() {
  let jokeBox = document.getElementById("joke");

  jokeBox.innerText = "Loading...";

  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      jokeBox.innerText = data.setup + " 😂 " + data.punchline;
    })
    .catch(() => {
      jokeBox.innerText = "Failed to load joke!";
    });
}