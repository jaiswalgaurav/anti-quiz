const topics = [
  {
    id: "gk",
    name: "General Knowledge",
    icon: "🌍",
    questions: [
      {
        q: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        a: 2,
      },
      {
        q: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        a: 1,
      },
      {
        q: "Who wrote 'Romeo and Juliet'?",
        options: [
          "Charles Dickens",
          "William Shakespeare",
          "Jane Austen",
          "Mark Twain",
        ],
        a: 1,
      },
      {
        q: "What is the largest mammal in the world?",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
        a: 1,
      },
      {
        q: "Which element has the chemical symbol 'O'?",
        options: ["Gold", "Oxygen", "Silver", "Iron"],
        a: 1,
      },
      {
        q: "In which year did World War II end?",
        options: ["1945", "1939", "1918", "1950"],
        a: 0,
      },
      {
        q: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Platinum"],
        a: 2,
      },
      {
        q: "Which country is home to the Kangaroo?",
        options: ["New Zealand", "South Africa", "Australia", "Brazil"],
        a: 2,
      },
      {
        q: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        a: 2,
      },
      {
        q: "What is the boiling point of water?",
        options: ["90°C", "100°C", "110°C", "120°C"],
        a: 1,
      },
    ],
  },
  {
    id: "science",
    name: "Science",
    icon: "🧬",
    questions: [
      {
        q: "What is the powerhouse of the cell?",
        options: [
          "Nucleus",
          "Mitochondria",
          "Ribosome",
          "Endoplasmic Reticulum",
        ],
        a: 1,
      },
      {
        q: "What gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        a: 1,
      },
      {
        q: "What is the speed of light?",
        options: ["299,792 km/s", "150,000 km/s", "1,080 km/h", "Sound speed"],
        a: 0,
      },
      {
        q: "Which organ pumps blood throughout the body?",
        options: ["Brain", "Lungs", "Heart", "Liver"],
        a: 2,
      },
      {
        q: "What is the chemical formula for water?",
        options: ["CO2", "H2O", "O2", "NaCl"],
        a: 1,
      },
      {
        q: "What planet is closest to the sun?",
        options: ["Venus", "Mercury", "Earth", "Mars"],
        a: 1,
      },
      {
        q: "What is the study of fossils called?",
        options: ["Biology", "Paleontology", "Geology", "Botany"],
        a: 1,
      },
      {
        q: "Which part of the plant conducts photosynthesis?",
        options: ["Root", "Stem", "Leaf", "Flower"],
        a: 2,
      },
      {
        q: "What is the most abundant gas in Earth's atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Argon"],
        a: 1,
      },
      {
        q: "What force keeps us on the ground?",
        options: ["Magnetism", "Friction", "Gravity", "Tension"],
        a: 2,
      },
    ],
  },
  {
    id: "history",
    name: "History",
    icon: "📜",
    questions: [
      {
        q: "Who was the first President of the United States?",
        options: [
          "Thomas Jefferson",
          "Abraham Lincoln",
          "George Washington",
          "John Adams",
        ],
        a: 2,
      },
      {
        q: "In which year did the Titanic sink?",
        options: ["1912", "1905", "1920", "1898"],
        a: 0,
      },
      {
        q: "Who discovered America?",
        options: [
          "Christopher Columbus",
          "Vasco da Gama",
          "Marco Polo",
          "Ferdinand Magellan",
        ],
        a: 0,
      },
      {
        q: "Which empire built the Colosseum?",
        options: ["Greek", "Roman", "Egyptian", "Ottoman"],
        a: 1,
      },
      {
        q: "Who was known as the 'Maid of Orléans'?",
        options: [
          "Marie Curie",
          "Joan of Arc",
          "Queen Elizabeth I",
          "Cleopatra",
        ],
        a: 1,
      },
      {
        q: "When did the Berlin Wall fall?",
        options: ["1987", "1989", "1991", "1985"],
        a: 1,
      },
      {
        q: "Which ancient civilization built the pyramids?",
        options: ["Mayans", "Egyptians", "Incas", "Aztecs"],
        a: 1,
      },
      {
        q: "Who painted the Mona Lisa?",
        options: [
          "Vincent van Gogh",
          "Pablo Picasso",
          "Leonardo da Vinci",
          "Michelangelo",
        ],
        a: 2,
      },
      {
        q: "What was the name of the ship that brought the Pilgrims to America?",
        options: ["Santa Maria", "Mayflower", "Beagle", "Victoria"],
        a: 1,
      },
      {
        q: "Who was the first man to walk on the moon?",
        options: [
          "Buzz Aldrin",
          "Yuri Gagarin",
          "Neil Armstrong",
          "Michael Collins",
        ],
        a: 2,
      },
    ],
  },
  {
    id: "tech",
    name: "Technology",
    icon: "💻",
    questions: [
      {
        q: "What does CPU stand for?",
        options: [
          "Central Processing Unit",
          "Computer Personal Unit",
          "Central Process Utility",
          "Central Processor Unit",
        ],
        a: 0,
      },
      {
        q: "Who founded Microsoft?",
        options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
        a: 1,
      },
      {
        q: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "High Tech Modern Language",
          "Hyper Transfer Mark Language",
          "Home Tool Markup Language",
        ],
        a: 0,
      },
      {
        q: "Which company makes the iPhone?",
        options: ["Samsung", "Google", "Apple", "Sony"],
        a: 2,
      },
      {
        q: "What is the main function of RAM?",
        options: [
          "Long-term storage",
          "Short-term memory",
          "Processing graphics",
          "Cooling the system",
        ],
        a: 1,
      },
      {
        q: "What does 'www' stand for?",
        options: [
          "World Wide Web",
          "World Web Wide",
          "Wide World Web",
          "Web World Wide",
        ],
        a: 0,
      },
      {
        q: "Which language is primarily used for web styling?",
        options: ["HTML", "Python", "CSS", "Java"],
        a: 2,
      },
      {
        q: "What is the name of Google's mobile operating system?",
        options: ["iOS", "Windows", "Android", "Symbian"],
        a: 2,
      },
      {
        q: "What does USB stand for?",
        options: [
          "Universal Serial Bus",
          "United Serial Bus",
          "Universal System Bus",
          "United System Bus",
        ],
        a: 0,
      },
      {
        q: "Which social media platform has a bird logo?",
        options: ["Facebook", "Instagram", "Twitter (X)", "Snapchat"],
        a: 2,
      },
    ],
  },
];

