import React, { useState } from "react";
import { Github, Menu, Moon, Sun, X } from "lucide-react";

export default function Navbar({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

  const goTo = (name) => {
    document.getElementById(name.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <button className="brand" onClick={() => goTo("Home")} aria-label="Go home">
          <span className="brand-mark">YS</span>
          <span>Yashwanth<span className="brand-dot">.</span></span>
        </button>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {links.map((link) => <button key={link} onClick={() => goTo(link)}>{link}</button>)}
        </nav>
        <div className="nav-actions">
          <a className="icon-btn" href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <button className="icon-btn" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">{darkMode ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}
