import React, { useState } from "react";
import { generateQuestion } from "../javascript/game1";
import "../styles/game1.css";

function Game1 ()  {
  const [questionData, setQuestionData] = useState(generateQuestion());
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");

  const handleAnswer = (option) => {
    setSelected(option);
    if (option === questionData.answer) {
      setScore(score + 1);
      setFeedback("Correct! 🎉");
    } else {
      setFeedback(`Wrong! 😢 Correct: ${questionData.answer}`);
    }

    // Load next question after 1.5s
    setTimeout(() => {
      setQuestionData(generateQuestion());
      setSelected(null);
      setFeedback("");
    }, 1500);
  };

  return (
    <div className="quiz-container">
      <h1>Math Quiz Game</h1>
      <div className="score">Score: {score}</div>
      <div className="question1">{questionData.question}</div>
      <div className="options">
        {questionData.options.map((option, index) => (
          <button
            key={index}
            className={`option-btn ${
              selected
                ? option === questionData.answer
                  ? "correct"
                  : option === selected
                  ? "wrong"
                  : ""
                : ""
            }`}
            onClick={() => handleAnswer(option)}
            disabled={!!selected}
          >
            {option}
          </button>
        ))}
      </div>
      {feedback && <div className="feedback">{feedback}</div>}
    </div>
  );
};

export default Game1;
