import { useId } from 'react';
import Glyph from './Glyph.jsx';

/**
 * 바탕화면 아이콘 — 폴더 / 파일 두 형태를 하나의 시스템으로.
 * 폴더: 오른쪽에 탭이 달린 뒷판 + 종이 한 장 + 앞판, 앞판 중앙에 원형 심볼 배지.
 * 파일: 오른쪽 위가 접힌 종이 + 하단 확장자 태그.
 * 색은 TINTS 에서 관리합니다.
 */
export const TINTS = {
  ink: { back: '#2a2b31', front: ['#4a4c55', '#33353c'], badge: '#ffffff', glyph: '#2a2b31' },
  sky: { back: '#7fa4d6', front: ['#bcd5f5', '#97b9e6'], badge: '#ffffff', glyph: '#3e6aa8' },
  lilac: { back: '#9c8fd8', front: ['#d6cffa', '#b4a9ee'], badge: '#ffffff', glyph: '#5f50b5' },
  mint: { back: '#6fb79d', front: ['#c3ecd9', '#93d3b8'], badge: '#ffffff', glyph: '#2f7f62' },
  tangerine: { back: '#ea7445', front: ['#ffc6a4', '#ff9a6a'], badge: '#ffffff', glyph: '#c8501f' },
  sand: { back: '#cdb48d', front: ['#f6ead6', '#e6d3b3'], badge: '#ffffff', glyph: '#8a6a3c' },
  paper: { back: '#d9d6cf', front: ['#ffffff', '#f1efea'], badge: '#ffffff', glyph: '#3a3b40' },
};

const FILE_TAGS = { pdf: ['PDF', '#e2553b'], card: ['VCF', '#3e7bd6'], profile: ['ME', '#2a2b31'] };

export default function ItemIcon({ item, size = 64 }) {
  const uid = useId().replace(/:/g, '');
  const t = TINTS[item.tint] ?? TINTS.paper;

  if (item.kind === 'file') {
    const [tag, tagColor] = FILE_TAGS[item.fileType] ?? ['FILE', '#666'];
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className="item-icon">
        <defs>
          <linearGradient id={`p${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#f2f0eb" />
          </linearGradient>
        </defs>
        <path
          d="M15 5h24l13 13v37a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z"
          fill={`url(#p${uid})`}
          stroke="rgba(0,0,0,.10)"
        />
        <path d="M39 5v9a4 4 0 0 0 4 4h9z" fill="#e4e1da" />
        <g transform="translate(20 16) scale(1)" color={t.glyph}>
          <Glyph name={item.glyph} size={24} stroke={1.9} />
        </g>
        <rect x="18" y="44" width="28" height="10" rx="5" fill={tagColor} />
        <text
          x="32"
          y="51.6"
          textAnchor="middle"
          fontSize="7.2"
          fontWeight="700"
          letterSpacing=".6"
          fill="#fff"
          fontFamily="Pretendard Variable, system-ui, sans-serif"
        >
          {tag}
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" className="item-icon">
      <defs>
        <linearGradient id={`f${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.front[0]} />
          <stop offset="1" stopColor={t.front[1]} />
        </linearGradient>
      </defs>
      {/* 뒷판 + 오른쪽 탭 */}
      <path
        d="M8 15a4 4 0 0 1 4-4h22.5c1.3 0 2.4-.6 3.2-1.6l1.4-1.8A4 4 0 0 1 42.3 6H52a4 4 0 0 1 4 4v38a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z"
        fill={t.back}
      />
      {/* 종이 */}
      <rect x="13" y="12.5" width="38" height="20" rx="2.5" fill="#fff" opacity=".94" transform="rotate(-3 32 22)" />
      {/* 앞판 */}
      <rect x="6" y="20" width="52" height="36" rx="6.5" fill={`url(#f${uid})`} />
      <rect x="6" y="20" width="52" height="36" rx="6.5" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="1" />
      {/* 심볼 배지 */}
      <circle cx="32" cy="38.5" r="10" fill={t.badge} opacity=".92" />
      <g transform="translate(24.5 31) scale(.625)" color={t.glyph}>
        <Glyph name={item.glyph} size={24} stroke={2.4} />
      </g>
    </svg>
  );
}
