import { useEffect, useState } from "react";

export const LINKS = [
  { id: "trang-chu", label: "home" },
  { id: "gioi-thieu", label: "gioi-thieu" },
  { id: "du-an", label: "du-an" },
  { id: "cong-nghe", label: "cong-nghe" },
  { id: "lien-he", label: "lien-he" },
];

const pad = (n) => String(n).padStart(2, "0");

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  return now;
}

// A tmux-style status line pinned to the bottom: one "window" per section, a clock on the right.
export default function Topbar() {
  const [active, setActive] = useState(LINKS[0].id);
  const now = useClock();

  useEffect(() => {
    const onScroll = () => {
      // The current section is the last one whose top has passed a line 40% down the screen.
      const line = window.innerHeight * 0.4;
      let current = LINKS[0].id;
      for (const l of LINKS) {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= line) current = l.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = LINKS[LINKS.length - 1].id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="t-status">
      <span className="t-status-session" aria-hidden="true">
        [dat]
      </span>
      <nav className="t-status-nav" aria-label="Điều hướng chính">
        {LINKS.map((l, i) => (
          <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}>
            <span className="t-status-num" aria-hidden="true">{i}:</span>
            {l.label}
            <span aria-hidden="true">{active === l.id ? "*" : ""}</span>
          </a>
        ))}
      </nav>
      <span className="t-status-clock" aria-hidden="true">
        {pad(now.getHours())}:{pad(now.getMinutes())} {pad(now.getDate())}/{pad(now.getMonth() + 1)}
      </span>
    </header>
  );
}
