import Glyph from './Glyph.jsx';

/** Dock 앱 타일 — 둥근 사각 타일 + 흰 심볼. 색은 APP_COLORS 에서 관리 */
export const APP_COLORS = {
  finder: ['#3a3c44', '#1f2026'],
  person: ['#f3dcc0', '#d9b78f'],
  grid: ['#ff9a6a', '#ea6a37'],
  shapes: ['#b4a9ee', '#7f6fd6'],
  mail: ['#97c7ff', '#4f8fe0'],
};

export default function AppTile({ glyph, size = 52 }) {
  const [a, b] = APP_COLORS[glyph] ?? ['#ddd', '#aaa'];
  const dark = glyph === 'person';
  return (
    <span
      className="app-tile"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(160deg, ${a}, ${b})`,
        color: dark ? '#5d4424' : '#fff',
      }}
    >
      {glyph === 'finder' ? <FinderMark /> : <Glyph name={glyph} size="52%" stroke={1.9} />}
    </span>
  );
}

/** Finder 대신 쓰는 개인 브랜드 마크 — 'h' 모노그램이 들어간 창 */
function FinderMark() {
  return (
    <svg viewBox="0 0 24 24" width="58%" height="58%" fill="none" aria-hidden="true">
      <rect x="2.5" y="3.5" width="19" height="17" rx="4" stroke="#fff" strokeWidth="1.7" />
      <path d="M2.5 8h19" stroke="#fff" strokeWidth="1.7" />
      <path d="M9 11v7M9 14.5c.6-1.3 1.7-2 2.9-2 1.6 0 2.6 1 2.6 2.7V18" stroke="#ff8a55" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}
