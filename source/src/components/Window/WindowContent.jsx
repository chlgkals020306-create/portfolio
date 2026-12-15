import { useDesktop } from '../../store/DesktopContext.jsx';
import { desktopItems } from '../../data/desktopItems.js';
import { projectsByCategory, projectFromWindowId } from '../../data/projects.js';
import { ProjectGrid, ProjectDetail } from './ProjectViews.jsx';
import { profile } from '../../data/profile.js';
import { MOD } from '../../hooks/useCommands.js';
import ItemIcon, { TINTS } from '../icons/ItemIcon.jsx';
import Glyph from '../icons/Glyph.jsx';
import BrandMark from '../MenuBar/BrandMark.jsx';
import { setLaunchOriginFromEl } from '../../utils/launchOrigin.js';
import AboutSheet, { ResumeSections } from './AboutSheet.jsx';
import './WindowContent.css';

export function ItemContent({ item }) {
  // ABOUT ME 는 전용 에디토리얼 레이아웃
  if (item.id === 'about') return <AboutSheet />;
  return (
    <>
      <div className="ql-head">
        <ItemIcon item={item} size={64} />
        <div>
          <h2 className="ql-head__title">{item.label}</h2>
          <p className="ql-head__meta">{metaFor(item)}</p>
        </div>
      </div>
      <p className="ql-desc">{item.description}</p>
      {item.kind === 'folder' && <FolderContents item={item} />}
      {item.id === 'resume' && <ResumeContents />}
      {item.id === 'contact' && <ContactContents />}
    </>
  );
}

function metaFor(item) {
  if (item.kind === 'folder') return `폴더 · ${projectsByCategory(item.contents).length}개 항목`;
  return { pdf: 'PDF 문서', card: '연락처 카드', profile: '프로필' }[item.fileType] ?? '파일';
}

function FolderContents({ item }) {
  return <ProjectGrid category={item.contents} />;
}

function ResumeContents() {
  return (
    <div className="ql-resume">
      <ResumeSections />
      {profile.resume.file && (
        <a className="ql-button" href={profile.resume.file} target="_blank" rel="noreferrer">
          PDF 열기 <Glyph name="arrow" size={14} />
        </a>
      )}
    </div>
  );
}

function ContactContents() {
  const { actions } = useDesktop();
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      actions.notify(`${text} 복사됨`);
    } catch {
      actions.notify('이 브라우저에서는 복사할 수 없어요');
    }
  };
  const rows = [
    { label: 'Call', value: profile.phone, href: `tel:${profile.phone.replace(/-/g, '')}` },
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  ];
  return (
    <div className="ql-contact">
      {rows.map((r) => (
        <div key={r.label} className="ql-contact__email">
          <span className="ql-contact__label">{r.label}</span>
          <a href={r.href}>{r.value}</a>
          <button type="button" className="ql-icon-btn" onClick={() => copy(r.value)} aria-label={`${r.label} 복사`}>
            <Glyph name="copy" size={15} />
          </button>
        </div>
      ))}
      <ul className="ql-links">
        {profile.links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer">
              {l.label} <Glyph name="arrow" size={13} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SpecialContent({ id }) {
  const project = projectFromWindowId(id);
  if (project) return <ProjectDetail project={project} />;
  if (id === 'finder') return <FinderContents />;
  if (id === 'shortcuts') return <ShortcutsContents />;
  if (id === 'about-site') return <AboutSiteContents />;
  return null;
}

function FinderContents() {
  const { actions } = useDesktop();
  return (
    <>
      <p className="ql-crumb">
        <span>{profile.brand}</span> › <strong>Desktop</strong>
      </p>
      <div className="ql-finder">
        {desktopItems.map((item) => (
          <button
            type="button"
            key={item.id}
            className="ql-finder__item"
            onClick={(e) => {
              setLaunchOriginFromEl(e.currentTarget);
              actions.select([item.id]);
              actions.open(item.id);
            }}
          >
            <ItemIcon item={item} size={52} />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}

function ShortcutsContents() {
  const rows = [
    ['더블클릭 / Enter', '선택한 항목을 새 창으로 열기'],
    [`${MOD}O · Space`, '선택한 항목 열기'],
    ['제목 표시줄 드래그', '창 이동'],
    ['제목 표시줄 더블클릭', '창 최대화 · 되돌리기'],
    [`${MOD}A`, '모든 아이콘 선택'],
    ['Shift / ⌘ + 클릭', '여러 개 선택'],
    ['바탕화면 드래그', '영역으로 선택'],
    ['Esc', '메뉴 닫기 · 선택 해제'],
  ];
  return (
    <dl className="ql-shortcuts">
      {rows.map(([k, v]) => (
        <div key={k + v}>
          <dt>
            <kbd>{k}</kbd>
          </dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function AboutSiteContents() {
  return (
    <div className="ql-site">
      <span className="ql-site__mark">
        <BrandMark size={56} />
      </span>
      <h2>{profile.brand}</h2>
      <p>
        {profile.name}의 작업실 컴퓨터에 오신 걸 환영해요. 폴더를 열어 작업을 둘러보고, 아이콘을 원하는 곳에 옮겨
        두세요. 배치와 배경화면은 이 브라우저에 저장됩니다.
      </p>
      <p className="ql-site__meta">Built with React · Framer Motion</p>
    </div>
  );
}
