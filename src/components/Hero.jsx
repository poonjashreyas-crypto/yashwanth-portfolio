import React from "react";
import { ArrowDown, ArrowRight, BarChart3, Code2, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Student developer · Curious by nature</div>
          <h1>Ideas into <span>simple software.</span></h1>
          <h2>I'm Yashwanth.</h2>
          <p>I like exploring Python, databases and frontend development, especially when a project can turn a repetitive task into something easier.</p>
          <div className="hero-buttons">
            <button className="btn primary" onClick={() => scrollTo("projects")}>Explore projects <ArrowRight size={17} /></button>
            <button className="btn secondary" onClick={() => scrollTo("contact")}>Say hello</button>
          </div>
          <div className="hero-meta"><span><Code2 size={16} /> Python + web</span><span><BarChart3 size={16} /> Data curious</span></div>
        </div>
        <div className="hero-card yash-card">
          <div className="orb orb-one"/><div className="orb orb-two"/>
          <div className="profile-badge">Y</div>
          <div className="card-label">WHAT I ENJOY</div>
          <h3>Small tools with a clear purpose</h3>
          <p>From study planners to result analysis, I enjoy combining programming logic with straightforward interfaces.</p>
          <div className="interest-pills"><span>Python</span><span>MySQL</span><span>React</span><span>Data</span></div>
          <div className="card-footer"><span>Diploma CSE</span><span><Sparkles size={13}/> Learning mode</span></div>
        </div>
      </div>
      <button className="scroll-cue" onClick={() => scrollTo("about")} aria-label="Scroll down"><ArrowDown /></button>
    </section>
  );
}
