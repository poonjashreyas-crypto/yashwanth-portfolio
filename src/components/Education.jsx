import React from "react";
import { CalendarDays, GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="section alt">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">04 / EDUCATION</span>
          <h2>Building my foundation at college.</h2>
        </div>
        <div className="timeline">
          <div className="timeline-dot"><GraduationCap size={19}/></div>
          <div className="timeline-card">
            <div className="timeline-top"><span className="pill">CURRENT</span><span><CalendarDays size={15}/> 3rd Year · 5th Semester</span></div>
            <h3>Karnataka (Govt.) Polytechnic, Mangalore</h3>
            <p>Diploma in Computer Science & Engineering</p>
            <small>Developing practical skills through coursework, coding practice, personal projects and exploration beyond the classroom.</small>
          </div>
        </div>
      </div>
    </section>
  );
}
