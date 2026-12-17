import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { aboutInfo, contacts, education, experience, goal, location } from "../data.js";

const GITHUB = contacts.find((c) => c.icon === "github");

// Front matter of about.md: birthday, hometown, where I live now and school.
const RECORD = [
  ["ngay_sinh", aboutInfo.find((a) => a.label === "Ngày sinh")?.value],
  ["que_quan", aboutInfo.find((a) => a.label === "Quê quán")?.value],
  ["noi_o", location],
  ...education.flatMap((e) => [
    ["truong", e.title],
    ["nganh", e.detail],
  ]),
];

export default function About() {
  return (
    <section className="t-sec" id="gioi-thieu" aria-labelledby="about-title">
      <div className="t-wrap">
        <SectionHead cmd="cat gioi-thieu.md" title="Giới thiệu" id="about-title" />

        <div className="t-about">
          <Reveal className="t-photo">
            <figure>
              <img
                src={`${import.meta.env.BASE_URL}avatar.jpg`}
                alt="Ảnh chân dung Võ Bá Quốc Đạt"
                width="560"
                height="700"
                loading="lazy"
              />
              <figcaption>
                <span className="c-link">avatar.jpg</span> <span className="c-dim">560×700 · {location}</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="t-about-text" delay={0.08}>
            <p className="t-hello">
              Xin chào, mình là <span className="c-string">Võ Bá Quốc Đạt</span>.
            </p>
            <p className="t-lead">
              Sinh viên ngành Công nghệ Thông tin tại Trường Đại học Đông Á, định hướng Web &amp; Software Development. Mình
              thích tự làm trọn một sản phẩm: phân tích yêu cầu, thiết kế giao diện, viết frontend lẫn backend, rồi đưa lên
              mạng cho người thật dùng.
            </p>

            <dl className="t-yaml">
              {RECORD.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}:</dt>
                  <dd>"{v}"</dd>
                </div>
              ))}
            </dl>

            <h3 className="t-minihead">Đã làm</h3>
            <ul className="t-list">
              {experience.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>

            <a className="t-btn" href={GITHUB.href} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">{ICONS.github}</span> git remote -v
            </a>
          </Reveal>
        </div>

        <Reveal as="blockquote" className="t-quote">
          <p className="t-quote-tag">{goal.tagline}</p>
          <p className="t-quote-text">{goal.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
