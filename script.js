const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: [
      { text: "Java", correct: false },
      { text: "C", correct: false },
      { text: "JavaScript", correct: true },
      { text: "Python", correct: false }
    ]
  },
  {
    question: "What does CSS stand for?",
    answers: [
      { text: "Central Style Sheets", correct: false },
      { text: "Cascading Style Sheets", correct: true },
      { text: "Cascading Simple Sheets", correct: false },
      { text: "Cars SUVs Sailboats", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to link a JavaScript file?",
    answers: [
      { text: "<script>", correct: true },
      { text: "<js>", correct: false },
      { text: "<javascript>", correct: false },
      { text: "<link>", correct: false }
    ]
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Tech Modern Language", correct: false },
      { text: "Hyperlink and Text Management Language", correct: false },
      { text: "Home Tool Markup Language", correct: false }
    ]
  },
  {
    question: "Which HTML tag defines the largest heading?",
    answers: [
      { text: "<heading>", correct: false },
      { text: "<h6>", correct: false },
      { text: "<h1>", correct: true },
      { text: "<head>", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    answers: [
      { text: "text-color", correct: false },
      { text: "fgcolor", correct: false },
      { text: "color", correct: true },
      { text: "font-color", correct: false }
    ]
  },
  {
    question: "How do you write 'Hello World' in an alert box in JavaScript?",
    answers: [
      { text: "msg('Hello World');", correct: false },
      { text: "alertBox('Hello World');", correct: false },
      { text: "alert('Hello World');", correct: true },
      { text: "msgBox('Hello World');", correct: false }
    ]
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    answers: [
      { text: "class", correct: false },
      { text: "style", correct: true },
      { text: "font", correct: false },
      { text: "styles", correct: false }
    ]
  },
  {
    question: "Which CSS property controls the text size?",
    answers: [
      { text: "font-style", correct: false },
      { text: "text-size", correct: false },
      { text: "font-size", correct: true },
      { text: "text-style", correct: false }
    ]
  },
  {
    question: "How do you select an element with id 'demo' in CSS?",
    answers: [
      { text: ".demo", correct: false },
      { text: "#demo", correct: true },
      { text: "*demo", correct: false },
      { text: "demo", correct: false }
    ]
  },
  {
    question: "How do you select elements with class name 'test' in CSS?",
    answers: [
      { text: "#test", correct: false },
      { text: ".test", correct: true },
      { text: "*test", correct: false },
      { text: "test", correct: false }
    ]
  },
  {
    question: "Which symbol is used for single-line comments in JavaScript?",
    answers: [
      { text: "//", correct: true },
      { text: "<!--", correct: false },
      { text: "/*", correct: false },
      { text: "#", correct: false }
    ]
  },
  {
    question: "Which HTML element is used to specify a footer for a document or section?",
    answers: [
      { text: "<bottom>", correct: false },
      { text: "<footer>", correct: true },
      { text: "<section>", correct: false },
      { text: "<end>", correct: false }
    ]
  },
  {
    question: "Which property is used in CSS to change the background color?",
    answers: [
      { text: "bgcolor", correct: false },
      { text: "background-color", correct: true },
      { text: "color", correct: false },
      { text: "background-style", correct: false }
    ]
  },
  {
    question: "Which keyword declares a constant variable in JavaScript?",
    answers: [
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: true },
      { text: "static", correct: false }
    ]
  },
  {
    question: "What is the correct HTML element for inserting a line break?",
    answers: [
      { text: "<break>", correct: false },
      { text: "<lb>", correct: false },
      { text: "<br>", correct: true },
      { text: "<newline>", correct: false }
    ]
  },
  {
    question: "Which CSS property is used to create space inside an element's border?",
    answers: [
      { text: "margin", correct: false },
      { text: "padding", correct: true },
      { text: "spacing", correct: false },
      { text: "border-spacing", correct: false }
    ]
  },
  {
    question: "Which JavaScript method converts a JSON string into a JavaScript object?",
    answers: [
      { text: "JSON.stringify()", correct: false },
      { text: "JSON.parse()", correct: true },
      { text: "JSON.toObject()", correct: false },
      { text: "JSON.convert()", correct: false }
    ]
  },
  {
    question: "Which HTML attribute specifies an alternate text for an image?",
    answers: [
      { text: "title", correct: false },
      { text: "src", correct: false },
      { text: "alt", correct: true },
      { text: "longdesc", correct: false }
    ]
  },
  {
    question: "Which CSS display value enables a flexible box layout?",
    answers: [
      { text: "block", correct: false },
      { text: "inline", correct: false },
      { text: "flex", correct: true },
      { text: "table", correct: false }
    ]
  },
  {
    question: "Which operator checks both value and data type equality in JavaScript?",
    answers: [
      { text: "==", correct: false },
      { text: "===", correct: true },
      { text: "=", correct: false },
      { text: "!=", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to create an unordered (bulleted) list?",
    answers: [
      { text: "<ol>", correct: false },
      { text: "<ul>", correct: true },
      { text: "<li>", correct: false },
      { text: "<list>", correct: false }
    ]
  },
  {
    question: "How do you add a comment in a CSS file?",
    answers: [
      { text: "// this is a comment", correct: false },
      { text: "/* this is a comment */", correct: true },
      { text: "<!-- this is a comment -->", correct: false },
      { text: "' this is a comment", correct: false }
    ]
  },
  {
    question: "Which JavaScript method adds one or more elements to the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "concat()", correct: false }
    ]
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<url>", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = `${currentQuestionIndex + 1}. ${currentQuestion.question}`;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  } else {
    startQuiz();
  }
});

startQuiz();