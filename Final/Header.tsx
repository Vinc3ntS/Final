"use client";
import React from 'react';

interface HeaderProps {
  authLevel: 'public' | 'member' | 'admin';
  onLoginClick: () => void;
  onLogoutClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ authLevel, onLoginClick, onLogoutClick }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-40 shadow-md">
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-blue-400">JGV Kripp</a>
        <div className="hidden md:flex space-x-6 items-center text-gray-300">
          <a href="#home" className="nav-link hover:text-blue-400">Start</a>
          <a href="#kirmes" className="nav-link hover:text-blue-400">Kirmes</a>
          <a href="#termine" className="nav-link hover:text-blue-400">Termine</a>
          <a href="#galerie" className="nav-link hover:text-blue-400">Galerie</a>
          <a href="#verein" className="nav-link hover:text-blue-400">Der Verein</a>
          <a href="#brauchtum" className="nav-link hover:text-blue-400">Brauchtum</a>
        </div>
        <div className="flex items-center space-x-4">
          {authLevel === 'admin' && (
            <a href="#admin-dashboard" id="admin-dashboard-link" className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-full transition duration-300">
              <i className="fas fa-tachometer-alt mr-2"></i>Dashboard
            </a>
          )}
          {authLevel === 'public' ? (
            <button id="login-btn" onClick={onLoginClick} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-full transition duration-300">
              <i className="fas fa-user mr-2"></i>Login
            </button>
          ) : (
            <button id="logout-btn" onClick={onLogoutClick} className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-full transition duration-300">
              <i className="fas fa-sign-out-alt mr-2"></i>Logout
            </button>
          )}
          <button id="mobile-menu-btn" className="md:hidden text-gray-300 text-2xl" onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}>
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </nav>
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-gray-800 py-4">
            <a href="#home" className="block text-center py-2 text-lg hover:bg-gray-700">Start</a>
            <a href="#kirmes" className="block text-center py-2 text-lg hover:bg-gray-700">Kirmes</a>
            <a href="#termine" className="block text-center py-2 text-lg hover:bg-gray-700">Termine</a>
            <a href="#galerie" className="block text-center py-2 text-lg hover:bg-gray-700">Galerie</a>
            <a href="#verein" className="block text-center py-2 text-lg hover:bg-gray-700">Der Verein</a>
            <a href="#brauchtum" className="block text-center py-2 text-lg hover:bg-gray-700">Brauchtum</a>
            <a href="#impressum" className="block text-center py-2 text-lg hover:bg-gray-700">Impressum</a>
            <a href="#datenschutz" className="block text-center py-2 text-lg hover:bg-gray-700">Datenschutz</a>
        </div>
      )}
    </header>
  );
};

export default Header;
