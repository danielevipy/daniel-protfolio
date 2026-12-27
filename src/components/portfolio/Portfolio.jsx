import React, { useState } from "react";
import { FaGithub, FaComments, FaUsers, FaShoppingCart, FaStickyNote, FaThLarge, FaGlobeAmericas, FaTasks, FaStore, FaImages, FaBlog, FaDumbbell, FaGamepad, FaLaptopCode } from "react-icons/fa";

export const projects = [
  {
    title: "Messaging System",
    text: "REST API for user messaging with token authentication, read status and filtering.",
    stack: ["Django", "DRF", "SQL"],
    Icon: FaComments,
    github: "https://github.com/danielevipy/messaging_system/tree/dev",
  },
  {
    title: "CRM System",
    text: "Customer relationship management web app.",
    stack: ["Django", "SQL"],
    Icon: FaUsers,
    github: "https://github.com/danielevipy/Django-CRM",
  },
  {
    title: "Ecommerce Store",
    text: "Full-stack online store.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    Icon: FaShoppingCart,
    github: "https://github.com/danielevipy/oved_store_eco",
  },
  {
    title: "Notes",
    text: "A small, fast note-taking app.",
    stack: ["TypeScript", "React", "Vite"],
    Icon: FaStickyNote,
    github: "https://github.com/danielevipy/notes",
    demo: "https://notes.danielevi.co.il/",
  },
  {
    title: "Game of Life",
    text: "Conway's cellular automaton in the browser.",
    stack: ["React", "Vite"],
    Icon: FaThLarge,
    github: "https://github.com/danielevipy/game_of_life",
    demo: "https://gameoflife.danielevi.co.il/",
  },
  {
    title: "Earth",
    text: "3D globe rendered in the browser.",
    stack: ["Three.js", "React"],
    Icon: FaGlobeAmericas,
    github: "https://github.com/danielevipy/earth",
  },
  {
    title: "Task Manager",
    text: "Node.js API for managing tasks.",
    stack: ["Node.js", "Express", "MongoDB"],
    Icon: FaTasks,
    github: "https://github.com/danielevipy/TaskManager",
  },
  {
    title: "Store API",
    text: "REST API for a store.",
    stack: ["Node.js", "Express", "MongoDB"],
    Icon: FaStore,
    github: "https://github.com/danielevipy/Store-API",
  },
  {
    title: "Gallery",
    text: "Image gallery web app.",
    stack: ["React", "Node.js", "Express"],
    Icon: FaImages,
    github: "https://github.com/danielevipy/ms_app_daniel_levi",
  },
  {
    title: "Blog",
    text: "Full-stack blog.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    Icon: FaBlog,
    github: "https://github.com/danielevipy/InBalance",
  },
  {
    title: "Personal Trainer Website",
    text: "Website for a personal trainer.",
    stack: ["React"],
    Icon: FaDumbbell,
    github: "https://github.com/danielevipy/client",
  },
  {
    title: "Hangman Game",
    text: "The classic word game.",
    stack: ["Python"],
    Icon: FaGamepad,
    github: "https://github.com/danielevipy/HangmanGame",
  },
  {
    title: "This Portfolio",
    text: "The site you're looking at.",
    stack: ["React"],
    Icon: FaLaptopCode,
    github: "https://github.com/danielevipy/daniel-protfolio",
  },
];

const STEP = 3;

const Portfolio = () => {
  const [count, setCount] = useState(6);

  return (
  <section id="portfolio" className="container reveal">
    <p className="section-label">{"// selected work"}</p>
    <h2 className="section-title">Portfolio</h2>

    <div className="grid">
      {projects.slice(0, count).map(({ title, text, stack, Icon, github, demo }) => (
        <article key={title} className="card project">
          <div className="project__cover">
            <Icon />
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
          <ul className="chips">
            {stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="project__links">
            <a href={github} className="btn" target="_blank" rel="noopener noreferrer">
              Code
            </a>
            {demo && (
              <a href={demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Live Demo
              </a>
            )}
          </div>
        </article>
      ))}
    </div>

    <div className="center project__actions">
      {count < projects.length && (
        <button type="button" className="btn btn-primary" onClick={() => setCount(count + STEP)}>
          Load More
        </button>
      )}
      <a className="btn" href="https://github.com/danielevipy" target="_blank" rel="noopener noreferrer">
        <FaGithub /> More on GitHub
      </a>
    </div>
  </section>
  );
};

export default Portfolio;
