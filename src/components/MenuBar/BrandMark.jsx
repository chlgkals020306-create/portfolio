/** 개인 로고 마크 — 이미지 로고로 교체하려면 <img src="./logo.svg" /> 로 바꾸면 됩니다 */
export default function BrandMark({ size = 16 }) {
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} aria-hidden="true" className="brand-mark">
      <rect x="1" y="1" width="18" height="18" rx="6" fill="currentColor" />
      <path
        d="M7 5.5v9M7 10.4c.7-1.5 1.9-2.3 3.3-2.3 1.8 0 2.9 1.1 2.9 3v3.4"
        stroke="var(--brand-mark-ink, #fff)"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="15.6" cy="4.4" r="2.1" fill="var(--accent)" />
    </svg>
  );
}
