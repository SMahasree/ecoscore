/**
 * App.jsx
 * Main React application component with routing
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AnalysisPage from "./pages/AnalysisPage";
import MethodologyPage from "./pages/MethodologyPage";
import "./styles/global.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/analysis" element={<AnalysisPage />} />
        <Route path="/methodology" element={<MethodologyPage />} />
      </Routes>
    </Router>
  );
}

export default App;
