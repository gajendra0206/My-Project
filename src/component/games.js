import "../styles/game.css";
import { Link } from "react-router-dom";
function Games(){
  return(
  <div className="games-container">
    <h1>🎮 Welcome to Game Hub</h1>
    <p>Choose a game to play:</p>
    
    <div className="games-buttons">
      <ul className="games-link">
        <li><Link to="/game1"  activeclassname="active-link" className="games-link"> Math Quiz</Link></li>
        <li><Link to="/game2"  activeclassname="active-link" className="games-link"> Guess the Number</Link></li>
        <li><Link to="/game3"  activeclassname="active-link" className="games-link">Math Question</Link></li>
        <li><Link to="/game4"  activeclassname="active-link" className="games-link">Bubble Math </Link></li>
      </ul>
    </div>
  </div>
  );
}
export default Games;