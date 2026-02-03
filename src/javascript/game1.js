// quizLogic.js

// Generate a single math question
export const generateQuestion = () => {
  const operators = ["+", "-", "*", "/"];
  const operator = operators[Math.floor(Math.random() * operators.length)];
  let a = Math.floor(Math.random() * 50) + 1;
  let b = Math.floor(Math.random() * 50) + 1;

  // Prevent division by zero
  if (operator === "/") b = Math.floor(Math.random() * 49) + 1;

  let question = `${a} ${operator} ${b}`;
  let answer = eval(question).toFixed(2); // Round to 2 decimals

  // Generate 3 random wrong options
  let options = new Set();
  options.add(answer);
  while (options.size < 4) {
    let wrong = (parseFloat(answer) + Math.floor(Math.random() * 20 - 10)).toFixed(2);
    if (wrong !== answer) options.add(wrong);
  }

  // Shuffle options
  options = Array.from(options).sort(() => Math.random() - 0.5);

  return { question, answer, options };
};
