import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Traditions from "./pages/Traditions";
import Instruments from "./pages/Instruments";
import InstrumentStudio from "./pages/InstrumentStudio";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/traditions"
          element={<Traditions />}
        />

        <Route
          path="/traditions/:traditionSlug"
          element={<Instruments />}
        />

        <Route
          path="/studio/:instrumentSlug"
          element={<InstrumentStudio />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;