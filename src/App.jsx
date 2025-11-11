import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WeatherApp from "./Components/WeatherApp";
import WeatherInfo from "./Components/WeatherInfo";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WeatherApp />} />
        <Route path="/weather/:city" element={<WeatherInfo />} />
        {/* /weather/:city → :city means this part of the URL is dynamic. */}
      </Routes>
    </Router>
  );
}

export default App;
