import { Reveal, SectionHead } from "./Blocks.jsx";
import { getTechIcon } from "../techIcons.js";
import { itSkills } from "../data.js";

function TechMark({ name }) {
  const icon = getTechIcon(name);
  if (!icon) return null;
  return (
    <svg className="t-tech-logo" viewBox="0 0 24 24" aria-hidden="true" style={{ color: icon.color }}>
      <path d={icon.path} />
    </svg>
  );
}

// The skills printed as a syntax-highlighted JSON file, one key per group.
export default function Stack() {
  return (
    <section className="t-sec" id="cong-nghe" aria-labelledby="stack-title">
      <div className="t-wrap">
        <SectionHead
          cmd="cat cong-nghe.json"
          title="Công nghệ"
          subtitle="Đều là những thứ mình đã dùng trong dự án thật, xếp theo nhóm."
          id="stack-title"
        />
        <Reveal className="t-file">
          <div className="t-file-bar">
            <span>cong-nghe.json</span>
            <span className="c-dim">{itSkills.length} nhóm</span>
          </div>
          <div className="t-json">
            <span className="t-json-brace" aria-hidden="true">
              {"{"}
            </span>
            {itSkills.map((row, i) => (
              <section className="t-json-row" key={row.cat} aria-label={row.cat}>
                <h3 className="t-json-key">
                  <span aria-hidden="true">"</span>
                  {row.cat.toLowerCase()}
                  <span aria-hidden="true">": [</span>
                </h3>
                <ul className="t-json-items">
                  {row.items.map((s, j) => (
                    <li key={s}>
                      <TechMark name={s} />
                      <span>
                        <span className="c-string">"{s}"</span>
                        {j < row.items.length - 1 && <span className="c-dim">,</span>}
                      </span>
                    </li>
                  ))}
                </ul>
                <span className="t-json-close" aria-hidden="true">
                  ]{i < itSkills.length - 1 ? "," : ""}
                </span>
              </section>
            ))}
            <span className="t-json-brace" aria-hidden="true">
              {"}"}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
