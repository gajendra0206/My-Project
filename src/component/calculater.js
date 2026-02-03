import React, { useState } from "react";
import { calculate, deleteLast, squareNumber } from "../javascript/calculater";
import "../styles/calculater.css";

// New button layout for better arrangement
const buttons = [
  "C", "DEL", "%", "/",
  "7", "8", "9", "*",
  "4", "5", "6", "-",
  "1", "2", "3", "+",
  "0", ".", "x²", "="
];

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "=") {
      setInput(calculate(input).toString());
    } else if (value === "DEL") {
      setInput(deleteLast(input));
    } else if (value === "x²") {
      setInput(squareNumber(input));
    } else if (value === "C") {
      setInput("");
    } else {
      setInput((prev) => prev + value);
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator-display">{input || "0"}</div>
      <div className="calculator-buttons">
        {buttons.map((btn) => (
          <button
            key={btn}
            className={`btn 
              ${btn === "DEL" ? "del" : ""} 
              ${btn === "=" ? "equals" : ""} 
              ${btn === "C" ? "clear" : ""}`}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
