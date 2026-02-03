import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./component/home";
import Header from "./component/header";
import Number from "./component/number";
import About from "./component/about";
import Contact from "./component/contact";
import Distanceconvertion from "./component/distanceconvertion";
import Calculater from "./component/calculater";
import Geometricsolution from "./component/geometricsolution";
import Trigonometry from "./component/Trigonometry";
import Statistics from "./component/statistics";
import Equation from "./component/equation";
import Advancedstatistics from "./component/advancedstatistics";
import Graphplotter from "./component/graphplotter";
import Fibonacciseries from "./component/fibonacciseries";
import Tablegenrator from "./component/tablegenrator";
import Games from "./component/games";
import Game1 from "./component/game1";
import Game2 from "./component/game2";
import Game3 from "./component/game3";
import Game4 from "./component/game4";

function App() {
  return (
    <div className="App">
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/number" element={<Number />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/distanceconvertion" element={<Distanceconvertion />} />
          <Route path="/calculater" element={<Calculater />} />
          <Route path="/geometricsolution" element={<Geometricsolution />} />
          <Route path="/trigonometry" element={<Trigonometry />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/equation" element={<Equation />} />
          <Route path="/advancedstatistics" element={<Advancedstatistics />} />
          <Route path="/graphplotter" element={<Graphplotter />} />
          <Route path="/fibonacciseries" element={<Fibonacciseries />} />
          <Route path="/tablegenrator" element={<Tablegenrator />} />
          <Route path="/games" element={<Games />} />
          <Route path="/game1" element={<Game1 />} />
          <Route path="/game2" element={<Game2 />} />
          <Route path="/game3" element={<Game3 />} />
          <Route path="/game4" element={<Game4 />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
