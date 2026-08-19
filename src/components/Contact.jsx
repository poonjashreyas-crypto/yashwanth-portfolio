import React from "react";
import { ArrowUpRight, Github, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container contact-box">
        <div>
          <span className="section-kicker">06 / CONTACT</span>
          <h2>Let's connect and build.</h2>
          <p>I'm interested in learning, collaborating on student projects and connecting with people who enjoy technology.</p>
        </div>
        <div className="contact-actions">
          <a className="contact-link primary-contact" href="#home"><Mail size={18}/> Add email <ArrowUpRight size={16}/></a>
          <a className="contact-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={18}/> GitHub profile <ArrowUpRight size={16}/></a>
        </div>
      </div>
    </section>
  );
}
