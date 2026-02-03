import "../styles/table.css";
import { useState } from "react";

function Tablegenrator() {
  const [number, setNumber] = useState("");
  const [range, setRange] = useState(10);
  const [table, setTable] = useState([]);

  const generateTable = () => {
    const num = parseInt(number);
    const limit = parseInt(range) || 10;

    if (isNaN(num)) {
      setTable(["Please enter a valid number."]);
      return;
    }

    const result = [];
    for (let i = 1; i <= limit; i++) {
      result.push(`${num} × ${i} = ${num * i}`);
    }

    setTable(result);
  };

  return (
    <>
      <div className="table-container">
        <h2>Multiplication Table Generator</h2>

        <label htmlFor="number" className="table-label">
          Enter a Number:
        </label>
        <input
          className="table-input"
          type="number"
          id="number"
          placeholder="e.g. 5"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
        />

        <label htmlFor="range" className="table-label">
          Enter Range (default is 10):
        </label>
        <input
          className="table-input"
          type="number"
          id="range"
          placeholder="e.g. 12"
          value={range}
          onChange={(e) => setRange(e.target.value)}
        />

        <button onClick={generateTable} className="table-btn">Generate Table</button>

        <div className="table-output">
          {table.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>
    </>
  );
}

export default Tablegenrator;
