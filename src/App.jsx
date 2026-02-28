import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Shell from "./layouts/Shell.jsx";
import Home from "./pages/Home.jsx";
import CV from "./pages/CV.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

export default function App() {
  return (
    <div className="font-sans">
      <ScrollToTop /> 
      
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Home />} />
          <Route path="/cv" element={<CV />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}