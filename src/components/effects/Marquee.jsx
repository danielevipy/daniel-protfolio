import React from "react";

const tech = ["React", "TypeScript", "Node.js", "Python", "PostgreSQL", "MongoDB", "AWS Bedrock", "LangChain", "LangGraph", "Docker", "Playwright", "n8n"];

// The list is rendered twice so the loop has no visible seam
const Marquee = () => (
  <div className="marquee" aria-hidden="true">
    <div className="marquee__track">
      {[...tech, ...tech].map((name, i) => (
        <span key={i}>{name}</span>
      ))}
    </div>
  </div>
);

export default Marquee;
