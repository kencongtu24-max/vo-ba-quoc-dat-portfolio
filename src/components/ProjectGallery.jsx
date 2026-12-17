import { Reveal, SectionHead } from "./Blocks.jsx";
import { ICONS } from "./icons.jsx";
import { itPersonalProjects } from "../data.js";

// Projects with a screenshot first so the wall opens with real work.
const PROJECTS = [...itPersonalProjects].sort((a, b) => Boolean(b.image) - Boolean(a.image));

const pad = (n) => String(n).padStart(2, "0");

// One project per sheet: a numbered red band, the screenshot, then the write-up.
function ProjectSheet({ p, no, onOpen }) {
  return (
    <Reveal as="article" className="c-card" delay={(no % 3) * 0.06}>
      <div className="c-card-band">
        <span className="c-card-no">Số {pad(no)}</span>
        <span>{p.tag}</span>
      </div>
      <div className="c-card-cover">
        {p.image ? (
          <img src={`${import.meta.env.BASE_URL}${p.image}`} alt="" loading="lazy" width="1280" height="800" />
        ) : (
          <div className="c-card-placeholder" aria-hidden="true">
            <span>{pad(no)}</span>
          </div>
        )}
      </div>
      <div className="c-card-body">
        <h3 className="c-card-title">{p.title}</h3>
        <p className="c-card-desc">{p.desc}</p>
        <div className="c-card-foot">
          {p.link ? (
            <a className="c-card-live" href={p.link} target="_blank" rel="noopener noreferrer">
              <span className="c-live-dot" aria-hidden="true" />
              Xem trực tuyến <span aria-hidden="true">{ICONS.external}</span>
            </a>
          ) : (
            <span className="c-card-muted">Chạy trên máy</span>
          )}
          {p.features && (
            <button type="button" className="c-card-more" onClick={(e) => onOpen(p, e.currentTarget)} aria-haspopup="dialog">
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

export default function ProjectGallery({ onOpen }) {
  return (
    <section className="c-sec" id="du-an" aria-labelledby="projects-title">
      <div className="c-wrap">
        <SectionHead
          no="02"
          kicker="Mỗi dự án một tờ"
          title="Dự án"
          subtitle="Những sản phẩm mình tự tay làm từ ý tưởng đến lúc chạy thật. Bấm “Chi tiết” để xem chức năng và công nghệ."
          id="projects-title"
        />
        <div className="c-cards">
          {PROJECTS.map((p, i) => (
            <ProjectSheet key={p.title} p={p} no={i + 1} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
