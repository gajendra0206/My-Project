import "../styles/trigo.css";
import { calculateTrig } from "../javascript/trigo";
import { useState } from "react";

function Trigonometry() {
  const [angle, setAngle] = useState("");
  const [unit, setUnit] = useState("deg");
  const [func, setFunc] = useState("sin");
  const [output, setOutput] = useState("");

  const handleCalculate = () => {
    const response = calculateTrig(Number(angle), unit, func);

    if (response.error) {
      setOutput(`Error: ${response.error}`);
    } else {
      setOutput(`Result: ${response.result}`);
    }
  };

  return (
    <div className="container-trigonometry">
      <h2>Trigonometry Tools</h2>

      <label htmlFor="angle" className="trigonometry-label">Enter Angle:</label>
      <input
      className="trigonometry-input"
        id="angle"
        type="number"
        placeholder="e.g. 30"
        value={angle}
        onChange={(e) => setAngle(e.target.value)}
      />

      <label htmlFor="unit" className="trigonometry-label">Select Unit:</label>
      <select id="unit" value={unit} onChange={(e) => setUnit(e.target.value)} className="trigonometry-input">
        <option value="deg">Degrees</option>
        <option value="rad">Radians</option>
      </select>

      <label htmlFor="function" className="trigonometry-label">Choose Function:</label>
      <select
      className="trigonometry-input"
        id="function"
        value={func}
        onChange={(e) => setFunc(e.target.value)}
      >
        <option value="sin">Sine (sin)</option>
        <option value="cos">Cosine (cos)</option>
        <option value="tan">Tangent (tan)</option>
        <option value="asin">Arcsin (sin⁻¹)</option>
        <option value="acos">Arccos (cos⁻¹)</option>
        <option value="atan">Arctan (tan⁻¹)</option>
      </select>

      <button onClick={handleCalculate} className="trigonometry-btn">Calculate</button>

      {output && <div className="trigonometry-result">{output}</div>}
    </div>
  );
}

export default Trigonometry;
