import React from "react";
import ME from "../../assets/about-me.jpeg";
import { FaCode, FaRobot, FaCloud } from "react-icons/fa";

const cards = [
  {
    Icon: FaCode,
    title: "Full Stack",
    text: "React on the front, Node.js and Python on the back, with REST APIs and reliable integrations.",
  },
  {
    Icon: FaRobot,
    title: "AI & Automation",
    text: "LLM features, agents, vector search and automated workflows.",
  },
  {
    Icon: FaCloud,
    title: "Cloud & Quality",
    text: "AWS, Docker, CI/CD and end-to-end testing with Playwright.",
  },
];

const About = () => (
  <section id="about" className="container reveal">
    <p className="section-label">{"// get to know"}</p>
    <h2 className="section-title">
      About Me{" "}
      <span className="rocket" role="img" aria-label="rocket">
        🚀
      </span>
    </h2>

    <div className="about">
      <div className="orbit">
        <img className="about__photo" src={ME} alt="Daniel Levi at work" />
        <div className="orbit__path" aria-hidden="true">
          <span role="img" aria-label="rocket">🚀</span>
        </div>
      </div>
      <div>
        <p>
          I'm a software engineer with hands-on experience developing full-stack
          applications, AI-powered workflows and cloud-based systems.
        </p>
        <p>
          I like owning a task from design to delivery. I research
          independently, solve problems, learn quickly and work well with a
          team.
        </p>
        <a href="#contact" className="btn btn-primary">
          Let's Talk
        </a>
      </div>
    </div>

    <div className="grid">
      {cards.map(({ Icon, title, text }) => (
        <article key={title} className="card">
          <Icon className="card__icon" />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  </section>
);

export default About;
