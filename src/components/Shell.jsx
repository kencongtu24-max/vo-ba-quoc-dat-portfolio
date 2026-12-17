import { useEffect, useRef, useState } from "react";
import { Prompt } from "./Blocks.jsx";
import { toLunar } from "../lunar.js";
import { contacts, headline, itPersonalProjects, itSkills, location } from "../data.js";

// "HeritageGo Hội An" -> "heritagego-hoi-an"
export const slug = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const PROJECTS = itPersonalProjects.map((p) => ({ ...p, slug: slug(p.title) }));
const SECTIONS = ["gioi-thieu", "du-an", "cong-nghe", "lien-he"];
const EMAIL = contacts.find((c) => c.icon === "mail");
const WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
const pad = (n) => String(n).padStart(2, "0");

const HELP = [
  ["help", "danh sách lệnh"],
  ["whoami", "mình là ai"],
  ["about", "giới thiệu ngắn"],
  ["ls du-an", "liệt kê dự án"],
  ["open <tên>", "mở chi tiết một dự án"],
  ["stack", "công nghệ đã dùng"],
  ["contact", "cách liên hệ"],
  ["cd <mục>", "cuộn tới một mục của trang"],
  ["date", "hôm nay, kèm âm lịch"],
  ["clear", "xoá màn hình"],
];
const COMMANDS = ["help", "whoami", "about", "ls", "open", "stack", "contact", "cd", "date", "clear", "echo", "sudo", "github"];
const SUGGESTIONS = ["help", "ls du-an", "open finflow", "date", "sudo hire-me"];

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

function projectList() {
  return (
    <>
      {PROJECTS.map((p) => (
        <div key={p.slug} className="t-out-row">
          <span className={p.link ? "c-accent" : "c-dim"}>{p.link ? "●" : "○"}</span> <span className="c-link">{p.slug}/</span>
          <span className="c-dim"> {p.tag}</span>
        </div>
      ))}
      <div className="c-dim">● đang chạy trực tuyến · gõ “open &lt;tên&gt;” để xem chi tiết</div>
    </>
  );
}

// Runs one command line and returns what it prints (or null for nothing).
function run(line, { onOpen, opener, clear }) {
  const [cmd = "", ...args] = line.trim().split(/\s+/);
  const arg = args.join(" ");
  switch (cmd.toLowerCase()) {
    case "":
      return null;
    case "help":
      return HELP.map(([c, d]) => (
        <div key={c} className="t-out-row">
          <span className="c-accent t-out-cmd">{c}</span>
          <span className="c-dim">{d}</span>
        </div>
      ));
    case "whoami":
      return (
        <>
          <span className="c-string">Võ Bá Quốc Đạt</span> · Sinh viên CNTT · Full-stack Web Developer · {location}
        </>
      );
    case "about":
      return headline;
    case "ls":
      if (/^(du-an|projects?)\/?$/.test(arg)) return projectList();
      if (arg && !SECTIONS.includes(arg.replace(/\/$/, ""))) return <span className="c-error">ls: {arg}: không có thư mục này</span>;
      return (
        <>
          <span>gioi-thieu.md</span> <span className="c-link">du-an/</span> <span>cong-nghe.json</span>{" "}
          <span className="c-accent">lien-he.sh</span>
        </>
      );
    case "open": {
      const key = slug(arg);
      const p = PROJECTS.find((x) => x.slug === key) || (key && PROJECTS.find((x) => x.slug.startsWith(key)));
      if (!p) return <span className="c-error">open: không tìm thấy dự án “{arg}”. Thử “ls du-an”.</span>;
      if (!p.features) return <span className="c-dim">{p.title}: chưa có trang chi tiết.</span>;
      onOpen(p, opener);
      return <span className="c-dim">Đang mở {p.title}…</span>;
    }
    case "stack":
      return itSkills.map((row) => (
        <div key={row.cat} className="t-out-row">
          <span className="c-key t-out-cmd">{row.cat.toLowerCase()}</span>
          <span>{row.items.join(", ")}</span>
        </div>
      ));
    case "contact":
      return contacts.map((c) => (
        <div key={c.label} className="t-out-row">
          <span className="c-dim t-out-cmd">{c.label}</span>
          {c.href.startsWith("http") ? <Ext href={c.href}>{c.value}</Ext> : <a href={c.href}>{c.value}</a>}
        </div>
      ));
    case "github": {
      const gh = contacts.find((c) => c.icon === "github");
      return <Ext href={gh.href}>{gh.href}</Ext>;
    }
    case "cd": {
      const target = arg.replace(/\/$/, "");
      if (!arg || target === "~") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return null;
      }
      if (!SECTIONS.includes(target)) return <span className="c-error">cd: không có mục “{arg}”. Có: {SECTIONS.join(", ")}</span>;
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      return null;
    }
    case "date": {
      const d = new Date();
      const l = toLunar(d.getDate(), d.getMonth() + 1, d.getFullYear());
      return (
        <>
          {WEEKDAYS[d.getDay()]}, {pad(d.getDate())}/{pad(d.getMonth() + 1)}/{d.getFullYear()}{" "}
          <span className="c-dim">
            · âm lịch {pad(l.day)}/{pad(l.month)}
            {l.leap ? " (nhuận)" : ""} năm {l.yearName}
          </span>
        </>
      );
    }
    case "echo":
      return arg;
    case "clear":
      clear();
      return null;
    case "sudo":
      if (/^hire(-me)?$/.test(arg))
        return (
          <>
            <div className="c-dim">[sudo] mật khẩu cho dat: ********</div>
            <div>
              <span className="c-accent">Đã cấp quyền.</span> Gửi lời mời thực tập / dự án về{" "}
              <a href={EMAIL.href}>{EMAIL.value}</a> nhé.
            </div>
          </>
        );
      if (/^rm\b/.test(arg)) return <span className="c-string">Không được đâu. Portfolio này chỉ cho đọc.</span>;
      return <span className="c-error">sudo: {arg || "thiếu lệnh"}: không có quyền</span>;
    case "rm":
      return <span className="c-string">Không được đâu. Portfolio này chỉ cho đọc.</span>;
    case "exit":
      return <span className="c-dim">Còn nhiều thứ để xem lắm, ở lại chút nhé.</span>;
    default:
      return (
        <>
          <span className="c-error">zsh: command not found: {cmd}</span>
          <div className="c-dim">Gõ “help” để xem các lệnh.</div>
        </>
      );
  }
}

