import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ICONS } from "./icons.jsx";
import { toLunar } from "../lunar.js";
import { contacts, goal, itPersonalProjects, itSkills, location } from "../data.js";

const SOCIALS = contacts.filter((c) => c.href.startsWith("http") || c.icon === "mail");
const WEEKDAYS = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];

const PROJECT_COUNT = itPersonalProjects.length;
const LIVE_COUNT = itPersonalProjects.filter((p) => p.link).length;
const TECH_COUNT = itSkills.reduce((n, row) => n + row.items.length, 0);

// The line printed at the foot of each sheet, like the proverb on a real lịch bóc.
const NOTES = [
  { label: "Châm ngôn", text: "Code mỗi ngày, deploy thật." },
  { label: "Đang tìm", text: "Một chỗ thực tập Web / Software trong năm nay. Có chỗ trống, gọi mình nhé." },
  { label: "Sổ dự án", text: `${PROJECT_COUNT} dự án tự tay làm, ${LIVE_COUNT} dự án đang chạy trực tuyến.` },
  { label: "Hội An", text: "HeritageGo thuyết minh 5 thứ tiếng cho làng gốm Thanh Hà và làng rau Trà Quế." },
  { label: "Lý lịch", text: `Sinh ra ở Hà Tĩnh, học và làm ở ${location}.` },
  { label: "Mục tiêu", text: goal.tagline },
];
const BIRTHDAY_NOTE = { label: "Hôm nay", text: "Sinh nhật mình. Thêm một tuổi, thêm một dự án." };

const pad = (n) => String(n).padStart(2, "0");

// ISO week number, printed on the sheet's band like a real calendar.
function isoWeek(d) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  return Math.ceil(((t - Date.UTC(t.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7);
}

function sheetFor(base, offset) {
  const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + offset);
  const [day, month, year] = [d.getDate(), d.getMonth() + 1, d.getFullYear()];
  const isBirthday = day === 2 && month === 11;
  return {
    day,
    month,
    year,
    week: isoWeek(d),
    weekday: WEEKDAYS[d.getDay()],
    isSunday: d.getDay() === 0,
    lunar: toLunar(day, month, year),
    note: isBirthday ? BIRTHDAY_NOTE : NOTES[offset % NOTES.length],
  };
}

function Sheet({ s }) {
  return (
    <>
      <span className="c-sheet-band">
        <span>Tháng {s.month}</span>
        <span>Tuần {s.week}</span>
      </span>
      <span className="c-sheet-weekday">{s.weekday}</span>
      <span className={`c-sheet-day${s.isSunday ? " is-red" : ""}`}>{pad(s.day)}</span>
      <span className="c-sheet-foot">
        <span className="c-sheet-lunar">
          <span className="c-sheet-small">Âm lịch</span>
          <span className="c-sheet-lunar-day">{pad(s.lunar.day)}</span>
          <span className="c-sheet-small">
            Tháng {s.lunar.month}
            {s.lunar.leap ? " nhuận" : ""}
            <br />
            Năm {s.lunar.yearName}
          </span>
        </span>
        <span className="c-sheet-note">
          <span className="c-sheet-small">{s.note.label}</span>
          <span className="c-sheet-note-text">{s.note.text}</span>
        </span>
      </span>
      <span className="c-sheet-canchi">Ngày {s.lunar.dayName}</span>
    </>
  );
}

// A tear-off calendar that opens on today; each tear drops the top sheet and shows the next day.
function TearCalendar() {
  const base = useMemo(() => new Date(), []);
  const [offset, setOffset] = useState(0);
  const reduce = useReducedMotion();
  const sheet = sheetFor(base, offset);

  const tear = () => setOffset((o) => o + 1);

  return (
    <div className="c-cal">
      <span className="c-cal-nail" aria-hidden="true" />
      <div className="c-cal-board">
        <p className="c-cal-brand" aria-hidden="true">
          Lịch Quốc Đạt <b>{base.getFullYear()}</b>
        </p>
        <div className="c-cal-pad">
          <AnimatePresence initial={false}>
            <motion.button
              key={offset}
              type="button"
              className="c-sheet"
              style={{ zIndex: 1000 - offset }}
              onClick={tear}
              aria-label={`Tờ lịch ${sheet.weekday}, ngày ${sheet.day} tháng ${sheet.month} năm ${sheet.year}, âm lịch ${sheet.lunar.day} tháng ${sheet.lunar.month}. ${sheet.note.label}: ${sheet.note.text}. Bấm để bóc sang ngày tiếp theo.`}
              exit={
                reduce
                  ? { opacity: 0, transition: { duration: 0.15 } }
                  : { rotate: -16, x: -60, y: 340, opacity: [1, 1, 0], transition: { duration: 0.7, ease: [0.5, 0, 0.75, 0.3] } }
              }
            >
              <Sheet s={sheet} />
            </motion.button>
          </AnimatePresence>
        </div>
      </div>
      <p className="c-cal-hint" aria-live="polite">
        {offset === 0 ? (
          <>Bấm vào tờ lịch để bóc</>
        ) : (
          <>
            Đã bóc {offset} tờ ·{" "}
            <button type="button" onClick={() => setOffset(0)}>
              về hôm nay
            </button>
          </>
        )}
      </p>
    </div>
  );
}

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Hero() {
  return (
    <section className="c-hero" id="trang-chu" aria-labelledby="hero-title">
      <div className="c-wrap c-hero-inner">
        <div className="c-hero-text">
          <motion.p className="c-hero-kicker" {...rise(0.05)}>
            Sổ lịch làm việc của
          </motion.p>
          <motion.h1 className="c-hero-title" id="hero-title" {...rise(0.12)}>
            Võ Bá <span>Quốc Đạt</span>
          </motion.h1>
          <motion.p className="c-hero-role" {...rise(0.2)}>
            Sinh viên Công nghệ Thông tin · Full-stack Web Developer · {location}
          </motion.p>
          <motion.p className="c-hero-desc" {...rise(0.28)}>
            Mình xây ứng dụng web gọn gàng, nhanh và dễ dùng: từ phân tích yêu cầu, thiết kế, lập trình đến triển khai cho
            người thật dùng.
          </motion.p>
          <motion.div className="c-actions" {...rise(0.36)}>
            <a className="c-btn c-btn-red" href="#du-an">
              Xem dự án <span aria-hidden="true">{ICONS.arrow}</span>
            </a>
            <a className="c-btn c-btn-line" href="#lien-he">
              Liên hệ
            </a>
            <span className="c-socials">
              {SOCIALS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  aria-label={c.label}
                  {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {ICONS[c.icon]}
                </a>
              ))}
            </span>
          </motion.div>
          <motion.dl className="c-tally" {...rise(0.44)}>
            <div>
              <dt>Dự án</dt>
              <dd>{pad(PROJECT_COUNT)}</dd>
            </div>
            <div>
              <dt>Đang chạy thật</dt>
              <dd>{pad(LIVE_COUNT)}</dd>
            </div>
            <div>
              <dt>Công nghệ đã dùng</dt>
              <dd>{TECH_COUNT}</dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          className="c-hero-visual"
          initial={{ opacity: 0, y: -30, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.25 }}
        >
          <TearCalendar />
        </motion.div>
      </div>
    </section>
  );
}
