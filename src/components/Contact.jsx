import { useState } from "react";
import { Reveal, SectionHead, Prompt } from "./Blocks.jsx";
import { slug } from "./Shell.jsx";
import { contacts, location } from "../data.js";

const EMAIL = contacts.find((c) => c.icon === "mail")?.value;

// Contacts as symlinks: name -> target.
const LINKS = [
  ...contacts.map((c) => ({ name: slug(c.label), ...c, external: c.href.startsWith("http") })),
  { name: "vi-tri", label: "Vị trí", value: `${location}, Việt Nam` },
];

// An interactive-script-looking form that opens the visitor's mail app with everything pre-filled; nothing is stored.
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
    <section className="t-sec" id="lien-he" aria-labelledby="contact-title">
      <div className="t-wrap">
        <SectionHead
          cmd="./lien-he.sh"
          title="Cùng làm gì đó nhé?"
          subtitle="Thực tập, dự án hay chỉ muốn trao đổi về công nghệ đều được. Để lại lời nhắn hoặc liên hệ trực tiếp."
          id="contact-title"
        />

        <div className="t-contact">
          <Reveal className="t-file">
            <div className="t-file-bar">
              <span>ls -l ~/lien-he</span>
            </div>
            <ul className="t-links">
              {LINKS.map((c) => {
                const body = (
                  <>
                    <span className="t-links-perm" aria-hidden="true">
                      {c.href ? "lrwxr-xr-x" : "-rw-r--r--"}
                    </span>
                    <span className="t-links-name">
                      <span className="sr-only">{c.label}: </span>
                      <span aria-hidden="true">{c.name}</span>
                    </span>
                    <span className="t-links-arrow" aria-hidden="true">
                      {c.href ? "->" : " "}
                    </span>
                    <span className="t-links-value">{c.value}</span>
                  </>
                );
                return (
                  <li key={c.name}>
                    {c.href ? (
                      <a className="t-links-row" href={c.href} {...(c.external && { target: "_blank", rel: "noopener noreferrer" })}>
                        {body}
                      </a>
                    ) : (
                      <div className="t-links-row">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal className="t-file" delay={0.08}>
            <div className="t-file-bar">
              <span>gui-loi-nhan.sh</span>
              <span className="c-dim">gửi tới Quốc Đạt</span>
            </div>
            <form className="t-form" onSubmit={onSubmit}>
              <p className="t-cmd">
                <Prompt /> ./gui-loi-nhan.sh
              </p>
              <label className="t-field">
                <span>
                  <span className="c-accent">?</span> Họ và tên:
                </span>
                <input required autoComplete="name" value={form.name} onChange={set("name")} />
              </label>
              <label className="t-field">
                <span>
                  <span className="c-accent">?</span> Email / số điện thoại:
                </span>
                <input autoComplete="email" value={form.reply} onChange={set("reply")} />
              </label>
              <label className="t-field t-field-area">
                <span>
                  <span className="c-accent">?</span> Lời nhắn:
                </span>
                <textarea required rows={4} value={form.message} onChange={set("message")} />
              </label>
              <button className="t-btn t-btn-solid" type="submit">
                [Enter] Gửi lời nhắn
              </button>
              <p className="t-form-note">
                <span className="c-dim"># </span>Bấm gửi sẽ mở ứng dụng email của bạn với lời nhắn đã điền sẵn.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
