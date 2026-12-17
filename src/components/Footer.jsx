import { Prompt } from "./Blocks.jsx";
import { goal } from "../data.js";

export default function Footer() {
  return (
    <footer className="t-footer">
      <div className="t-wrap">
        <p className="t-cmd">
          <Prompt /> exit
        </p>
        <p className="c-dim">logout</p>
        <p className="c-dim">Saving session... completed.</p>
        <p className="t-footer-tag">{goal.tagline}</p>
        <p className="t-footer-copy">
          [Tiến trình đã kết thúc] · © {new Date().getFullYear()} Võ Bá Quốc Đạt · Web Developer · Đà Nẵng
        </p>
      </div>
    </footer>
  );
}
