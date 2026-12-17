import { Reveal, SectionHead } from "./Blocks.jsx";
import { getTechIcon } from "../techIcons.js";
import { itSkills } from "../data.js";

function TechMark({ name }) {
  const icon = getTechIcon(name);
  if (!icon) {
    const initials = name
      .split(/[\s-]+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2);
    return (
      <span className="c-tech-mono" aria-hidden="true">
        {initials}
      </span>
    );
  }
  return (
    <svg className="c-tech-logo" viewBox="0 0 24 24" aria-hidden="true" style={{ color: icon.color }}>
      <path d={icon.path} />
    </svg>
  );
}

// The skills set out like a timetable: one ruled row per group.
export default function Stack() {
  return (
    <section className="c-sec" id="cong-nghe" aria-labelledby="stack-title">
      <div className="c-wrap">
        <SectionHead
          no="03"
          kicker="Bảng công cụ"
          title="Công nghệ"
          subtitle="Đều là những thứ mình đã dùng trong dự án thật, xếp theo nhóm."
          id="stack-title"
        />
        <Reveal className="c-table">
          {itSkills.map((row) => (
            <section className="c-row" key={row.cat} aria-label={row.cat}>
              <h3 className="c-row-head">
                {row.cat}
                <span>{row.items.length}</span>
              </h3>
              <ul className="c-row-items">
                {row.items.map((s) => (
                  <li key={s}>
                    <TechMark name={s} />
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
