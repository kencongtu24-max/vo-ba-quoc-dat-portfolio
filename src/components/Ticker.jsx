import { itSkills, location } from "../data.js";

// Three tilted strips of scrolling words under the hero, as in the scrapbook version.
const repeat = (words, times) => Array.from({ length: times }, () => words).flat();

const STRIPS = [
  { tone: "dark", words: repeat(["Sẵn sàng thực tập", "2026", "Web & AI", location], 4) },
  {
    tone: "bright",
    reverse: true,
    words: repeat(["React", "TypeScript", "Node.js", "NestJS", "Django", "PostgreSQL", "Docker", "Claude API"], 2),
  },
  { tone: "plain", words: repeat(itSkills.map((row) => row.cat), 3) },
];

export default function Ticker() {
  return (
    <div className="t-ticker" aria-hidden="true">
      {STRIPS.map((s) => (
        <div key={s.tone} className={`t-strip is-${s.tone}${s.reverse ? " is-reverse" : ""}`}>
          {/* The words twice over, so sliding by half the track loops without a seam. */}
          <div className="t-strip-track">
            {[...s.words, ...s.words].map((w, i) => (
              <span key={i}>{w}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
