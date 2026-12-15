/**
 * 바탕화면 아이콘 정의.
 *  - kind: 'folder' | 'file'  → 아이콘 형태
 *  - glyph: 아이콘 안에 들어가는 심볼 (components/icons/Glyph.jsx)
 *  - tint: 폴더 색상 (styles/theme.css 의 --tint-* 변수와 연결)
 *  - contents: 미리보기에서 보여줄 프로젝트 카테고리 (data/projects.js)
 * 순서를 바꾸면 기본 배치 순서가 바뀝니다.
 */
export const desktopItems = [
  {
    id: 'about',
    label: 'ABOUT ME',
    kind: 'file',
    fileType: 'profile',
    glyph: 'person',
    tint: 'sand',
    description: '자기소개 — 어떤 디자이너인지, 무엇을 좋아하는지.',
  },
  {
    id: 'projects',
    label: 'PROJECTS',
    kind: 'folder',
    glyph: 'grid',
    tint: 'ink',
    contents: 'all',
    description: '모든 분야의 작업을 한눈에 확인하세요',
  },
  {
    id: 'uiux',
    label: 'UI/UX DESIGN',
    kind: 'folder',
    glyph: 'cursor',
    tint: 'sky',
    contents: 'uiux',
    description: '웹 · 앱 인터페이스와 사용자 경험 설계.',
  },
  {
    id: 'motion',
    label: '3D & MOTION',
    kind: 'folder',
    glyph: 'cube',
    tint: 'lilac',
    contents: 'motion',
    description: '3D 그래픽, 모션 그래픽, 영상 작업.',
  },
  {
    id: 'resume',
    label: 'RESUME',
    kind: 'file',
    fileType: 'pdf',
    glyph: 'doc',
    tint: 'paper',
    description: '학력 및 경험',
  },
  {
    id: 'contact',
    label: 'CONTACT',
    kind: 'file',
    fileType: 'card',
    glyph: 'mail',
    tint: 'paper',
    description: '연락처',
  },
];

/**
 * Dock 항목. target 은 열릴 대상(desktopItems id 또는 'finder').
 */
export const dockItems = [
  { id: 'finder', label: 'Finder', glyph: 'finder', target: 'finder' },
  { id: 'about', label: 'About', glyph: 'person', target: 'about' },
  { id: 'projects', label: 'Projects', glyph: 'grid', target: 'projects' },
  { id: 'contact', label: 'Contact', glyph: 'mail', target: 'contact' },
];

export const getItem = (id) => desktopItems.find((i) => i.id === id);
