import React, { useState } from "react";

const links = ["about", "experience", "skills", "portfolio", "terminal", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">
        <span>&lt;</span>DanieLevi<span> /&gt;</span>
      </a>
      <button
        type="button"
        className={`nav-toggle${isOpen ? " open" : ""}`}
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span />
        <span />
      </button>
      <div className={`nav-items${isOpen ? " open" : ""}`}>
        {links.map((id) => (
          <a key={id} href={`#${id}`} onClick={() => setIsOpen(false)}>
            {id}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
