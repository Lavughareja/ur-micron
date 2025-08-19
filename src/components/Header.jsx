import React, { useState, useEffect } from "react";
import "./Header.css";
import headerImg from "../assets/header.jpg";

function Header({ activeSection, onNavClick }) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "products", label: "Products" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const rotatingTexts = [
    { title: "Premium Soil & Raw Material Supplier", subtitle: "Supplying high-quality Soda Feldspar Powder for sustainable industry." },
    { title: "Your Trusted Raw Material Partner", subtitle: "Quality Soda Feldspar Powder for ceramics, glass, and more." },
    { title: "Leading Supplier of Soda Feldspar Powder", subtitle: "Committed to quality and sustainable solutions." },
    { title: "Soda Feldspar Powder Experts", subtitle: "Providing premium raw materials for your business success." },
    { title: "Quality Raw Materials, Reliable Service", subtitle: "Specializing in Soda Feldspar Powder for industrial use." }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % rotatingTexts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="site-header" style={{ backgroundImage: `url(${headerImg})` }}>
      <div className="overlay">
      <div className="header-top">
  {/* Left - Logo */}
  <div className="logo">UR MICRON</div>

  {/* Right - Hamburger (mobile) and nav (desktop) */}
  <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
    <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
      <span></span>
      <span></span>
      <span></span>
    </div>
    <nav className={`header-nav ${menuOpen ? "active" : ""}`}>
      {navItems.map(({ id, label }) => (
        <a
          key={id}
          href={"#" + id}
          className={activeSection === id ? "active" : ""}
          onClick={(e) => {
            e.preventDefault();
            onNavClick(id);
            setMenuOpen(false);
          }}
        >
          {label}
        </a>
      ))}
    </nav>
  </div>
</div>


        {/* Rotating header text */}
        <div className="header-content">
          <h1>{rotatingTexts[currentIndex].title}</h1>
          <p>{rotatingTexts[currentIndex].subtitle}</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
