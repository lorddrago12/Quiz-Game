const questions = [
  {
    category: "JavaScript",
    question: "What does 'const' declare?",
    choices: ["Variable", "Constant", "Function"],
    answer: "Constant"
  },
  {
    category: "JavaScript",
    question: "Which symbol is used for comments?",
    choices: ["//", "/*", "#"],
    answer: "//"
  },
  {
    category: "Web",
    question: "What does HTML stand for?",
    choices: ["HyperText Markup Language", "HighText Machine Language", "HyperText Main Links"],
    answer: "HyperText Markup Language"
  },
  {
    category: "Logic",
    question: "What is 1 + 1?",
    choices: ["1", "2", "3"],
    answer: "2"
  },
  {
    category: "Programming",
    question: "Is JavaScript case-sensitive?",
    choices: ["Yes", "No", "Sometimes"],
    answer: "Yes"
  }
];

// Returns a random question object from the provided array
function getRandomQuestion(questions) {
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
}

// Returns a random choice from the question's choices array
function getRandomComputerChoice(choices) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// Compares the computer's choice with the actual answer
function getResults(question, computerChoice) {
  if (computerChoice === question.answer) {
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
  }
}