// State
let currentTopic = null;
let currentQuestionIndex = 0;
let score = 0;
let timer = document.querySelector("#timer");

// function timer() {
//   let timerleft = 20;
//   timer.textContent = timerleft;
//   let interval = setInterval(() => {
//     if (timerleft == 0) {
//       clearInterval(interval);
//       alert("Time's up!");
//       nextQuestion();
//     } else {
//       timerleft--;
//       timer.textContent = timerleft;
//     }
//   }, 1000);
// }

// DOM Elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const topicsGrid = document.querySelector(".topics-grid");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const topicBadge = document.getElementById("topic-badge");
const questionCounter = document.getElementById("question-counter");
const progressFill = document.getElementById("progress-fill");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");
const customTopicInput = document.getElementById("custom-topic-input");
const difficultySelect = document.getElementById("difficulty-select");
const generateBtn = document.getElementById("generate-btn");

// Initialize
function init() {
  renderTopics();
  restartBtn.addEventListener("click", goHome);
  nextBtn.addEventListener("click", nextQuestion);
  generateBtn.addEventListener("click", handleCustomQuiz);
}

function renderTopics() {
  topicsGrid.innerHTML = "";
  topics.forEach((topic) => {
    const card = document.createElement("div");
    card.className = "topic-card";
    card.innerHTML = `
            <span class="topic-icon">${topic.icon}</span>
            <div class="topic-name">${topic.name}</div>
        `;
    card.addEventListener("click", () => startQuiz(topic));
    topicsGrid.appendChild(card);
  });
}

