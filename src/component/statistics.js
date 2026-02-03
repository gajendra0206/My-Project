import "../styles/statistics.css";
import { calculateAll } from "../javascript/statistics";
import { useState } from "react";

function Statistics() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    const data = calculateAll(input);

    if (data.error) {
      setError(data.error);
      setResults(null);
    } else {
      setError("");
      setResults(data);
    }
  };

  return (
    <>
<div className="statistics">
      <h1>Statistics Formula Calculator</h1>

      <p>
        Enter numbers separated by commas (e.g. <strong>4, 5, 7, 2, 9</strong>)
      </p>

      <input
      className="statistics-input"
        type="text"
        placeholder="Enter numbers..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleCalculate}>Calculate</button></div>

      {error && <p className="error">{error}</p>}

      {results && (
        <section className="statistics-results">
          <h2>Results</h2>
          <div className="statistics-result">Mean: {results.mean}</div>
          <div className="statistics-result">Median: {results.median}</div>
          <div className="statistics-result">Mode: {results.mode}</div>
          <div className="statistics-result">Range: {results.range}</div>
          <div className="statistics-result">Variance: {results.variance}</div>
          <div className="statistics-result">Standard Deviation: {results.stdDev}</div>
        </section>
      )}
    </>
  );
}

export default Statistics;
