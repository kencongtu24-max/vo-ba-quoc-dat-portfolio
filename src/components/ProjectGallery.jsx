import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { slug } from "./Shell.jsx";
import { itPersonalProjects } from "../data.js";

// Projects with a screenshot first so the listing opens with real work.
const PROJECTS = [...itPersonalProjects].sort((a, b) => Boolean(b.image) - Boolean(a.image));

const pad = (n) => String(n).padStart(2, "0");

// One project per pane: its path as the title bar, the screenshot, then the write-up.
// The featured pane is the large 2×2 one and also lists the first few features.
function ProjectPane({ p, no, onOpen, featured }) {
  return (
    <Reveal as="article" className={`t-card${featured ? " is-featured" : ""}`} delay={(no % 3) * 0.05}>
      <div className="t-card-bar">
        <span className="t-card-path">
          <span className="c-dim">~/du-an/</span>
          {slug(p.title)}
        </span>
        {featured && <span className="t-badge is-featured">★ nổi bật</span>}
        {p.link ? <span className="t-badge is-live">● live</span> : <span className="t-badge">○ local</span>}
      </div>
      <div className="t-card-cover">
        {p.image ? (
          <img src={`${import.meta.env.BASE_URL}${p.image}`} alt="" loading="lazy" width="1280" height="800" />
        ) : (
          <div className="t-card-placeholder" aria-hidden="true">
            <span>
              <span className="c-dim">$</span> npm run build<span className="t-cursor" />
            </span>
          </div>
        )}
      </div>
      <div className="t-card-body">
        <p className="t-card-meta">
          <span className="c-dim">{pad(no)} ·</span> {p.tag}
        </p>
        <h3 className="t-card-title">{p.title}</h3>
        <p className="t-card-desc">{p.desc}</p>
        {featured && (
          <ul className="t-card-features">
            {p.features.slice(0, 3).map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        )}
        <div className="t-card-foot">
          {p.features && (
            <button type="button" className="t-link-btn" onClick={(e) => onOpen(p, e.currentTarget)} aria-haspopup="dialog">
              <span className="c-dim">$</span> open
              <span className="sr-only"> chi tiết về {p.title}</span>
              <span aria-hidden="true"> {slug(p.title)}</span>
            </button>
          )}
          {p.link && (
            <a className="t-card-live" href={p.link} target="_blank" rel="noopener noreferrer">
              xem trực tuyến <span aria-hidden="true">{ICONS.external}</span>
            </a>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function ProjectGallery({ onOpen }) {
  return (
    <section className="t-sec" id="du-an" aria-labelledby="projects-title">
      <div className="t-wrap">
        <SectionHead
          cmd="ls -la ~/du-an"
          title="Dự án"
          subtitle={`${PROJECTS.length} sản phẩm mình tự tay làm từ ý tưởng đến lúc chạy thật. Bấm “open” để xem chức năng và công nghệ.`}
          id="projects-title"
        />
        <div className="t-cards">
          {PROJECTS.map((p, i) => (
            <ProjectPane key={p.title} p={p} no={i + 1} onOpen={onOpen} featured={i === 0 && Boolean(p.features)} />
          ))}
        </div>
      </div>
    </section>
  );
}
