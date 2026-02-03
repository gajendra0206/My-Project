import "../styles/geometric.css";
import { showFields, calculate } from "../javascript/geometric";
import { useState } from "react";

function Geometricsolution() {
  const [shape, setShape] = useState("");
  const [result, setResult] = useState("");
  const [values, setValues] = useState({});

  const handleChange = (e) => {
    showFields(setShape, e.target.value);
  };

  const handleInput = (e) => {
    setValues({ ...values, [e.target.id]: Number(e.target.value) });
  };

  const handleCalculate = () => {
    const output = calculate(shape, {
      side: values["square-side"],
      length: values["rect-length"],
      width: values["rect-width"],
      radius: values["circle-radius"],
      base: values["tri-base"],
      height: values["tri-height"],
      a: values["tri-side1"],
      b: values["tri-side2"],
      c: values["tri-side3"],
    });
    setResult(output);
  };

  return (
    <div className="container-geometric">
      <h2>Geometry Calculator</h2>

      <label htmlFor="shape" className="geometric-label">Select Shape:</label>
      <select id="shape" onChange={handleChange} className="geometric-input" >
        <option value="">-- Select Shape --</option>
        <option value="square">Square</option>
        <option value="rectangle">Rectangle</option>
        <option value="circle">Circle</option>
        <option value="triangle">Triangle</option>
      </select>

      {shape === "square" && (
        <div className="input-group">
          <label htmlFor="square-side" className="geometric-label">Side Length:</label>
          <input
            className="geometric-input"
            id="square-side"
            type="number"
            placeholder="e.g. 5"
            onChange={handleInput}
          />
        </div>
      )}

      {shape === "rectangle" && (
        <div className="input-group">
          <label htmlFor="rect-length" className="geometric-label">Length:</label>
          <input
            className="geometric-input"
            id="rect-length"
            type="number"
            onChange={handleInput}
          />

          <label htmlFor="rect-width" className="geometric-label">Width:</label>
          <input
            className="geometric-input"
            id="rect-width"
            type="number"
            onChange={handleInput}
          />
        </div>
      )}

      {shape === "circle" && (
        <div className="input-group">
          <label htmlFor="circle-radius" className="geometric-label">Radius:</label>
          <input
            className="geometric-input"
            id="circle-radius"
            type="number"
            onChange={handleInput}
          />
        </div>
      )}

      {shape === "triangle" && (
        <div className="input-group">
          <label htmlFor="tri-base" className="geometric-label">Base:</label>
          <input
            className="geometric-input"
            id="tri-base"
            type="number"
            onChange={handleInput}
          />

          <label htmlFor="tri-height" className="geometric-label">Height:</label>
          <input
            className="geometric-input"
            id="tri-height"
            type="number"
            onChange={handleInput}
          />

          <label htmlFor="tri-side1" className="geometric-label">Side A:</label>
          <input
            className="geometric-input"
            id="tri-side1"
            type="number"
            onChange={handleInput}
          />

          <label htmlFor="tri-side2" className="geometric-label">Side B:</label>
          <input
            className="geometric-input"
            id="tri-side2"
            type="number"
            onChange={handleInput}
          />

          <label htmlFor="tri-side3" className="geometric-label">Side C:</label>
          <input
            className="geometric-input"
            id="tri-side3"
            type="number"
            onChange={handleInput}
          />
        </div>
      )}

      <button onClick={handleCalculate} className="geometric-btn">
        Calculate
      </button>

      <div className="geometric-result">{result}</div>
    </div>
  );
}

export default Geometricsolution;
