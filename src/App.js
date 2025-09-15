import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import SelectLocation from "./pages/SelectLocation";
import Checklist from "./pages/Checklist";
import ReviewTracking from "./pages/ReviewTracking";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/select-location" element={<SelectLocation />} />
      <Route path="/home" element={<Home />} />
      <Route path="/checklist" element={<Checklist />} />
      <Route path="/review" element={<ReviewTracking />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>

  );
}
export default App;