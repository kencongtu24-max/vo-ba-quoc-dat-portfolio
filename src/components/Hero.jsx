import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ICONS } from "./icons.jsx";
import { contacts, location } from "../data.js";

const PHRASES = ["Sinh viên Công nghệ Thông tin", "Full-stack Web Developer", "Người xây ứng dụng AI"];
const PILLS = ["React", "TypeScript", "Node.js", "NestJS", "PostgreSQL"];
const SOCIALS = contacts.filter((c) => c.href.startsWith("http") || c.icon === "mail");

// Cut-out letters for the wordmark: [char, paper style, tilt in degrees].
const WORD_TOP = [
  ["W", "ink", -4],
  ["E", "paper", 3],
  ["B", "red", -2],
];
const WORD_BOTTOM = [
  ["D", "kraft", 2],
  ["E", "ink", -3],
  ["V", "paper", 4],
];

// Three tape strips under the hero, each scrolling its own words.
const repeat = (words, times) => Array.from({ length: times }, () => words).flat();
const RIBBONS = [
  { tone: "ink", words: repeat(["Sẵn sàng thực tập", "2026", "Web & AI", "Đà Nẵng"], 6) },
  { tone: "red", reverse: true, words: repeat(["React", "TypeScript", "Node.js", "NestJS", "Django", "PostgreSQL", "Docker"], 4) },
  { tone: "paper", words: repeat(["Frontend", "Backend", "Database", "DevOps", "AI Agent", "RAG"], 5) },
];

// Types each phrase out, holds it, deletes it, then moves to the next one.
function useTyping(phrases) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = phrases[index];
    let delay = deleting ? 35 : 75;
    if (!deleting && text === full) delay = 1800;
    if (deleting && text === "") delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, phrases]);

  return text;
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

function Letters({ letters, offset }) {
  return letters.map(([ch, tone, tilt], i) => (
    <motion.span
      key={i}
      className={`x-cut is-${tone}`}
      initial={{ opacity: 0, y: -40, rotate: tilt * 4 }}
      animate={{ opacity: 1, y: 0, rotate: tilt }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.15 + (offset + i) * 0.08 }}
    >
      {ch}
    </motion.span>
  ));
}

// The desk beside the title: a code index card, a to-do sticky note and a stamp.
function Desk() {
  return (
    <div className="x-desk" aria-hidden="true">
      <div className="x-codecard">
        <span className="x-tape x-tape-tl" />
        <p className="x-codecard-name">portfolio.tsx</p>
        <pre>
          <code>
            <span className="t-k">const</span> <span className="t-v">dev</span> = {"{"}
            {"\n  "}name: <span className="t-s">"Quốc Đạt"</span>,
            {"\n  "}stack: [<span className="t-s">"React"</span>, <span className="t-s">"Node"</span>],
            {"\n  "}focus: <span className="t-s">"Web &amp; AI"</span>,
            {"\n  "}openToWork: <span className="t-k">true</span>,
            {"\n"}
            {"}"};{"\n\n"}
            <span className="t-k">export default</span> <span className="t-f">build</span>(dev);
          </code>
        </pre>
      </div>
      <div className="x-note x-note-todo">
        <span className="x-pin" />
        <p className="x-note-title">To-do tuần này:</p>
        <p>
          <s>deploy FinFlow</s> ✓
        </p>
        <p>
          <s>thêm RAG cho Aether</s> ✓
        </p>
        <p>tìm chỗ thực tập ☐</p>
      </div>
      <div className="x-stamp">
        <span>Open to work</span>
        <b>2026</b>
      </div>
      <p className="x-scrawl">code mỗi ngày, deploy thật →</p>
    </div>
  );
}

export default function Hero() {
  const typed = useTyping(PHRASES);

  return (
    <section className="x-hero" id="trang-chu" aria-labelledby="hero-title">
      <div className="x-wrap x-hero-inner">
        <div className="x-hero-text">
          <motion.p className="x-badge" {...rise(0.05)}>
            <span className="x-badge-dot" aria-hidden="true" />
            {location}
          </motion.p>

          <h1 className="x-hero-title" id="hero-title">
            <span className="sr-only">Võ Bá Quốc Đạt — Web Developer</span>
            <span className="x-word" aria-hidden="true">
              <Letters letters={WORD_TOP} offset={0} />
            </span>
            <span className="x-word x-word-2" aria-hidden="true">
              <Letters letters={WORD_BOTTOM} offset={WORD_TOP.length} />
              <motion.span className="x-cut-dot" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: "spring" }} />
            </span>
          </h1>

          <motion.p className="x-signature" {...rise(0.55)} aria-hidden="true">
            Võ Bá Quốc Đạt
          </motion.p>

          <motion.p className="x-typing" {...rise(0.6)}>
            <span className="sr-only">{PHRASES.join(", ")}</span>
            <span aria-hidden="true">{typed}</span>
            <span className="x-caret" aria-hidden="true" />
          </motion.p>
          <motion.p className="x-hero-desc" {...rise(0.65)}>
            Xây ứng dụng web gọn gàng, nhanh và dễ dùng — từ phân tích yêu cầu, thiết kế, lập trình đến triển khai thực tế.
          </motion.p>
          <motion.ul className="x-pills" aria-label="Công nghệ chính" {...rise(0.7)}>
            {PILLS.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </motion.ul>
          <motion.div className="x-actions" {...rise(0.75)}>
            <a className="x-btn x-btn-primary" href="#du-an">
              Xem dự án <span aria-hidden="true">{ICONS.arrow}</span>
            </a>
            <a className="x-btn x-btn-outline" href="#lien-he">
              Liên hệ <span aria-hidden="true">{ICONS.mail}</span>
            </a>
            <span className="x-socials">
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

        <motion.div
          className="x-hero-visual"
          initial={{ opacity: 0, y: 30, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <Desk />
        </motion.div>
      </div>

      <div className="x-ribbons" aria-hidden="true">
        {RIBBONS.map((r) => (
          <div key={r.tone} className={`x-ribbon is-${r.tone}${r.reverse ? " is-reverse" : ""}`}>
            <div className="x-ribbon-track">
              {r.words.map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
