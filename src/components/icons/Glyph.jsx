/**
 * 아이콘 내부 심볼 — 24×24 라인 아이콘. 새 심볼은 GLYPHS 에 path 만 추가하면 됩니다.
 */
const GLYPHS = {
  person: (
    <>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M4.8 19.5c1.2-3.4 4-5.2 7.2-5.2s6 1.8 7.2 5.2" />
    </>
  ),
  stack: (
    <>
      <rect x="4" y="9" width="16" height="10.5" rx="2.4" />
      <path d="M6.5 6.2h11M9 3.6h6" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
  cursor: (
    <>
      <path d="M6 4.5l12 6.3-5.3 1.4-2.2 5.3z" />
      <path d="M13.2 13.2l4.3 4.3" />
    </>
  ),
  cube: (
    <>
      <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7z" />
      <path d="M4.8 7.9L12 12l7.2-4.1M12 12v8.3" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.5c.6 4.4 2.6 6.9 7.5 8.5-4.9 1.6-6.9 4.1-7.5 8.5-.6-4.4-2.6-6.9-7.5-8.5 4.9-1.6 6.9-4.1 7.5-8.5z" />
    </>
  ),
  shapes: (
    <>
      <circle cx="8" cy="8.5" r="3.8" />
      <rect x="12.8" y="12.5" width="7" height="7" rx="1.6" />
      <path d="M4.5 19.5l3.5-6 3.5 6z" />
    </>
  ),
  doc: (
    <>
      <path d="M7 9h10M7 12.5h10M7 16h6" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="6" width="17" height="12.5" rx="2.4" />
      <path d="M4.5 7.5l7.5 5.5 7.5-5.5" />
    </>
  ),
  finder: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
      <path d="M10 4.5v15M13.2 9h4.3M13.2 12h4.3M13.2 15h2.6M6 9h1.5M6 12h1.5" />
    </>
  ),
  close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  check: <path d="M5.5 12.5l4.2 4.2 8.8-9.4" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.2" />
      <path d="M15.5 8.5V6.7a2.2 2.2 0 0 0-2.2-2.2H6.7a2.2 2.2 0 0 0-2.2 2.2v6.6a2.2 2.2 0 0 0 2.2 2.2h1.8" />
    </>
  ),
  arrow: <path d="M7 17L17 7M9 7h8v8" />,
};

export default function Glyph({ name, size = 24, stroke = 1.8, className, style }) {
  const g = GLYPHS[name];
  if (!g) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {g}
    </svg>
  );
}
