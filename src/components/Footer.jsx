import { LINKS } from "./Topbar.jsx";

export default function Footer() {
  return (
    <footer className="x-footer">
      <div className="x-wrap x-footer-inner">
        <p className="x-footer-brand">
          Quốc Đạt
          <small>Portfolio</small>
        </p>
        <nav className="x-footer-nav" aria-label="Liên kết cuối trang">
          {LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <p className="x-footer-big" aria-hidden="true">
        Võ Bá Quốc Đạt
      </p>
      <p className="x-footer-copy">© {new Date().getFullYear()} Võ Bá Quốc Đạt · Web Developer</p>
    </footer>
  );
}
