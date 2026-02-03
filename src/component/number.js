import "../styles/number.css";
import { useState } from "react";
import { calculateResult } from "../javascript/numbers.js";

function Number() {
  const [tool, setTool] = useState("gcd");
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [singleNum, setSingleNum] = useState("");
  const [modA, setModA] = useState("");
  const [modB, setModB] = useState("");
  const [result, setResult] = useState("");

  const handleCalculate = () => {
    const values = { num1, num2, singleNum, modA, modB };
    const res = calculateResult(tool, values);
    setResult(res);
  };

  return (
    <div className="number-container">
      {" "}
      <div className="num-container">
        <h2>Number Theory Tools</h2>

        <select
          value={tool}
          onChange={(e) => setTool(e.target.value)}
          className="num-select"
        >
          <option value="gcd">GCD(Greatest Common Divisor)</option>
          <option value="lcm">LCM(Least Common Multiple)</option>
          <option value="prime">Prime Checker</option>
          <option value="factors">Factor Finder</option>
          <option value="modulo">Modulo</option>
        </select>

        {(tool === "gcd" || tool === "lcm") && (
          <>
            <input
              className="num-input"
              type="number"
              placeholder="Number 1"
              value={num1}
              onChange={(e) => setNum1(e.target.value)}
            />
            <input
              className="num-input"
              type="number"
              placeholder="Number 2"
              value={num2}
              onChange={(e) => setNum2(e.target.value)}
            />
          </>
        )}

        {(tool === "prime" || tool === "factors") && (
          <input
            className="num-input"
            type="number"
            placeholder="Enter Number"
            value={singleNum}
            onChange={(e) => setSingleNum(e.target.value)}
          />
        )}

        {tool === "modulo" && (
          <>
            <input
              className="num-input"
              type="number"
              placeholder="Dividend"
              value={modA}
              onChange={(e) => setModA(e.target.value)}
            />
            <input
              className="num-input"
              type="number"
              placeholder="Divisor"
              value={modB}
              onChange={(e) => setModB(e.target.value)}
            />
          </>
        )}

        <button onClick={handleCalculate} className="num-btn">Calculate</button>

        {result && <div className="num-result">{result}</div>}
      </div>
    </div>
  );
}

export default Number;
