import React from "react";

export const groups = {
  Languages: ["JavaScript", "TypeScript", "Python", "Java", "C/C++"],
  Frontend: ["React", "Redux", "HTML", "CSS"],
  "Backend & APIs": ["Node.js", "Express", "Koa", "Django", "REST APIs", "WebSockets", "Pub/Sub", "Event Listeners"],
  Databases: ["PostgreSQL", "MongoDB", "SQL", "Supabase", "Pinecone"],
  "AI & Automation": ["AWS Bedrock", "Claude", "OpenAI", "Anthropic", "LangChain", "LangGraph", "LangSmith", "Langfuse", "n8n", "Embeddings", "Vector search"],
  "Cloud & DevOps": ["AWS EC2", "AWS S3", "Docker", "Linux", "GitHub Actions", "CI/CD"],
  Testing: ["Playwright", "E2E testing", "Unit testing"],
};

const Skills = () => (
  <section id="skills" className="container reveal">
    <p className="section-label">{"// my toolkit"}</p>
    <h2 className="section-title">Skills</h2>
    <div className="grid">
      {Object.entries(groups).map(([name, items]) => (
        <article key={name} className="card">
          <h3>{name}</h3>
          <ul className="chips">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Skills;
