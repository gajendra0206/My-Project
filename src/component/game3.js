import React, { useState, useEffect } from "react";
import { generateQuestion, saveHighScore, getHighScores } from "../javascript/game3";
import "../styles/game3.css";

function Game3 ({  difficulty }) {
  const [questionData, setQuestionData] = useState(generateQuestion(difficulty));
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (gameOver) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer);
          handleSubmit(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [questionData, gameOver]);

  const handleSubmit = (timeout = false) => {
    if (gameOver) return;
    let correct = false;
    if (!timeout && parseFloat(userAnswer).toFixed(2) === parseFloat(questionData.answer).toFixed(2)) {
      correct = true;
      setScore(score + 1);
    }

    setFeedback(correct ? "Correct! 🎉" : `Wrong 😢 Correct: ${questionData.answer}`);
    setAttempts(attempts + 1);
    setUserAnswer("");
    setTimeLeft(15);

    if (attempts + 1 >= 10) { // 10 questions per game
      setGameOver(true);
      saveHighScore(score + (correct ? 1 : 0));
    } else {
      setQuestionData(generateQuestion(difficulty));
    }
  };

  const handleRestart = () => {
    setScore(0);
    setAttempts(0);
    setGameOver(false);
    setFeedback("");
    setTimeLeft(15);
    setQuestionData(generateQuestion(difficulty));
  };

  return (
    <div className="mathgame-container">
      <h1>Math Improvement Game</h1>
      <div className="score">Score: {score}</div>
      <div className="attempts">Attempts: {attempts}/10</div>
      <div className="timer">Time Left: {timeLeft}s</div>
      {!gameOver ? (
        <>
          <div className="question">{questionData.question}</div>
          <input
            type="number"
            placeholder="Enter answer"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
          />
          <button className="submit-btn" onClick={() => handleSubmit(false)}>Submit</button>
          {feedback && <div className="feedback">{feedback}</div>}
        </>
      ) : (
        <>
          <div className="feedback">Game Over! 🎮 Your score: {score}</div>
          <button className="restart-btn" onClick={handleRestart}>Play Again</button>
          <h3>Leaderboard (Top Scores)</h3>
          <ol>
            {getHighScores().map((s, idx) => <li key={idx}>{s}</li>)}
          </ol>
        </>
      )}
    </div>
  );
};

export default Game3;
