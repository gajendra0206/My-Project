import "../styles/graph.css";
import { generatePlotData } from "../javascript/graph";
import { useState } from "react";

function Graphplotter() {
  const [equation, setEquation] = useState("");
  const [xMin, setXMin] = useState(-10);
  const [xMax, setXMax] = useState(10);
  const [error, setError] = useState("");

  const handlePlot = () => {
    const data = generatePlotData(equation, Number(xMin), Number(xMax));

    if (data.error) {
      setError(data.error);
      window.Plotly.purge("graph");
      return;
    }

    setError("");
    window.Plotly.newPlot("graph", [data.trace], data.layout);
  };

  return (
    <>
      <div className="graph-container">
        <h2>Function Plotter</h2>

        <label htmlFor="equation" className="graph-label">Enter Function (use x):</label>
        <input
        className="graph-input"
          id="equation"
          type="text"
          placeholder="e.g. sin(x), x^2, log(x), exp(-x)"
          value={equation}
          onChange={(e) => setEquation(e.target.value)}
        />

        <label htmlFor="xMin"className="graph-label">X-axis Min:</label>
        <input
        className="graph-input"
          id="xMin"
          type="number"
          value={xMin}
          onChange={(e) => setXMin(e.target.value)}
        />

        <label htmlFor="xMax"className="graph-label">X-axis Max:</label>
        <input
        className="graph-input"
          id="xMax"
          type="number"
          value={xMax}
          onChange={(e) => setXMax(e.target.value)}
        />

        <button onClick={handlePlot} className="graph-btn">Plot Function</button>

        {error && <p className="error">{error}</p>}

        <div id="graph"></div>
      </div>
    </>
  );
}

export default Graphplotter;
