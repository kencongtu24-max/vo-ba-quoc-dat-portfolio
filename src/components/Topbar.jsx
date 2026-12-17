import { ICONS } from "./icons.jsx";
import { useEffect, useState } from "react";

export const LINKS = [
  { id: "trang-chu", label: "Hôm nay" },
  { id: "gioi-thieu", label: "Giới thiệu" },
  { id: "du-an", label: "Dự án" },
  { id: "cong-nghe", label: "Công nghệ" },
  { id: "lien-he", label: "Liên hệ" },
];

export default function Topbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(LINKS[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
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
    <header className={`c-topbar${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
      <div className="c-topbar-inner">
        <a className="c-logo" href="#trang-chu" aria-label="Về đầu trang">
          <span className="c-logo-mark" aria-hidden="true">
            {new Date().getDate()}
          </span>
          Quốc Đạt
        </a>
        <button
          type="button"
          className="c-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
        <nav className="c-nav" id="main-nav" aria-label="Điều hướng chính">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              aria-current={active === l.id ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a className="c-btn c-btn-ink c-topbar-cta" href="#lien-he">
          Hẹn gặp <span aria-hidden="true">{ICONS.arrow}</span>
        </a>
      </div>
    </header>
  );
}
