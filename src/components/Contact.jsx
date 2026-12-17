import { useState } from "react";
import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { contacts, location } from "../data.js";

const EMAIL = contacts.find((c) => c.icon === "mail")?.value;

const ROWS = [
  ...contacts.map((c) => ({ ...c, external: c.href.startsWith("http") })),
  { label: "Vị trí", value: `${location}, Việt Nam`, icon: "pin" },
];

function ContactRow({ label, value, href, icon, external }) {
  const body = (
    <>
      <span className="c-link-icon" aria-hidden="true">
        {ICONS[icon]}
      </span>
      <span className="c-link-text">
        <span className="c-link-label">{label}</span>
        <span className="c-link-value">{value}</span>
      </span>
      {href && (
        <span className="c-link-arrow" aria-hidden="true">
          {external ? ICONS.external : ICONS.arrow}
        </span>
      )}
    </>
  );
  return (
    <li>
      {href ? (
        <a className="c-link" href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
          {body}
        </a>
      ) : (
        <div className="c-link">{body}</div>
      )}
    </li>
  );
}

// An appointment slip that opens the visitor's mail app with everything pre-filled; nothing is stored.
export default function Contact() {
  const [form, setForm] = useState({ name: "", reply: "", message: "" });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Liên hệ từ ${form.name}`;
    const body = [`Họ tên: ${form.name}`, `Liên hệ lại: ${form.reply || "(không để lại)"}`, "", form.message].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="c-sec" id="lien-he" aria-labelledby="contact-title">
      <div className="c-wrap">
        <SectionHead
          no="04"
          kicker="Hẹn gặp"
          title="Cùng làm gì đó nhé?"
          subtitle="Thực tập, dự án hay chỉ muốn trao đổi về công nghệ đều được. Để lại lời nhắn hoặc liên hệ trực tiếp."
          id="contact-title"
        />

        <div className="c-contact">
          <Reveal as="ul" className="c-links">
            {ROWS.map((c) => (
              <ContactRow key={c.label} {...c} />
            ))}
          </Reveal>

          <Reveal className="c-slip" delay={0.1}>
            <div className="c-slip-band">
              <span>Phiếu hẹn</span>
              <span>Gửi Quốc Đạt</span>
            </div>
            <form className="c-form" onSubmit={onSubmit}>
              <label className="c-field">
                <span>Họ và tên</span>
                <input required autoComplete="name" value={form.name} onChange={set("name")} />
              </label>
              <label className="c-field">
                <span>Email / số điện thoại</span>
                <input autoComplete="email" value={form.reply} onChange={set("reply")} />
              </label>
              <label className="c-field">
                <span>Lời nhắn</span>
                <textarea required rows={4} value={form.message} onChange={set("message")} />
              </label>
              <button className="c-btn c-btn-red c-btn-block" type="submit">
                Gửi lời nhắn <span aria-hidden="true">{ICONS.send}</span>
              </button>
              <p className="c-form-note">Bấm gửi sẽ mở ứng dụng email của bạn với lời nhắn đã điền sẵn.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
