const questions  = [
{
    question:"Cili eshte Kryeqyteti i Kosoves?",
    answers:[
        {text:"Parisi", correct:false},
        {text:"Berlini", correct:false},
        {text:"Prishtina",correct:true},
        {text:"Tirana",correct:false},
      ]
},

{
    question:"Me sa shtete kufizohet Kosova ?",
    answers:[
        { text:"Me 4", correct:true},
        {text:"Me 6",correct:false},
        {text:"Me 9", correct:false},
        {text:"Me 10", correct:false},
    ]  
},

{
    question:"Kush e krijoji Fcebook-un?",
    answers:[
        {text:"Bill Gates", correct:false},
        {text:"Mark Zuckerberg", correct:true},
        {text:"Elon Musk", correct:false},
        {text:"Tony Robbins", correct:false},
    ]
        
},
{
    question:"Sa banor ka Kosova?",
    answers:[
        {text:"2 milion",correct:false},
        {text:"3 milion",correct:false},
        {text:"5 milion",correct:false},
        {text:"1.67 milion",correct:true},
    ]
},

{
    question:"Sa shtete i ka e gjith bota?",
    answers:[
        {text:"195 shtete", correct:true},
        {text:"300 shtete" ,correct:false},
        {text:"150 shtete" ,correct:false},
        {text:"200 shtete",correct:false},
    ]},

{
    question:"Kush eshte njeriu me i pasur ne bote?",
    answers:[
        {text:"Tonny Robbins", correct:false},
        {text:"Jeff Bezzos", correct:false},
        {text:"Elon Musk",correct:true},
        {text:"Bill Gates", correct:false},
    ]
},
{
    question:"N cilin vit u shpik Interneti ?",
    answers:[
        {text:"1950", correct:false},
        {text:"2000", correct:false},
        {text:"1999", correct:false},
        {text:"1969", correct:true},
    ]
},

{
    question:"Cila gjuhe perdoret per te keijuar web faqe?",
    answers:[
        {text:"JavaScript", correct:true},
        {text:"Html,CSS", correct:false},
        {text:"Python",correct:false},
        {text:"C++",correct:false},
    ]
},

{
    question:"Kush e themeloi Microsoft?",
    answers:[
        {text:"Elon Musk", correct:false},
        {text:"Bill Gates", correct:true},
        {text:"Steve Jobs",correct:false},
        {text:"Jef Bezzos",correct:false},
    ]
},

{
    question:"Cila kafshe quhet Mbreti i Kafsheve ?",
    answers:[
        {text:"Tigri", correct:false},
        {text:"Leopradi", correct:false},
        {text:"Gepardi", correct:false},
        {text:"Luani", correct:true}, 
        ],
},

{
    question:"Cili planet eshte me afer Diellit?",
    answers:[
        {text:"Merkuri", correct:true},
        {text:"Venusi", correct:false},
        {text:"Toka", correct:false},
        {text:"Marsi", correct:false},
    ]
},

{
    question:"Kush e shpiku llampen elektrike?",
    answers:[
        {text:"Nikola Tesla", correct:false},
        {text:"Thomas Ediosn", correct:true},
        {text:"Albert Einstein", correct:false},
        {text:"Alexander Bell", correct:false},
]

},

{
    question:"Ne cilin kontinent ndodhet Egjipti?",
    answers:[
        {text:"Amerike", correct:false},
        {text:"Evrope",correct:false},
        {text:"Azi",correct:false},
        {text:"Afrike", correct:true},
        ]
},

{
    question:"Cila eshte kafsha ma e madhe ne Toke?",
    answers:[
        {text:"Balena Blu", correct:true},
        {text:"Elefanti",correct:false},
        {text:"Ariu polar",correct:false},
        {text:"Rinoçeronti", correct:false},
        ]

},

{
    question:"Sa orë ka një ditë?",
    answers:[
        {text:"15 ",correct:false},
        {text:"30", correct:false},
        {text:"24",correct:true},
        {text:"36",correct:false},
    ]
},

{
    question:"cili eshte Deti me i kripur ne bote",
    answers:[
        {text:"Deti Adriatik", correct:false},
        {text:"Deti Jon",correct:false},
        {text:"Deti i Kuq", correct:true},
        {text:"Deti i vdekur", correct:false},
    ]
},

{
    question:"Kur fillori lufta e dyte boterore?",
    answers:[
        {text:"1939", correct:true},
        {text:"1980",correct:false},
        {text:"1950",correct:false},
        {text:"1915",correct:false},
        ]

},

{
    question:"Cili eshte organi me i madh ne trupin e njeriut?",
    answers:[
        {text:"Melqia",correct:false},
        {text:"Lekura",correct:true},
        {text:"Mushkrite",correct:false},
        {text:"Zemra", correct:false},
    ]
},    
        

{
    question:"Cila eshte monedha zyrtare e Kosoves?",
    answers:[
        {text:"Pound",correct:false},
        {text:"Dollari", correct:false},
        {text:"Franga Zvicerrane", correct:false},
        {text:"Euro", correct:true},
    ]
},

{
    question:"Cili eshte shteti me i madh ne bote pe nga siperfaqja?",
    answers:[
       {text:"Russia", correct:true},
       {text:"SHBA",correct:false},
       {text:"Kina",correct:false},
       {text:"Anglia",correct:false},
    ]
},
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
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);

    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }

    button.addEventListener("click", selectAnswer);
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
  questionElement.innerHTML = `Rezultati juaj: ${score} nga ${questions.length}!`;
  nextButton.innerHTML = "Luaj Përsëri";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();










  