function startQuiz(topic) {
  currentTopic = topic;
  currentQuestionIndex = 0;
  score = 0;

  welcomeScreen.classList.add("hidden");
  welcomeScreen.classList.remove("active");

  quizScreen.classList.remove("hidden");
  setTimeout(() => quizScreen.classList.add("active"), 50);

  topicBadge.textContent = topic.name;
  loadQuestion();
}

function loadQuestion() {
  const question = currentTopic.questions[currentQuestionIndex];

  questionText.textContent = question.q;
  questionCounter.textContent = `${currentQuestionIndex + 1}/${
    currentTopic.questions.length
  }`;

  const progress = (currentQuestionIndex / currentTopic.questions.length) * 100;
  progressFill.style.width = `${progress}%`;

  optionsContainer.innerHTML = "";
  nextBtn.classList.add("hidden");

  question.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => selectOption(index, btn));
    optionsContainer.appendChild(btn);
  });
}

function selectOption(selectedIndex, btn) {
  // Disable all buttons
  const buttons = optionsContainer.querySelectorAll(".option-btn");
  buttons.forEach((b) => (b.disabled = true));

  const correctIndex = currentTopic.questions[currentQuestionIndex].a;

  if (selectedIndex === correctIndex) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    // Highlight correct answer
    buttons[correctIndex].classList.add("correct");
  }

  nextBtn.classList.remove("hidden");

  // Update progress bar to show completion of this question
  const progress =
    ((currentQuestionIndex + 1) / currentTopic.questions.length) * 100;
  progressFill.style.width = `${progress}%`;
}

function nextQuestion() {
  currentQuestionIndex++;

  if (currentQuestionIndex < currentTopic.questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  quizScreen.classList.add("hidden");
  quizScreen.classList.remove("active");

  resultScreen.classList.remove("hidden");
  setTimeout(() => resultScreen.classList.add("active"), 50);

  finalScore.textContent = score;

  if (score === 10) {
    resultMessage.textContent = "Perfect Score! You're a genius! 🌟";
  } else if (score >= 7) {
    resultMessage.textContent = "Great job! Keep it up! 🎉";
  } else if (score >= 4) {
    resultMessage.textContent = "Not bad, but you can do better! 👍";
  } else {
    resultMessage.textContent = "Better luck next time! 📚";
  }
}

function goHome() {
  resultScreen.classList.add("hidden");
  resultScreen.classList.remove("active");

  welcomeScreen.classList.remove("hidden");
  setTimeout(() => welcomeScreen.classList.add("active"), 50);

  currentTopic = null;
  currentQuestionIndex = 0;
  score = 0;
}

async function handleCustomQuiz() {
  const topicName = customTopicInput.value.trim();
  const difficulty = difficultySelect.value;

  if (!topicName) {
    alert("Please enter a topic!");
    return;
  }

  const originalText = generateBtn.textContent;
  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const questions = generateMockQuestions(topicName, difficulty);

  const customTopic = {
    id: "custom",
    name: topicName,
    icon: "✨",
    questions: questions,
  };

  startQuiz(customTopic);

  generateBtn.disabled = false;
  generateBtn.textContent = originalText;
}

function generateMockQuestions(topic, difficulty) {
  return Array.from({ length: 5 }, (_, i) => ({
    q: `What is a key fact about ${topic}? (Question ${i + 1})`,
    options: [
      `It is related to ${difficulty} level concepts.`,
      `It involves ${topic} theory.`,
      `It is a common misconception about ${topic}.`,
      `None of the above.`,
    ],
    a: Math.floor(Math.random() * 4),
  }));
}

// Start the app
init();
