import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { aboutInfo, contacts, education, experience, goal, location } from "../data.js";

const GITHUB = contacts.find((c) => c.icon === "github");

// The record card: birthday, hometown, where I live now and school.
const RECORD = [
  ...aboutInfo.map(({ label, value }) => ({ label, value })),
  { label: "Nơi ở", value: location },
  ...education.map((e) => ({ label: "Học vấn", value: e.title, detail: e.detail })),
];

export default function About() {
  return (
    <section className="c-sec" id="gioi-thieu" aria-labelledby="about-title">
      <div className="c-wrap">
        <SectionHead no="01" kicker="Lý lịch" title="Giới thiệu" id="about-title" />

        <div className="c-about">
          <Reveal className="c-photo" y={40}>
            <figure>
              <img
                src={`${import.meta.env.BASE_URL}avatar.jpg`}
                alt="Ảnh chân dung Võ Bá Quốc Đạt"
                width="560"
                height="700"
                loading="lazy"
              />
              <figcaption>
                <span>Ảnh</span> Quốc Đạt, {location}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="c-about-text" delay={0.1}>
            <p className="c-hello">
              Xin chào, mình là <strong>Võ Bá Quốc Đạt</strong>.
            </p>
            <p className="c-lead">
              Sinh viên ngành Công nghệ Thông tin tại Trường Đại học Đông Á, định hướng Web &amp; Software Development. Mình
              thích tự làm trọn một sản phẩm: phân tích yêu cầu, thiết kế giao diện, viết frontend lẫn backend, rồi đưa lên
              mạng cho người thật dùng.
            </p>

            <dl className="c-record">
              {RECORD.map((r) => (
                <div key={r.label + r.value}>
                  <dt>{r.label}</dt>
                  <dd>
                    {r.value}
                    {r.detail && <small>{r.detail}</small>}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="c-minihead">Đã làm</h3>
            <ul className="c-ledger">
              {experience.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>

            <a className="c-btn c-btn-line" href={GITHUB.href} target="_blank" rel="noopener noreferrer">
              <span aria-hidden="true">{ICONS.github}</span> Xem GitHub
            </a>
          </Reveal>
        </div>

        <Reveal className="c-motto">
          <p className="c-motto-tag">{goal.tagline}</p>
          <p className="c-motto-text">{goal.text}</p>
        </Reveal>
      </div>
    </section>
  );
}
