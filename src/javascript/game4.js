// bubbleMathLogic.js

export const generateBubbleQuestion = () => {
  const operators = ["+", "-"];
  const operator = operators[Math.floor(Math.random() * operators.length)];

  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;

  const question = `${a} ${operator} ${b}`;
  const answer = operator === "+" ? a + b : a - b;

  const options = new Set();
  options.add(answer);

  while (options.size < 4) {
    options.add(Math.floor(Math.random() * 20));
  }

  return {
    question,
    answer,
    options: Array.from(options).sort(() => Math.random() - 0.5),
  };
};
