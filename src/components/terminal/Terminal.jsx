import React, { useEffect, useRef, useState } from "react";
import CV from "../../assets/Daniel_Levi_0509773977_Software Developer_CV_2027.docx";
import { jobs } from "../experience/Experience";
import { groups } from "../skills/Skills";
import { projects } from "../portfolio/Portfolio";

const link = (href, text) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

const downloadCV = () => {
  const a = document.createElement("a");
  a.href = CV;
  a.download = "Daniel_Levi_Software_Developer_CV_2027.docx";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

// Each command returns the lines to print
const commands = {
  help: {
    info: "list the commands",
    run: () =>
      Object.entries(commands).map(([name, { info }]) => `${name.padEnd(12)}${info}`),
  },
  about: {
    info: "who I am",
    run: () => [
      "Daniel Levi, software engineer.",
      "Full stack, AI and cloud. Open to work.",
    ],
  },
  skills: {
    info: "what I work with",
    run: () => Object.entries(groups).map(([name, items]) => `${name}: ${items.join(", ")}`),
  },
  experience: {
    info: "where I've worked",
    run: () => jobs.map(({ date, role, company }) => `${date} | ${role} | ${company}`),
  },
  projects: {
    info: "things I've built",
    run: () => projects.map(({ title, github }) => link(github, title)),
  },
  hobbies: {
    info: "what I do for fun",
    run: () => [
      "Robotics and electronics: I spend my free time learning and experimenting.",
      <span className="bots" role="img" aria-label="robots and robotics tools">
        {["🤖", "🦾", "⚙️", "🔋", "🤖"].map((icon, i) => (
          <span key={i}>{icon}</span>
        ))}
      </span>,
    ],
  },
  contact: {
    info: "how to reach me",
    run: () => [
      link("mailto:daniel@danielevi.co.il", "daniel@danielevi.co.il"),
      link("https://wa.me/+972509773977", "WhatsApp 050-9773977"),
      link("https://www.linkedin.com/in/danielevipy/", "LinkedIn"),
      link("https://github.com/danielevipy", "GitHub"),
    ],
  },
  cv: {
    info: "download my CV",
    run: () => {
      downloadCV();
      return ["Downloading CV..."];
    },
  },
  "hire-me": {
    info: "good idea",
    run: () => ["Great choice! Type 'contact' and let's talk."],
  },
  launch: {
    info: "something I love 🚀",
    run: () => ["3... 2... 1... liftoff! 🚀"],
  },
  clear: { info: "clear the screen", run: () => [] },
};

const suggestions = ["help", "skills", "experience", "projects", "hobbies", "contact", "cv", "launch"];

const Terminal = () => {
  const [log, setLog] = useState([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [launches, setLaunches] = useState(0);
  const body = useRef();
  const input = useRef();

  // Scroll inside the terminal only, never the whole page
  useEffect(() => {
    body.current.scrollTop = body.current.scrollHeight;
  }, [log]);

  const execute = (raw) => {
    const name = raw.trim().toLowerCase();
    if (!name) return;
    const past = [...history, name];
    setHistory(past);
    setCursor(past.length);
    setValue("");
    if (name === "clear") {
      setLog([]);
      return;
    }
    const output = Object.prototype.hasOwnProperty.call(commands, name)
      ? commands[name].run()
      : [`command not found: ${name}. Type 'help'.`];
    // a new key restarts the animation on every launch
    if (name === "launch") setLaunches((n) => n + 1);
    setLog((prev) => [...prev, { name, output }]);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") execute(value);
    else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(
        history.length,
        Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1))
      );
      setCursor(next);
      setValue(history[next] || "");
    }
  };

  return (
    <section id="terminal" className="container reveal">
      <p className="section-label">{"// try it"}</p>
      <h2 className="section-title">Terminal</h2>

      <div className="console">
        <div className="console__bar">
          <span />
          <span />
          <span />
          <p>visitor@danielevi: ~</p>
        </div>
        <div className="console__body" ref={body} onClick={() => {
          if (!window.getSelection().toString()) input.current.focus({ preventScroll: true });
        }}>
          <div className="t-dim">Welcome! Type 'help' and press Enter.</div>
          <div aria-live="polite">
            {log.map(({ name, output }, i) => (
              <div key={i}>
                <div>
                  <span className="t-accent">$ </span>
                  {name}
                </div>
                {output.map((line, j) => (
                  <div key={j} className="console__line">{line}</div>
                ))}
              </div>
            ))}
          </div>
          <label className="console__prompt">
            <span className="t-accent">$</span>
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              aria-label="Terminal command"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
            />
          </label>
        </div>
      </div>

      {launches > 0 && (
        <div key={launches} className="liftoff" aria-hidden="true">
          🚀
        </div>
      )}

      <div className="console__suggestions">
        {suggestions.map((name) => (
          <button key={name} type="button" className="btn" onClick={() => execute(name)}>
            {name}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Terminal;
