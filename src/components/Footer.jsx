import { LINKS } from "./Topbar.jsx";
import { goal } from "../data.js";

export default function Footer() {
  return (
    <footer className="c-footer">
      <div className="c-wrap c-footer-inner">
        <p className="c-footer-big">
          Quốc Đạt<span aria-hidden="true">.</span>
        </p>
        <div className="c-footer-side">
          <p className="c-footer-tag">{goal.tagline}</p>
          <nav className="c-footer-nav" aria-label="Liên kết cuối trang">
            {LINKS.map((l) => (
              <a key={l.id} href={`#${l.id}`}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <p className="c-wrap c-footer-copy">© {new Date().getFullYear()} Võ Bá Quốc Đạt · Web Developer · Đà Nẵng</p>
    </footer>
  );
}
