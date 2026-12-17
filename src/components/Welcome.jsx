import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Prompt } from "./Blocks.jsx";
import { itPersonalProjects, itSkills, location } from "../data.js";

const KEY = "welcome-seen";
const DURATION = 3600; // ms before the splash lifts by itself
const WORDS_TOP = ["Chào", "mừng", "đến", "với"];
const WORDS_BOTTOM = ["Portfolio", "của", "mình"];

// Boot log lines, with counts taken from the real data.
const BOOT = [
  ["Nạp hồ sơ", "Võ Bá Quốc Đạt"],
  ["Nạp dự án", `${itPersonalProjects.length} dự án · ${itPersonalProjects.filter((p) => p.link).length} đang chạy`],
  ["Nạp công nghệ", `${itSkills.reduce((n, row) => n + row.items.length, 0)} công cụ`],
  ["Kết nối", location],
];

function alreadySeen() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

const EASE = [0.16, 1, 0.3, 1];

const word = (i) => ({
  initial: { opacity: 0, y: "0.5em", filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay: 1.05 + i * 0.09, ease: EASE },
});

// Opening splash, shown once per browser session; click or any key skips it.
// A dark terminal boots, greets, then rolls up like a shutter to uncover the light page.
export default function Welcome() {
  const [open, setOpen] = useState(() => !alreadySeen());

  useEffect(() => {
    if (!open) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const close = () => setOpen(false);
    // A key that skips the splash should not also scroll the page underneath (Space, arrows…).
    const onKey = (e) => {
      e.preventDefault();
      close();
    };
    const timer = setTimeout(close, reduced ? 600 : DURATION);
    window.addEventListener("keydown", onKey);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked: the splash simply shows again next visit */
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="t-welcome"
          onClick={() => setOpen(false)}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="t-welcome-inner">
            <p className="t-welcome-cmd">
              <Prompt /> <span className="t-typed">./chao-mung.sh</span>
            </p>

            <ul className="t-welcome-boot">
              {BOOT.map(([label, value], i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.45 + i * 0.13 }}
                >
                  <span className="t-welcome-ok">[ OK ]</span>
                  <span>{label}</span>
                  <span className="t-welcome-dots" />
                  <span className="t-welcome-val">{value}</span>
                </motion.li>
              ))}
            </ul>

            <p className="t-welcome-title">
              <span className="t-welcome-line">
                {WORDS_TOP.map((w, i) => (
                  <motion.span key={w} {...word(i)}>
                    {w}
                  </motion.span>
                ))}
              </span>
              <span className="t-welcome-line is-selected">
                {WORDS_BOTTOM.map((w, i) => (
                  <motion.span key={w} {...word(WORDS_TOP.length + i)}>
                    {w}
                  </motion.span>
                ))}
                <span className="t-cursor" />
              </span>
            </p>

            <motion.p
              className="t-welcome-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.9, duration: 0.5 }}
            >
              Bấm phím bất kỳ để vào <span aria-hidden="true">↵</span>
            </motion.p>
          </div>

          <span className="t-welcome-progress" style={{ animationDuration: `${DURATION}ms` }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
