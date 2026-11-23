import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { getTechIcon } from "../techIcons.js";
import { itPersonalProjects, itSkills } from "../data.js";

const TAG_ICONS = {
  "Ứng dụng AI": "🧠",
  "Ứng dụng quản lý": "🗂️",
  "Nền tảng học tập": "📚",
  "Website giới thiệu": "🌏",
};

export const projectIcon = (p) => TAG_ICONS[p.tag] || "📄";

const TABS = [
  { id: "projects", label: "Dự án", icon: "code" },
  { id: "stack", label: "Công nghệ", icon: "layers" },
];

function TechMark({ name }) {
  const icon = getTechIcon(name);
  if (!icon) {
    const initials = name
      .split(/[\s-]+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2);
    return (
      <span className="x-tech-mono" aria-hidden="true">
        {initials}
      </span>
    );
  }
  return (
    <svg className="x-tech-logo" viewBox="0 0 24 24" aria-hidden="true" style={{ color: icon.color }}>
      <path d={icon.path} />
    </svg>
  );
}

function ProjectCard({ p, onOpen, index }) {
  return (
    <Reveal as="article" className={`x-card tilt-${index % 4}`} delay={(index % 3) * 0.08}>
      <span className={`x-tape ${index % 2 ? "x-tape-tr" : "x-tape-tl"}`} aria-hidden="true" />
      <div className="x-card-cover">
        {p.image ? (
          <img src={`${import.meta.env.BASE_URL}${p.image}`} alt="" loading="lazy" width="1280" height="800" />
        ) : (
          <div className="x-card-placeholder" aria-hidden="true">
            <span>{projectIcon(p)}</span>
          </div>
        )}
        <span className="x-card-tag">{p.tag}</span>
      </div>
      <div className="x-card-body">
        <h3 className="x-card-title">{p.title}</h3>
        <p className="x-card-desc">{p.desc}</p>
        <div className="x-card-foot">
          {p.link ? (
            <a className="x-card-demo" href={p.link} target="_blank" rel="noopener noreferrer">
              Xem demo <span aria-hidden="true">{ICONS.external}</span>
            </a>
          ) : (
            <span className="x-card-muted">Chạy trên máy</span>
          )}
          {p.features && (
            <button type="button" className="x-card-more" onClick={(e) => onOpen(p, e.currentTarget)} aria-haspopup="dialog">
              Chi tiết
              <span className="sr-only"> về {p.title}</span>
              <span aria-hidden="true">{ICONS.arrow}</span>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function StackGrid() {
  return (
    <div className="x-stack">
      {itSkills.map((row) => (
        <section className="x-stack-group" key={row.cat} aria-label={row.cat}>
          <h3 className="x-stack-head">
            {row.cat}
            <span>{row.items.length}</span>
          </h3>
          <ul className="x-stack-tiles">
            {row.items.map((s) => (
              <li className="x-stack-tile" key={s}>
                <TechMark name={s} />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default function ProjectGallery({ onOpen }) {
  const [tab, setTab] = useState("projects");
  // Projects with a screenshot first so the grid opens with real work.
  const projects = [...itPersonalProjects].sort((a, b) => Boolean(b.image) - Boolean(a.image));

  const onKeyDown = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = TABS.findIndex((t) => t.id === tab);
    const next = TABS[(i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length];
    setTab(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section className="x-sec" id="du-an" aria-labelledby="projects-title">
      <div className="x-wrap">
        <SectionHead
          kicker="Tuyển tập dự án"
          title="Dự án & Công nghệ"
          subtitle="Những sản phẩm mình tự tay xây dựng, từ ý tưởng đến triển khai. Bấm “Chi tiết” để xem chức năng và công nghệ."
          id="projects-title"
        />

        <Reveal className="x-tabs" role="tablist" aria-label="Chọn nội dung" onKeyDown={onKeyDown}>
          {TABS.map((t) => (
            <button
              key={t.id}
              id={`tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              className="x-tab"
              onClick={() => setTab(t.id)}
            >
              {tab === t.id && (
                <motion.span className="x-tab-bg" layoutId="tab-bg" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
              )}
              <span className="x-tab-icon" aria-hidden="true">
                {ICONS[t.icon]}
              </span>
              <span className="x-tab-label">{t.label}</span>
            </button>
          ))}
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {tab === "projects" ? (
              <div className="x-cards">
                {projects.map((p, i) => (
                  <ProjectCard key={p.title} p={p} onOpen={onOpen} index={i} />
                ))}
              </div>
            ) : (
              <StackGrid />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
