import React from "react";
import { GraduationCap, MapPin, Target, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">01 / ABOUT</span>
          <h2>Learning by exploring different sides of technology.</h2>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p className="lead">I'm Yashwanth, a Computer Science & Engineering diploma student at Karnataka (Govt.) Polytechnic, Mangalore. I enjoy learning programming concepts and experimenting with different ways to organize and present information.</p>
            <p>I am currently strengthening my Python and JavaScript foundations while exploring databases, data-oriented projects and modern web development.</p>
            <p>I enjoy exploring python & programming, data visualization, and practical software projects. I like learning through experimentation and gradually turning ideas into working applications.</p>
          </div>
          <div className="info-cards">
            <div className="info-card"><GraduationCap /><div><strong>Education</strong><span>Diploma · CSE · 5th Semester</span></div></div>
            <div className="info-card"><MapPin /><div><strong>College</strong><span>Karnataka (Govt.) Polytechnic, Mangalore</span></div></div>
            <div className="info-card"><Target /><div><strong>Focus</strong><span>Software development & data-oriented projects</span></div></div>
            <div className="info-card"><Heart /><div><strong>Interests</strong><span>Python & programming, Data visualization, Productivity tools</span></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
