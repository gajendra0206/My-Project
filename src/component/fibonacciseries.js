import "../styles/fibonacci.css";
import { useState } from "react";

function Fibonacciseries() {
  const [terms, setTerms] = useState("");
  const [result, setResult] = useState("");

  const generateFibonacci = () => {
    const n = parseInt(terms);

    if (isNaN(n) || n < 1 || n > 100) {
      setResult("Please enter a valid number between 1 and 100.");
      return;
    }

    const fib = [];
    for (let i = 0; i < n; i++) {
      if (i === 0) fib.push(0);
      else if (i === 1) fib.push(1);
      else fib.push(fib[i - 1] + fib[i - 2]);
    }

    setResult(`Fibonacci Series (${n} terms): ${fib.join(", ")}`);
  };

  return (
    <>
      <h1 >Fibonacci Series Generator</h1>

      <label htmlFor="terms" className="fibonacci-label">Enter number of terms:</label>
      <div>
        <input
        className="fibonacci-input"
          type="number"
          id="terms"
          min="1"
          max="100"
          placeholder="e.g. 10"
          value={terms}
          onChange={(e) => setTerms(e.target.value)}
        />
        <button onClick={generateFibonacci} className="fibonacci-btn">Generate</button>
      </div>

      <div  className="fibonacci-result">{result}</div>
    </>
  );
}

export default Fibonacciseries;
