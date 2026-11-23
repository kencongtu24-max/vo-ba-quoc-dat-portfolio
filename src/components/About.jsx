import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { contacts, itSkills } from "../data.js";

const GITHUB = contacts.find((c) => c.icon === "github");

const STATS = [
  {
    value: itSkills.reduce((n, row) => n + row.items.length, 0),
    label: "Công nghệ",
    note: "Đã dùng trong dự án thật",
    tone: "yellow",
  },
  {
    value: itSkills.length,
    label: "Nhóm kỹ năng",
    note: "Frontend, Backend, Database, DevOps, AI…",
    tone: "pink",
  },
];

export default function About() {
  return (
    <section className="x-sec" id="gioi-thieu" aria-labelledby="about-title">
      <div className="x-wrap">
        <div className="x-about">
          <Reveal className="x-avatar" y={40}>
            <figure className="x-polaroid">
              <span className="x-tape x-tape-top" aria-hidden="true" />
              <img
                src={`${import.meta.env.BASE_URL}avatar.jpg`}
                alt="Ảnh chân dung Võ Bá Quốc Đạt"
                width="560"
                height="700"
                loading="lazy"
              />
              <figcaption>Quốc Đạt, 2026 — Đà Nẵng</figcaption>
            </figure>
            <span className="x-avatar-doodle" aria-hidden="true">
              ✶
            </span>
          </Reveal>

          <Reveal className="x-about-text" delay={0.1}>
            <SectionHead kicker="Về mình" title="Giới thiệu" id="about-title" />
            <p className="x-hello">
              Xin chào, mình là <mark>Võ Bá Quốc Đạt</mark>
            </p>
            <p>
              Sinh viên ngành Công nghệ Thông tin tại <strong>Trường Đại học Đông Á</strong>, có định hướng phát triển trong
              lĩnh vực <strong>Web &amp; Software Development</strong>. Có khả năng tự xây dựng ứng dụng web từ khâu phân tích
              yêu cầu, thiết kế giao diện, lập trình đến triển khai thực tế.
            </p>

            <div className="x-stats">
              {STATS.map((s) => (
                <a className={`x-stat is-${s.tone}`} href="#du-an" key={s.label}>
                  <span className="x-stat-value">{s.value}</span>
                  <span className="x-stat-label">{s.label}</span>
                  <span className="x-stat-note">{s.note}</span>
                </a>
              ))}
            </div>

            <div className="x-actions">
              <a className="x-btn x-btn-primary" href={GITHUB.href} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true">{ICONS.github}</span> Xem GitHub
              </a>
              <a className="x-btn x-btn-outline" href="#du-an">
                <span aria-hidden="true">{ICONS.code}</span> Xem dự án
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
