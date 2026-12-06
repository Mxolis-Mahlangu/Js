
const questions = [
  {
    category: "JavaScript",
    question: "What keyword is used to declare a constant?",
    choices: ["var", "let", "const"],
    answer: "const"
  },
  {
    category: "JavaScript",
    question: "Which method adds an element to the end of an array?",
    choices: ["pop()", "push()", "shift()"],
    answer: "push()"
  },
  {
    category: "HTML",
    question: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    category: "CSS",
    question: "Which property changes the text color?",
    choices: ["font-size", "background", "color"],
    answer: "color"
  },
  {
    category: "Programming",
    question: "Which data type represents true or false?",
    choices: ["String", "Number", "Boolean"],
    answer: "Boolean"
  }
]

const getRandomQuestion = (questions) =>{
  const randomIndex = Math.floor(Math.random() * questions.length);
  return questions[randomIndex];
}

const getRandomComputerChoice = (choices) => {
  const randomChoice = Math.floor(Math.random() * choices.length);
  return choices[randomChoice];
};

function getResults(question, computer) {
  if (computer === question.answer) {
    return "The computer's choice is correct!";
  } else
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
}

