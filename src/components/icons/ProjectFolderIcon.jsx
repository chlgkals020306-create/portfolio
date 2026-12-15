import { useId } from 'react';

/**
 * 작품 폴더 아이콘 — 폴더 안에 작품 표지가 꽂혀 있는 모습.
 * 빈 폴더(placeholder)는 표지 대신 흰 종이.
 * 비율 4:3 (viewBox 120×90)
 */
export default function ProjectFolderIcon({ cover, size = 120 }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 120 90"
      width={size}
      height={typeof size === 'number' ? (size * 90) / 120 : undefined}
      className="pfolder"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`pf${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f4f0" stopOpacity=".9" />
          <stop offset="1" stopColor="#e2ded6" stopOpacity=".98" />
        </linearGradient>
        <clipPath id={`pc${uid}`}>
          <rect x="12" y="8" width="96" height="54" rx="3" />
        </clipPath>
      </defs>
      {/* 뒷판 + 오른쪽 탭 */}
      <path
        d="M6 16a6 6 0 0 1 6-6h52c2 0 3.6-.9 4.8-2.4l2-2.6A6 6 0 0 1 75.6 2H108a6 6 0 0 1 6 6v74a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6z"
        fill="#b9b3a8"
      />
      {/* 표지 */}
      <g transform="rotate(-2 60 35)">
        {cover ? (
          <image href={cover} x="12" y="8" width="96" height="54" preserveAspectRatio="xMidYMid slice" clipPath={`url(#pc${uid})`} />
        ) : (
          <rect x="12" y="8" width="96" height="54" rx="3" fill="#fff" />
        )}
        <rect x="12" y="8" width="96" height="54" rx="3" fill="none" stroke="rgba(0,0,0,.12)" strokeWidth=".6" />
      </g>
      {/* 앞판 — 반투명이라 표지가 살짝 비침 */}
      <path d="M2 58a6 6 0 0 1 6-6h104a6 6 0 0 1 6 6v24a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6z" fill={`url(#pf${uid})`} />
      <path d="M2 58a6 6 0 0 1 6-6h104a6 6 0 0 1 6 6" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1" />
    </svg>
  );
}