function complete(value) {
  const [cmd, ...rest] = value.split(" ");
  if (!rest.length) {
    const hits = COMMANDS.filter((c) => c.startsWith(cmd));
    return hits.length === 1 ? `${hits[0]} ` : value;
  }
  const arg = rest.join(" ");
  const pool = cmd === "open" ? PROJECTS.map((p) => p.slug) : cmd === "cd" || cmd === "ls" ? [...SECTIONS, "du-an"] : [];
  const hits = [...new Set(pool)].filter((s) => s.startsWith(arg));
  return hits.length === 1 ? `${cmd} ${hits[0]}` : value;
}

let nextId = 0;

// A small working shell: type a command, read the output.
export default function Shell({ onOpen }) {
  const [log, setLog] = useState([]);
  const [value, setValue] = useState("");
  const history = useRef([]);
  const cursor = useRef(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [log]);

  const exec = (line) => {
    let cleared = false;
    const out = run(line, { onOpen, opener: inputRef.current, clear: () => (cleared = true) });
    if (line.trim()) history.current.push(line.trim());
    cursor.current = -1;
    setLog((l) => (cleared ? [] : [...l, { id: nextId++, cmd: line, out }]));
    setValue("");
  };

  const onKeyDown = (e) => {
    const h = history.current;
    if (e.key === "ArrowUp" && h.length) {
      e.preventDefault();
      cursor.current = cursor.current < 0 ? h.length - 1 : Math.max(0, cursor.current - 1);
      setValue(h[cursor.current]);
    } else if (e.key === "ArrowDown" && cursor.current >= 0) {
      e.preventDefault();
      cursor.current = cursor.current + 1 >= h.length ? -1 : cursor.current + 1;
      setValue(cursor.current < 0 ? "" : h[cursor.current]);
    } else if (e.key === "Tab" && value) {
      e.preventDefault();
      setValue(complete(value));
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLog([]);
    }
  };

  return (
    <div className="t-shell">
      <div className="t-shell-bar">
        <span>~/portfolio — zsh</span>
        <span className="c-dim">gõ help</span>
      </div>
      <div className="t-shell-body" ref={bodyRef} onClick={() => window.getSelection()?.isCollapsed && inputRef.current?.focus()}>
        <p className="t-shell-motd">
          Chào bạn! Đây là một shell nhỏ chạy thật. Gõ <span className="c-accent">help</span> rồi Enter, hoặc bấm một gợi ý bên
          dưới.
        </p>
        <div aria-live="polite">
          {log.map((entry) => (
            <div key={entry.id} className="t-shell-entry">
              <div>
                <Prompt /> {entry.cmd}
              </div>
              {entry.out !== null && <div className="t-shell-out">{entry.out}</div>}
            </div>
          ))}
        </div>
        <form
          className="t-shell-input"
          onSubmit={(e) => {
            e.preventDefault();
            exec(value);
          }}
        >
          <Prompt />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Gõ lệnh, ví dụ help"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck="false"
            enterKeyHint="go"
          />
        </form>
      </div>
      <div className="t-shell-hints">
        {SUGGESTIONS.map((s) => (
          <button key={s} type="button" onClick={() => exec(s)}>
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
