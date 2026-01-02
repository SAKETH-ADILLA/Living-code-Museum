import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import "./App.css";

import Home from "./pages/Home";
import AddProblem from "./pages/AddProblem";
import ViewJourney from "./pages/ViewJourney";
import Login from "./pages/Login";

function App() {
  // 🔥 FORCE LOGOUT EVERY TIME APP LOADS
  useEffect(() => {
    signOut(auth);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Always start at Login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Login Page */}
        <Route path="/login" element={<Login />} />

        {/* App Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/add" element={<AddProblem />} />
        <Route path="/problem/:id" element={<ViewJourney />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
