import "../styles/advanced.css";
import { calculateAdvancedStats } from "../javascript/advanced";
import { useState } from "react";

function Advancedstatistics() {
  const [xData, setXData] = useState("");
  const [yData, setYData] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    const data = calculateAdvancedStats(xData, yData);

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
      <h1>Advanced Statistics Calculator</h1>
      <p>
        Enter two datasets (X and Y) as comma-separated numbers of equal length.
      </p>

      <label htmlFor="xData" className="advancedstatistics-label">Dataset X:</label>
      <input
        className="advancedstatistics-input"
        id="xData"
        type="text"
        placeholder="e.g. 4, 8, 6, 5, 3"
        value={xData}
        onChange={(e) => setXData(e.target.value)}
      />

      <label htmlFor="yData"className="advancedstatistics-label"
>Dataset Y:</label>
      <input
        className="advancedstatistics-input"
        id="yData"
        type="text"
        placeholder="e.g. 10, 12, 8, 7, 6"
        value={yData}
        onChange={(e) => setYData(e.target.value)}
      />

      <button onClick={handleCalculate} className="advancedstatistics-btn">Calculate</button>

      {error && <p className="error">{error}</p>}

      {results && (
        <div className="advancedstatistics-results">
          <div className="result-item">
            <span>Covariance:</span> {results.covariance}
          </div>
          <div className="result-item">
            <span>Correlation Coefficient (r):</span> {results.correlation}
          </div>
          <div className="result-item">
            <span>Linear Regression:</span> {results.regression}
          </div>
          <div className="result-item">
            <span>Coefficient of Determination (R²):</span> {results.rSquared}
          </div>
          <div className="result-item">
            Z-Scores (X):
            <div className="zscore-list">{results.zScoresX.join(", ")}</div>
          </div>
          <div className="result-item">
            Z-Scores (Y):
            <div className="zscore-list">{results.zScoresY.join(", ")}</div>
          </div>
        </div>
      )}
    </>
  );
}

export default Advancedstatistics;
