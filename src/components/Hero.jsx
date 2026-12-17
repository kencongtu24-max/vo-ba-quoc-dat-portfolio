import { motion } from "motion/react";
import { ICONS } from "./icons.jsx";
import { Prompt } from "./Blocks.jsx";
import Shell from "./Shell.jsx";
import { contacts, itPersonalProjects, itSkills, location } from "../data.js";

const SOCIALS = contacts.filter((c) => c.href.startsWith("http") || c.icon === "mail");
const pad = (n) => String(n).padStart(2, "0");

const STATS = [
  ["du_an", pad(itPersonalProjects.length)],
  ["cong_nghe", itSkills.reduce((n, row) => n + row.items.length, 0)],
];

const rise = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero({ onOpen }) {
  return (
    <section className="t-hero" id="trang-chu" aria-labelledby="hero-title">
      <div className="t-wrap t-hero-inner">
        <div className="t-hero-text">
          <p className="t-cmd">
            <Prompt /> <span className="t-typed">whoami</span>
          </p>
          <motion.h1 className="t-hero-title" id="hero-title" {...rise(0.55)}>
            Võ Bá
            <br />
            <span className="t-selected">
              Quốc Đạt
              <span className="t-cursor" aria-hidden="true" />
            </span>
          </motion.h1>
          <motion.p className="t-hero-role" {...rise(0.65)}>
            <span className="c-dim">// </span>
            <span className="nowrap">Sinh viên Công nghệ Thông tin</span> ·{" "}
            <span className="nowrap">Full-stack Web Developer</span> · <span className="nowrap">{location}</span>
          </motion.p>
          <motion.p className="t-hero-desc" {...rise(0.72)}>
            Mình xây ứng dụng web gọn gàng, nhanh và dễ dùng: từ phân tích yêu cầu, thiết kế, lập trình đến triển khai cho
            người thật dùng.
          </motion.p>

          <motion.div {...rise(0.8)}>
            <p className="t-cmd">
              <Prompt /> cat stats.env
            </p>
            <dl className="t-stats">
              {STATS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k.toUpperCase()}=</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div className="t-actions" {...rise(0.88)}>
            <a className="t-btn t-btn-solid" href="#du-an">
              ./xem-du-an <span aria-hidden="true">{ICONS.arrow}</span>
            </a>
            <a className="t-btn" href="#lien-he">
              ./lien-he
            </a>
            <span className="t-socials">
              {SOCIALS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  aria-label={c.label}
                  {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {ICONS[c.icon]}
                </a>
              ))}
            </span>
          </motion.div>
        </div>

        <motion.div className="t-hero-shell" {...rise(0.4)}>
          <Shell onOpen={onOpen} />
        </motion.div>
      </div>
    </section>
  );
}
