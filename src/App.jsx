import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Register from "./pages/Register";
import Login from "./pages/Login";
import HomePage from "./pages/HomePage";
import CreateMusic from "./pages/createMusic";
import MusicDashboard from "./pages/MusicDashboard";
import CreateAlbum from "./pages/CreateAlbum";
import Profile from "./pages/Profile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-music" element={<CreateMusic />} />
        <Route path="/musicDashboard" element={<MusicDashboard/>}/>
        <Route path="/createAlbum" element={<CreateAlbum/>}/>
        <Route path="/profile" element={<Profile/>}/>
      </Routes>
    </Router>
  );
}

export default App;
