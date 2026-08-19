import React from "react";
import { ExternalLink, Github, Sparkles } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "StudyPlanner",
    type: "Student Productivity",
    description: "A study-planning interface for organizing subjects, tasks and weekly goals.",
    tags: ["React", "JavaScript", "CSS"],
    accent: "study"
  },
  {
    number: "02",
    title: "BookShelf",
    type: "Web App",
    description: "A personal book collection interface with search, categories and reading status.",
    tags: ["React", "API", "CSS"],
    accent: "books"
  },
  {
    number: "03",
    title: "Result Analyzer",
    type: "Academic Project",
    description: "A result dashboard concept that summarizes marks and highlights subject-wise performance.",
    tags: ["Python", "Data", "UI"],
    accent: "analysis"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading split">
          <div><span className="section-kicker">03 / PROJECTS</span><h2>Small ideas turned into useful learning projects.</h2></div>
          <p>These projects represent the areas I'm most interested in exploring while I build my development skills.</p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className={`project-visual ${project.accent}`}>
                <span className="project-number">{project.number}</span>
                <Sparkles className="project-spark" size={20} />
                <div className="mock-ui"><span /><span /><span /><div /></div>
              </div>
              <div className="project-body">
                <small>{project.type}</small>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <div className="project-links">
                  <a href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
                  <a href="#contact"><ExternalLink size={16}/> Demo</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="project-note">More projects will be added as I keep learning and building.</div>
      </div>
    </section>
  );
}
