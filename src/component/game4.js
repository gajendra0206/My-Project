import React, { useState } from "react";
import { generateBubbleQuestion } from "../javascript/game4";
import "../styles/game4.css";



function Game4 ()  {
  const [data, setData] = useState(generateBubbleQuestion());
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  const popBubble = (value) => {
    if (value === data.answer) {
      setScore(score + 1);
      setMessage("🎉 Correct!");
    } else {
      setMessage("❌ Try Again!");
    }

    setTimeout(() => {
      setMessage("");
      setData(generateBubbleQuestion());
    }, 1200);
  };

  return (
    <div className="bubble-game-container">
      <h1>Bubble Math </h1>
      <p className="question">{data.question}</p>
      <div className="score">Score: {score}</div>

      <div className="bubble-area">
        {data.options.map((num, index) => (
          <div
            key={index}
            className="bubble"
            onClick={() => popBubble(num)}
          >
            {num}
          </div>
        ))}
      </div>

      {message && <div className="message">{message}</div>}
    </div>
  );
};


export default Game4;
