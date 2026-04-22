import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">
        <span className="text-gradient">HSY</span>
      </a>
      <ul className="navbar-links">
        <li><a href="#about">About</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#achievements">Achievements</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}
