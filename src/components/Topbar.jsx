import { ICONS } from "./icons.jsx";
import { useEffect, useState } from "react";

export const LINKS = [
  { id: "trang-chu", label: "Trang chủ" },
  { id: "gioi-thieu", label: "Giới thiệu" },
  { id: "du-an", label: "Dự án" },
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
    <header className={`x-topbar${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-open" : ""}`}>
      <div className="x-topbar-inner">
        <a className="x-logo" href="#trang-chu" aria-label="Về đầu trang">
          Quốc Đạt
          <small aria-hidden="true">Portfolio</small>
        </a>
        <button
          type="button"
          className="x-menu-btn"
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
        <nav className="x-nav" id="main-nav" aria-label="Điều hướng chính">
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
        <a className="x-btn x-btn-outline x-topbar-cta" href="#lien-he">
          Liên hệ ngay <span aria-hidden="true">{ICONS.arrow}</span>
        </a>
      </div>
    </header>
  );
}
