import React from "react";

export const jobs = [
  {
    date: "Mar 2026 - Present",
    role: "Full Stack Developer",
    company: "Code Blue Cyber",
    tech: ["React", "Node.js", "TypeScript", "PostgreSQL", "Supabase", "AWS", "Playwright"],
  },
  {
    date: "Aug 2024 - Mar 2026",
    role: "Full Stack Developer",
    company: "Lendlord · Tel Aviv",
    tech: ["React", "TypeScript", "Node.js (Koa)", "MongoDB", "LangChain", "Pinecone"],
  },
  {
    date: "Jun 2024 - Aug 2024",
    role: "Backend Developer",
    company: "WeWise · Tel Aviv",
    tech: ["Node.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    date: "Dec 2016 - Jan 2018",
    role: "Android Developer",
    company: "Helicon Books · Herzliya",
    tech: ["Java", "Android SDK", "SQL", "REST APIs"],
  },
  {
    date: "2013 - 2015",
    role: "Military Service",
    company: "Israeli Air Force",
    tech: [],
  },
];

const education = [
  "Open University of Israel: Computer Science coursework",
  "HackerU College: Web and Mobile Development",
  "SheCodes",
  "Udemy courses",
];

const Experience = () => (
  <section id="experience" className="container reveal">
    <p className="section-label">{"// where I've worked"}</p>
    <h2 className="section-title">Experience</h2>

    <ol className="timeline">
      {jobs.map(({ date, role, company, tech }) => (
        <li key={company} className="card">
          <span className="timeline__date">{date}</span>
          <h3>{role}</h3>
          <p>{company}</p>
          {tech.length > 0 && (
            <ul className="chips">
              {tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>

    <h3 className="subtitle">Education</h3>
    <ul className="chips chips--center">
      {education.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </section>
);

export default Experience;
