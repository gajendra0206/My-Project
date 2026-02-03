import "../styles/header.css";
import { Link } from "react-router-dom";
function Header() {
  return (
    <header>
      <div className="header-container">
        <div>
          <div className="logo">MathMaster</div>
          <div className="tagline">Solving Math, One Step at a Time</div>
        </div>
        <nav>
          <ul>
            <li>
              <Link to="/" activeclassname="active-link">
                {" "}
                Home
              </Link>
            </li>
            <li>
              {" "}
              <Link to="/about" activeclassname="active-link">
                {" "}
                About
              </Link>
            </li>
            <li>
              {" "}
              <Link to="/games" activeclassname="active-link">
                {" "}
                Game
              </Link>
            </li>
            <li>
              {" "}
              <Link to="/contact" activeclassname="active-link">
                {" "}
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
export default Header;
