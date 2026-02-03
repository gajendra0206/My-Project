// mathLogic.js

// Generate a random math question based on difficulty
export const generateQuestion = (difficulty = "easy") => {
  let maxNumber;
  switch (difficulty) {
    case "easy":
      maxNumber = 10;
      break;
    case "medium":
      maxNumber = 50;
      break;
    case "hard":
      maxNumber = 100;
      break;
    default:
      maxNumber = 20;
  }

  const operators = ["+", "-", "*", "/"];
  const operator = operators[Math.floor(Math.random() * operators.length)];

  let a = Math.floor(Math.random() * maxNumber) + 1;
  let b = Math.floor(Math.random() * maxNumber) + 1;

  if (operator === "/") b = Math.floor(Math.random() * (maxNumber - 1)) + 1;

  const question = `${a} ${operator} ${b}`;
  const answer = eval(question).toFixed(2);

  return { question, answer };
};

// Save high score in localStorage
export const saveHighScore = (score) => {
  const highScores = JSON.parse(localStorage.getItem("highScores") || "[]");
  highScores.push(score);
  highScores.sort((a, b) => b - a);
  localStorage.setItem("highScores", JSON.stringify(highScores.slice(0, 5))); // Top 5
};

// Get high scores
export const getHighScores = () => {
  return JSON.parse(localStorage.getItem("highScores") || "[]");
};
