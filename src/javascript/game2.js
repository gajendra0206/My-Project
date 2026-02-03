// gameLogic.js

// Generate a random number between min and max
export const generateRandomNumber = (min = 1, max = 100) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Check the user's guess
export const checkGuess = (guess, target) => {
  if (guess < target) return "Too low! 📉";
  if (guess > target) return "Too high! 📈";
  return "Correct! 🎉";
};
