import React, { useEffect } from "react";

import Effects from "./components/effects/Effects.jsx";
import Marquee from "./components/effects/Marquee.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Header from "./components/header/Header.jsx";
import About from "./components/about/About.jsx";
import Experience from "./components/experience/Experience.jsx";
import Skills from "./components/skills/Skills.jsx";
import Portfolio from "./components/portfolio/Portfolio.jsx";
import Contact from "./components/contact/Contact.jsx";
import Terminal from "./components/terminal/Terminal.jsx";
import Footer from "./components/footer/Footer.jsx";

const App = () => {
  // Fade sections in as they scroll into view
  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.02 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Effects />
      <Navbar />
      <div className="page">
      <Header />
      <Marquee />
      <main>
        <About />
        <Experience />
        <Skills />
        <Portfolio />
        <Terminal />
        <Contact />
      </main>
      </div>
      <Footer />
    </>
  );
};

export default App;
