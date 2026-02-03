import React from "react";
import "../styles/home.css";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      <section className="functions-section">
        <h2>Math Tools & Functions</h2>
        <div className="functions-grid">
          <Link
            to="/number"
            activeclassname="active-link"
            className="function-card"
          >
            <h3> Number Theory Tools</h3>
            <p>
              Explore essential number theory functions like GCD, LCM, primes,
              factors, and modulo operations—all in one place.
            </p>
          </Link>
          <Link
            to="/distanceconvertion"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
            <h3>Unit Converter</h3>
            <p>Convert units of length, weight, temperature, and more.</p>
          </Link>
          <Link
            to="/calculater"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
            <h3> Calculator</h3>
            <p>Your Everyday Math Companion</p>
          </Link>
          <Link
            to="/geometricsolution"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
            <h3>Geometry Tools</h3>
            <p>Calculate area, perimeter, and volume of shapes.</p>
          </Link>
            <Link
            to="/trigonometry"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
            <h3>Trigonometry Tools</h3>
        <p>All Your Trig Functions in One Click.</p>
          </Link>
          <Link
            to="/statistics"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
          <h3> Unlock the Power of Statistics</h3>
        <p>Empowering you with statistical tools..</p>
          </Link>
          <Link
            to="/equation"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
         <h3>Equation Solver</h3>
        <p>Solve linear and quadratic equations easily.</p>
          </Link>
          <Link
            to="/advancedstatistics"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
            <h3> Advanced Statistics Calculator</h3>
        <p>Empowering you with statistical tools.More advanced statistics formulas like correlation, regression, or probability</p>
          </Link>
           <Link
            to="/graphplotter"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
         <h3>Graph Plotter</h3>
        <p>Visualize mathematical functions and equations.</p>
          </Link>
          <Link
            to="/fibonacciseries"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
         <h3> Fibonacci Series Generator</h3>
        <p>From Zero to Infinity: The Fibonacci Journey</p>
          </Link>
          <Link
            to="/tablegenrator"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
          <h3>Multiplication Table Generator</h3>
        <p>Create tables for any number or range.</p>
          </Link>
          <Link
            to="/games"
            activeclassname="active-link"
            className="function-card"
          >
            {" "}
         <h3> Math Quiz Game</h3>
        <p>From Zero to Infinity: The Fibonacci Journey</p>
          </Link>
        </div>
      </section>
    </>
  );
}
export default Home;
