import React from "react";
import { Code2, Database, GitBranch, Layout, Smartphone, Braces, Server, Palette, BarChart3 } from "lucide-react";

const skills = [
  { icon: Code2, name: "Python", text: "Working with programming fundamentals, functions and small automation scripts" },
  { icon: Braces, name: "JavaScript", text: "Building interactive web pages and practicing modern JavaScript" },
  { icon: Database, name: "MySQL", text: "Exploring tables, queries and structured application data" },
  { icon: Layout, name: "React", text: "Learning components, state and reusable front-end patterns" },
  { icon: BarChart3, name: "Data Basics", text: "Interested in organizing and visualizing information clearly" },
  { icon: GitBranch, name: "Git & GitHub", text: "Using version control while experimenting with new projects" }
];

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <div className="section-heading centered">
          <span className="section-kicker">02 / SKILLS</span>
          <h2>Growing a balanced toolkit for software projects.</h2>
          <p>These are the areas I'm currently practicing through coursework and personal builds.</p>
        </div>
        <div className="skills-grid">
          {skills.map(({ icon: Icon, name, text }) => (
            <article className="skill-card" key={name}>
              <div className="skill-icon"><Icon size={21} /></div>
              <h3>{name}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
