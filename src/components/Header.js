import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">🎬 Dhimas-Streaming</h1>
        <nav className="nav">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#movies" className="nav-link">Movies</a>
          <a href="#about" className="nav-link">About</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;