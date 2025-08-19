import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
// import Contact from "./pages/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  const sections = ["home", "products", "about", "contact"];

  function handleNavClick(section) {
    const el = document.getElementById(section);
    if (el) {
      window.history.pushState(null, "", `#${section}`);
      window.scrollTo({
        top: el.offsetTop,
        behavior: "smooth",
      });
    }
  }

  useEffect(() => {
    function onScroll() {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          if (activeSection !== sections[i]) {
            setActiveSection(sections[i]);
            window.history.replaceState(null, "", `#${sections[i]}`); // ⬅ updates URL on scroll
          }
          break;
        }
      }
    }
    window.addEventListener("scroll", onScroll);
    onScroll(); // run on load
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeSection]);

  return (
    <>
      <Header activeSection={activeSection} onNavClick={handleNavClick} />
      <main>
        <section id="home">
          <Home />
        </section>
        <section id="products">
          <Products />
        </section>
        <section id="about">
          <About />
        </section>
        {/* <section id="contact">
          <Contact />
        </section> */}
      </main>
      <Footer />
    </>
  );
}
