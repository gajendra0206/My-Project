import "../styles/equation.css";
import { solveLinear, solveQuadratic } from "../javascript/equation";
import { useState } from "react";

function Equation() {
  const [type, setType] = useState("linear");
  const [values, setValues] = useState({});
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const handleInput = (e) => {
    setValues({ ...values, [e.target.id]: Number(e.target.value) });
  };

  const handleSolve = () => {
    let response;

    if (type === "linear") {
      response = solveLinear(values.a_linear, values.b_linear);
    } else {
      response = solveQuadratic(values.a_quad, values.b_quad, values.c_quad);
    }

    if (response.error) {
      setError(response.error);
      setOutput("");
    } else {
      setError("");
      setOutput(response.result);
    }
  };

  return (
    <div className="equation-container">
      <h2>Equation Solver</h2>

      <label htmlFor="type" className="equation-label">
        Choose Equation Type:
      </label>
      <select
        className="equation-input"
        id="type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      >
        <option value="linear">Linear (ax + b = 0)</option>
        <option value="quadratic">Quadratic (ax² + bx + c = 0)</option>
      </select>

      {type === "linear" && (
        <div>
          <label htmlFor="a_linear" className="equation-label">
            Coefficient a:
          </label>
          <input
            className="equation-input"
            type="number"
            id="a_linear"
            placeholder="a (non-zero)"
            onChange={handleInput}
          />

          <label htmlFor="b_linear" className="equation-label">
            Constant b:
          </label>
          <input
            className="equation-input"
            type="number"
            id="b_linear"
            placeholder="b"
            onChange={handleInput}
          />
        </div>
      )}

      {type === "quadratic" && (
        <div>
          <label htmlFor="a_quad" className="equation-label">
            Coefficient a:
          </label>
          <input
            className="equation-input"
            type="number"
            id="a_quad"
            placeholder="a (non-zero)"
            onChange={handleInput}
          />

          <label htmlFor="b_quad" className="equation-label">
            Coefficient b:
          </label>
          <input
            className="equation-input"
            type="number"
            id="b_quad"
            placeholder="b"
            onChange={handleInput}
          />

          <label htmlFor="c_quad" className="equation-label">
            Constant c:
          </label>
          <input
            className="equation-input"
            type="number"
            id="c_quad"
            placeholder="c"
            onChange={handleInput}
          />
        </div>
      )}

      <button onClick={handleSolve} className="equation-btn">
        Solve Equation
      </button>

      {error && <div className="error">{error}</div>}
      {output && <div className="equation-result" style={{ whiteSpace: "pre-line" }}>{output}</div>}
    </div>
  );
}

export default Equation;
