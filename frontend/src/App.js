import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import Home from './pages/Home';
import Challenges from './pages/Challenges';
import ChallengeRoom from './pages/ChallengeRoom';
import About from './pages/about';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';

export default function App() {
  return (
    <Router>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="logo">
            <span className="logo-icon">🧠</span>
            <span className="logo-text">Q.LAB</span>
          </div>
          <Navbar />
          <div className="sidebar-footer">
            <div className="version">v1.0.0</div>
          </div>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/challenges" element={<Challenges />} />
            <Route path="/challengeroom" element={<ChallengeRoom />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
          <Footer />
        </main>
      </div>
      <AIChat />
    </Router>
  );
}
