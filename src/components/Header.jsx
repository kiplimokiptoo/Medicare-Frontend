import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Header({ userName, onLogout }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const handleNavClick = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="shadow-sm bg-white sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">M</div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Medicare App</h1>
            <p className="text-sm text-slate-500">Welcome back, {userName || 'Member'}.</p>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-6 items-center">
          <button onClick={() => handleNavClick('/home')} className="text-slate-700 hover:text-blue-600 font-medium transition">Home</button>
          <button onClick={() => handleNavClick('/departments')} className="text-slate-700 hover:text-blue-600 font-medium transition">Departments</button>
          <button onClick={() => handleNavClick('/appointment')} className="text-slate-700 hover:text-blue-600 font-medium transition">Appointment</button>
          <button 
            onClick={handleLogout} 
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            Logout
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200">
          <nav className="flex flex-col p-4 gap-3">
            <button onClick={() => handleNavClick('/home')} className="text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded">Home</button>
            <button onClick={() => handleNavClick('/departments')} className="text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded">Departments</button>
            <button onClick={() => handleNavClick('/appointment')} className="text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded">Appointment</button>
            <button 
              onClick={handleLogout} 
              className="text-left px-4 py-2 text-slate-700 hover:bg-slate-100 rounded"
            >
              Logout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
