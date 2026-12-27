import React, { useEffect, useState } from "react";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Typing = ({ words }) => {
  const [word, setWord] = useState(0);
  const [length, setLength] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return undefined;
    const full = length === words[word].length;
    const delay = !deleting && full ? 1800 : deleting ? 40 : 80;
    const timer = setTimeout(() => {
      if (!deleting && full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setWord((word + 1) % words.length);
      } else setLength(length + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [words, word, length, deleting]);

  return (
    <>
      <span className="gradient-text">{words[word].slice(0, length)}</span>
      <span className="caret" />
    </>
  );
};

// Scroll progress bar + the glow that follows the mouse over cards
const Effects = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.pageYOffset / max : 0);
    };
    const onMove = (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <div className="progress" style={{ transform: `scaleX(${progress})` }} />;
};

export default Effects;
