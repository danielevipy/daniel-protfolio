import React from "react";
import ME from "../../assets/me.jpeg";
import CV from "../../assets/Daniel_Levi_0509773977_Software Developer_CV_2027.docx";
import Socials from "../socials/Socials";
import { Typing } from "../effects/Effects";

const roles = ["Software Engineer", "Full Stack Developer", "AI Builder"];

const Header = () => {
  return (
    <header id="home" className="hero container">
      <div className="hero__text">
        <p className="badge">
          <span className="badge__dot" /> Open to work
        </p>
        <h1>Daniel Levi</h1>
        <h2 className="hero__role" aria-label="Software Engineer">
          <Typing words={roles} />
        </h2>
        <p className="hero__focus">Full Stack · AI · Cloud</p>
        <p className="hero__lead">
          I build full-stack applications, AI-powered workflows and cloud-based
          systems, and take them from design to delivery.
        </p>
        <div className="hero__cta">
          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
          <a
            href={CV}
            download="Daniel_Levi_Software_Developer_CV_2027.docx"
            className="btn"
          >
            Download CV
          </a>
        </div>
        <Socials className="socials" />
      </div>

      <div className="hero__visual">
        <div className="hero__ring">
          <img className="hero__photo" src={ME} alt="Daniel Levi" />
        </div>
        <pre className="terminal" aria-hidden="true">
          <span className="t-dim">$ </span>whoami{"\n"}
          <span className="t-accent">software-engineer</span>
          {"\n"}
          <span className="t-dim">$ </span>stack --top{"\n"}
          <span className="t-accent">react node typescript aws ai</span>
          <span className="cursor" />
        </pre>
      </div>
    </header>
  );
};

export default Header;
