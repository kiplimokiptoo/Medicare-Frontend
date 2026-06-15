import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import Home from './components/Home';
import AppointmentPage from './components/AppointmentPage';
import Departments from './components/Departments';
import Header from './components/Header';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');

  const handleLogin = (email) => {
    setUserName(email ? email.split('@')[0] : 'User');
    setIsAuthenticated(true);
  };

  const handleSignup = (name, email) => {
    setUserName(name || (email ? email.split('@')[0] : 'User'));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserName('');
  };

  if (!isAuthenticated) {
    return (
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage onSwitchToSignup={() => {}} onLogin={handleLogin} />} />
          <Route path="/signup" element={<SignupPage onSwitchToLogin={() => {}} onSignup={handleSignup} />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Header userName={userName} onLogout={handleLogout} />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/appointment" element={<AppointmentPage />} />
          <Route path="/" element={<Navigate to="/home" />} />
          <Route path="*" element={<Navigate to="/home" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App
