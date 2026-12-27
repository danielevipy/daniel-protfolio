import React from "react";
import { BsLinkedin } from "react-icons/bs";
import { FaGithub } from "react-icons/fa";

const Socials = ({ className }) => (
  <div className={className}>
    <a
      href="https://www.linkedin.com/in/danielevipy/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
    >
      <BsLinkedin />
    </a>
    <a
      href="https://github.com/danielevipy"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
    >
      <FaGithub />
    </a>
  </div>
);

export default Socials;
