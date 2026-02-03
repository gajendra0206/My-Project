// src/components/DistanceConverter.js
import React, { useState } from "react";
import { convertDistance, units } from "../javascript/Distanceconvertion";
import "../styles/Distanceconvertion.css";

const DistanceConverter = () => {
  const [input, setInput] = useState("");
  const [fromUnit, setFromUnit] = useState("meters");
  const [toUnit, setToUnit] = useState("kilometers");
  const [result, setResult] = useState("");

  const handleConvert = () => {
    const value = parseFloat(input);
    if (isNaN(value)) {
      setResult("Please enter a valid number");
      return;
    }

    try {
      const converted = convertDistance(value, fromUnit, toUnit);
      setResult(`${converted.toFixed(4)} ${toUnit}`);
    } catch (err) {
      setResult(err.message);
    }
  };

  return (
    <div className="converter-container">
      <h2>Distance Unit Converter</h2>
      <label htmlFor="Converter-input" className="unit">Enter Distance:</label>
      <input
      className="Converter-input"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter value"
      />
      <div className="select-container">
        <label htmlFor="fromunit" className="unit-select">From Unit:</label>
        <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}
          className="Converter-select" id="fromunit">
          {units.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
        <label htmlFor="tounit" className="unit-select">To Unit:</label>
        <select value={toUnit} onChange={(e) => setToUnit(e.target.value)} className="Converter-select" id="tounit">
          {units.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </div>
      <button onClick={handleConvert} className="Converter-btn">Convert</button>
      <p className="Converter-result">{result}</p>
    </div>
  );
};

export default DistanceConverter;
