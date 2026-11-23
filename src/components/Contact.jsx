import { useState } from "react";
import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { contacts, location } from "../data.js";

const EMAIL = contacts.find((c) => c.icon === "mail")?.value;

const CARDS = [
  ...contacts.map((c) => ({ ...c, external: c.href.startsWith("http") })),
  { label: "Vị trí", value: `${location}, Việt Nam`, icon: "pin" },
];

function ContactCard({ label, value, href, icon, external }) {
  const body = (
    <>
      <span className={`x-link-icon is-${icon}`} aria-hidden="true">
        {ICONS[icon]}
      </span>
      <span className="x-link-text">
        <span className="x-link-label">{label}</span>
        <span className="x-link-value">{value}</span>
      </span>
    </>
  );
  return href ? (
    <a className="x-link" href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {body}
    </a>
  ) : (
    <div className="x-link">{body}</div>
  );
}

// Message form that opens the visitor's mail app with everything pre-filled; nothing is stored.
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
    <section className="x-sec" id="lien-he" aria-labelledby="contact-title">
      <div className="x-wrap">
        <SectionHead
          kicker="Liên hệ"
          title="Cùng làm gì đó nhé?"
          subtitle="Để lại lời nhắn bên dưới hoặc liên hệ trực tiếp qua email, điện thoại."
          id="contact-title"
        />

        <div className="x-contact">
          <Reveal className="x-panel x-letter">
            <div className="x-panel-head">
              <div>
                <h3 className="x-panel-title">Gửi lời nhắn</h3>
                <p className="x-panel-sub">Thực tập, dự án hay chỉ muốn trao đổi về công nghệ — đều được.</p>
              </div>
              <span className="x-panel-icon" aria-hidden="true">
                {ICONS.share}
              </span>
            </div>
            <form className="x-form" onSubmit={onSubmit}>
              <label className="x-field">
                <span className="sr-only">Họ tên</span>
                <span className="x-field-icon" aria-hidden="true">
                  {ICONS.user}
                </span>
                <input required autoComplete="name" placeholder="Họ và tên" value={form.name} onChange={set("name")} />
              </label>
              <label className="x-field">
                <span className="sr-only">Email hoặc số điện thoại</span>
                <span className="x-field-icon" aria-hidden="true">
                  {ICONS.mail}
                </span>
                <input autoComplete="email" placeholder="Email / số điện thoại" value={form.reply} onChange={set("reply")} />
              </label>
              <label className="x-field x-field-area">
                <span className="sr-only">Lời nhắn</span>
                <span className="x-field-icon" aria-hidden="true">
                  {ICONS.send}
                </span>
                <textarea required rows={5} placeholder="Lời nhắn của bạn…" value={form.message} onChange={set("message")} />
              </label>
              <button className="x-btn x-btn-primary x-btn-block" type="submit">
                <span aria-hidden="true">{ICONS.send}</span> Gửi lời nhắn
              </button>
            </form>
          </Reveal>

          <Reveal className="x-panel x-connect" delay={0.12}>
            <h3 className="x-connect-title">
              <span aria-hidden="true" />
              Kết nối với mình
            </h3>
            <div className="x-links">
              {CARDS.map((c) => (
                <ContactCard key={c.label} {...c} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
