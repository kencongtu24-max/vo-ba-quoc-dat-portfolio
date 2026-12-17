import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ICONS } from "./icons.jsx";
import { Prompt } from "./Blocks.jsx";

const KEY = "welcome-seen";
const WORDS_TOP = ["Chào", "mừng", "đến", "với"];
const WORDS_BOTTOM = ["Portfolio", "của", "mình"];

function alreadySeen() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

const word = (i) => ({
  initial: { opacity: 0, y: 18, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.5, delay: 0.35 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
});

// Opening splash, shown once per browser session; click or any key skips it. Styled as a script run in the shell.
export default function Welcome() {
  const [open, setOpen] = useState(() => !alreadySeen());

  useEffect(() => {
    if (!open) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const close = () => setOpen(false);
    const timer = setTimeout(close, reduced ? 600 : 3200);
    window.addEventListener("keydown", close);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked: the splash simply shows again next visit */
    }
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="t-welcome"
          onClick={() => setOpen(false)}
          exit={{ opacity: 0, scale: 1.04, filter: "blur(10px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="t-welcome-inner">
            <p className="t-welcome-cmd">
              <Prompt /> <span className="t-typed">./chao-mung.sh</span>
            </p>
            <div className="t-welcome-icons">
              {[ICONS.code, ICONS.user, ICONS.github].map((icon, i) => (
                <motion.span
                  key={i}
                  className="t-welcome-icon"
                  initial={{ opacity: 0, y: -14, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  {icon}
                </motion.span>
              ))}
            </div>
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
              </span>
            </p>
            <motion.p
              className="t-welcome-url"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.6 }}
            >
              <span aria-hidden="true">{ICONS.globe}</span>
              Võ Bá Quốc Đạt · Web Developer
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
