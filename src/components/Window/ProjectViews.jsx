import { useRef, useState } from 'react';
import { useDesktop } from '../../store/DesktopContext.jsx';
import { projectsByCategory, projectWindowId } from '../../data/projects.js';
import { setLaunchOriginFromEl } from '../../utils/launchOrigin.js';
import ProjectFolderIcon from '../icons/ProjectFolderIcon.jsx';
import './ProjectViews.css';

/**
 * 폴더 창 안의 작품 폴더 그리드.
 * 마우스: 클릭 = 선택, 더블클릭 · Enter = 열기 / 터치: 탭 한 번으로 열기
 */
export function ProjectGrid({ category }) {
  const { actions } = useDesktop();
  const list = projectsByCategory(category);
  const [selected, setSelected] = useState(null);
  const pointerType = useRef('mouse');

  if (!list.length) return <p className="ql-empty">아직 이 폴더에 프로젝트가 없어요.</p>;

  const open = (p, el) => {
    setLaunchOriginFromEl(el);
    actions.open(projectWindowId(p.id));
  };

  return (
    <ul className="pgrid" onPointerDown={(e) => e.target === e.currentTarget && setSelected(null)}>
      {list.map((p) => (
        <li key={p.id}>
          <button
            type="button"
            className={`pcard ${selected === p.id ? 'is-selected' : ''} ${p.placeholder ? 'is-empty' : ''}`}
            onPointerDown={(e) => (pointerType.current = e.pointerType)}
            onClick={(e) => (pointerType.current === 'touch' ? open(p, e.currentTarget) : setSelected(p.id))}
            onDoubleClick={(e) => open(p, e.currentTarget)}
            onKeyDown={(e) => e.key === 'Enter' && open(p, e.currentTarget)}
            title={p.placeholder ? p.folderName : `${p.folderName}\n${p.summary}`}
          >
            <span className="pcard__icon">
              <ProjectFolderIcon cover={p.thumbnail} />
            </span>
            <span className="pcard__name">{p.folderName}</span>
            {!p.placeholder && (
              <>
                <span className="pcard__summary">{p.summary}</span>
                <span className="pcard__meta">
                  {p.field} · {p.date}
                </span>
              </>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}

/** 작품 창 — 첫 이미지 Summary/Date/Role 구성을 그대로 따른 헤더 + 큰 이미지 갤러리 */
export function ProjectDetail({ project }) {
  const { actions } = useDesktop();

  if (project.placeholder) {
    return (
      <div className="pempty">
        <ProjectFolderIcon size={140} />
        <strong>{project.folderName}</strong>
        <p>새 작품이 들어올 자리예요.</p>
      </div>
    );
  }

  return (
    <article className="pdetail">
      <header className="pdetail__head">
        <p className="pdetail__field">{project.field}</p>
        <h1 className="pdetail__title">{project.title}</h1>
        <p className="pdetail__subtitle">{project.subtitle}</p>
      </header>

      <dl className="pdetail__meta">
        <div className="pdetail__summary">
          <dt>Summary</dt>
          <dd>{project.summary}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{project.date}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>
            {project.role.map((r) => (
              <span key={r}>{r}</span>
            ))}
          </dd>
        </div>
      </dl>

      <div className="pdetail__gallery">
        {project.images.map((src, i) => (
          <button
            type="button"
            key={src}
            className="pdetail__shot"
            onClick={() => actions.openLightbox(project.images, i, project.title)}
            aria-label={`${project.title} 이미지 ${i + 1} 크게 보기`}
          >
            <img src={src} alt="" loading={i < 2 ? 'eager' : 'lazy'} decoding="async" draggable="false" />
          </button>
        ))}
      </div>
    </article>
  );
}
