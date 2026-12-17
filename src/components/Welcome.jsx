import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Prompt } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { itPersonalProjects, itSkills, location } from "../data.js";

const KEY = "welcome-seen";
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
// Key-cap icons over the title: web, stack, AI (lit, in the middle), world, code host.
const KEYCAPS = [ICONS.code, ICONS.layers, ICONS.sparkle, ICONS.globe, ICONS.github];
// Faint code tokens drifting in the side margins: [text, left %, top %].
const TOKENS = [
  ["npm run dev", 7, 18],
  ["=>", 16, 44],
  ["git push", 6, 70],
  ["{ }", 18, 84],
  ["<App />", 82, 16],
  ["useState()", 86, 38],
  ["200 OK", 80, 64],
  ["</>", 90, 82],
];
const pad = (n) => String(n).padStart(2, "0");

// Ticking HH:MM:SS for the corner read-out.
function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      {pad(now.getHours())}:{pad(now.getMinutes())}:{pad(now.getSeconds())}
    </>
  );
}
const SCROLL_KEYS = new Set([" ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]);

const word = (i) => ({
  initial: { opacity: 0, y: "0.5em", filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.55, delay: 1.05 + i * 0.09, ease: EASE },
});

// Opening splash, shown once per browser session. It waits: Enter (or a tap on touch screens,
// which have no Enter key) lets the visitor in. A dark terminal boots, greets, then rolls up
// like a shutter to uncover the light page.
export default function Welcome() {
  const [open, setOpen] = useState(() => !alreadySeen());

  // Remember the visit only once the visitor has actually gone in.
  useEffect(() => {
    if (open) return;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage blocked: the splash simply shows again next visit */
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        setOpen(false);
      } else if (SCROLL_KEYS.has(e.key)) {
        // the page underneath stays put while the splash is up
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="t-welcome"
          onClick={() => {
            // touch screens have no Enter key, so a tap lets them in
            if (window.matchMedia("(hover: none)").matches) setOpen(false);
          }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          {/* Corner brackets and read-outs, like a screen recorder's HUD. */}
          <div className="t-welcome-frame" />
          <span className="t-welcome-hud is-tl">
            <span className="t-welcome-rec" /> dat@danang ~/portfolio
          </span>
          <span className="t-welcome-hud is-tr">
            <Clock />
          </span>
          <span className="t-welcome-hud is-bl">zsh · UTF-8</span>
          <span className="t-welcome-hud is-br">Web &amp; AI · 2026</span>

          {TOKENS.map(([t, x, y], i) => (
            <motion.span
              key={t}
              className="t-welcome-token"
              style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${-i * 1.3}s` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
            >
              {t}
            </motion.span>
          ))}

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

            <div className="t-welcome-keys">
              {KEYCAPS.map((icon, i) => (
                <motion.span
                  key={i}
                  className="t-welcome-key"
                  initial={{ opacity: 0, y: -18, scale: 0.6 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.85 + i * 0.08, ease: [0.34, 1.56, 0.64, 1] }}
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
                    {/* the cursor rides on the last word so it never wraps onto a line of its own */}
                    {i === WORDS_BOTTOM.length - 1 && <span className="t-cursor" />}
                  </motion.span>
                ))}
              </span>
            </p>

            <motion.p
              className="t-welcome-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.9, duration: 0.5 }}
            >
              <span className="t-welcome-hint-key">
                Bấm <kbd>Enter</kbd> để vào
              </span>
              <span className="t-welcome-hint-touch">Chạm vào màn hình để vào</span>
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
