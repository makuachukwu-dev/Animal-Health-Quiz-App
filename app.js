//  quiz questions

const questions = [
  {
    question: "What organ is primarily affected by rabies?",
    options: ["Heart", "Brain", "Liver", "Kidney"],
    answer: "Brain"
  },
  {
    question: "Which of these is a common sign of rabies in dogs?",
    options: ["Excessive salivation", "Hair loss", "Weight loss", "Anaemia"],
    answer: "Excessive salivation"
  },
  {
    question: "What condition is caused by a deficiency of calcium or vitamin D in animals?",
    options: ["Rickets", "Diabetes", "Pica", "Hypovolaemia"],
    answer: "Rickets"
  },
  {
    question: "What is the purpose of vaccination in animals?",
    options: ["To cure diseases", "To improve body condition", "To prevent diseases", "To improve appetite"],
    answer: "To prevent diseases"
  },
  {
    question: "Which animal is a common host for rabies transmission?",
    options: ["Goat", "Dog", "Fish", "Chicken"],
    answer: "Dog"
  },
  {
    question: "What is the normal body temperature of a dog (approximately)?",
    options: ["28°C", "38°C", "45°C", "50°C"],
    answer: "38°C"
  },
  {
    question: "Which organ produces insulin in animals?",
    options: ["Heart", "Liver", "Pancreas", "Lung"],
    answer: "Pancreas"
  },
  {
    question: "Which disease in animals is caused by a virus and affects the nervous system?",
    options: ["Anthrax", "Rabies", "Mange", "Dermatitis"],
    answer: "Rabies"
  },
  {
    question: "Which of these is a bacterial disease?",
    options: ["Malaria", "Rabies", "Anthrax", "Flu"],
    answer: "Anthrax"
  },
  {
    question: "What is a common sign of dehydration in animals?",
    options: ["Sunken eyes", "Bright coat", "Irritability", "Pale membranes"],
    answer: "Sunken eyes"
  }
];



let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = [];



// DOM 

const introPage = document.getElementById("intro-page");
const quizPage = document.getElementById("quiz-page");
const resultPage = document.getElementById("result-page");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

const questioninput = document.getElementById("question");
const optionsinput = document.getElementById("options");
const progressinput = document.getElementById("progress");



// quiz starts

startBtn.addEventListener("click", function () {
  introPage.style.display = "none";
  quizPage.style.display = "block";

  showQuestion();
}

);



// function to show questions

function showQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questioninput.innerText = currentQuestion.question;

  optionsinput.innerHTML = "";

  currentQuestion.options.forEach(option => {
    const button = document.createElement("button");
    button.innerText = option;

    // highlight ans
    if (selectedAnswers[currentQuestionIndex] === option) {
      button.classList.add("selected");
    }

    // store answer 
    button.addEventListener("click", function () {
      selectedAnswers[currentQuestionIndex] = option;
      showQuestion(); 
    }

    );

    optionsinput.appendChild(button);
  }
);

  progressinput.innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;


  // next button diabling
  if (selectedAnswers[currentQuestionIndex]) {
    nextBtn.disabled = false;
  } 
  else {
    nextBtn.disabled = true;
}

  // previous btn disabling
  if (currentQuestionIndex === 0) {
    prevBtn.disabled = true;
  } 
  else {
    prevBtn.disabled = false;
 }

}



// next button
nextBtn.addEventListener("click", function () {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    calculateScore();
    showResult();
  }
} 

);



// previous btn
prevBtn.addEventListener("click", function () {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    showQuestion();
  }
}
);



// calc. score
function calculateScore() {
  score = 0;

  for (let i = 0; i < questions.length; i++) {
    if (selectedAnswers[i] === questions[i].answer) {
      score++;
    }
  }
}



// to show result
function showResult() {
  quizPage.style.display = "none";
  resultPage.style.display = "block";

  document.getElementById("score").innerText =
    `You scored ${score} / ${questions.length}`;
}