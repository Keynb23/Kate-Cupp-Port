// src/components/Navbar.jsx
import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          KC
        </NavLink>
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
        <ul className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
          <li>
            <a href="#about" onClick={toggleMenu}>About</a>
          </li>
          <li>
            <a href="#services" onClick={toggleMenu}>Brand Strategy</a>
          </li>
          <li>
            <NavLink to="/contentcreation" onClick={toggleMenu}>
              Content Creation
            </NavLink>
          </li>
          <li>
            <NavLink to="/realestate" onClick={toggleMenu}>
              Real Estate
            </NavLink>
          </li>
          <li>
            <NavLink to="/gallery" onClick={toggleMenu}>
              Gallery
            </NavLink>
          </li>
          <li>
            <a href="#contact" onClick={toggleMenu}>Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;