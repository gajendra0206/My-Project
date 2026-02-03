
export const calculate = (expression) => {
  try {
    // Replace % with /100 for percentage
    const sanitizedExpression = expression.replace(/%/g, "/100");

    // Evaluate the expression safely
    const result = Function(`"use strict"; return (${sanitizedExpression})`)();
    return result;
  } catch (error) {
    return "Error";
  }
};

// Delete last character
export const deleteLast = (input) => {
  if (!input) return "";
  return input.slice(0, -1);
};

// Square the current number (assumes the full input is a number)
export const squareNumber = (input) => {
  try {
    const number = parseFloat(input);
    if (isNaN(number)) return "Error";
    return (number * number).toString();
  } catch {
    return "Error";
  }
};
