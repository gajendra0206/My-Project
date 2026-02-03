import React, { useState } from "react";
import { generateRandomNumber, checkGuess } from "../javascript/game2";
import "../styles/game2.css";

function Game2 ({ goBack }) {
  const [targetNumber, setTargetNumber] = useState(generateRandomNumber());
  const [guess, setGuess] = useState("");
  const [feedback, setFeedback] = useState("");
  const [attempts, setAttempts] = useState(0);

  const handleGuess = () => {
    const numGuess = parseInt(guess);
    if (isNaN(numGuess)) return;

    setFeedback(checkGuess(numGuess, targetNumber));
    setAttempts(attempts + 1);
    setGuess("");
  };

  const handleRestart = () => {
    setTargetNumber(generateRandomNumber());
    setGuess("");
    setFeedback("");
    setAttempts(0);
  };

  return (
    <div className="game-container">
      <h2>Guess the Number</h2>
      <input
      className="game-input"
        type="number"
        placeholder="Enter your guess"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
      />
      <button className="guess-btn" onClick={handleGuess}>Guess</button>
      <div className="feedback">{feedback}</div>
      <div className="attempts">Attempts: {attempts}</div>
      <button className="restart-btn" onClick={handleRestart}>Restart</button>
    </div>
  );
};

export default Game2;
