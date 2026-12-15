import { getItem } from '../data/desktopItems.js';
import { profile } from '../data/profile.js';
import { projectFromWindowId } from '../data/projects.js';

/** 창 기본 크기 — 화면이 작으면 화면에 맞게 줄어듭니다 */
const SIZES = {
  about: { w: 940, h: 700 },
  project: { w: 1060, h: 740 },
  placeholder: { w: 520, h: 380 },
  resume: { w: 600, h: 560 },
  folder: { w: 780, h: 560 },
  file: { w: 540, h: 430 },
  finder: { w: 640, h: 440 },
  shortcuts: { w: 480, h: 420 },
  'about-site': { w: 440, h: 380 },
};

export function windowSizeFor(id, viewport) {
  const item = getItem(id);
  const project = projectFromWindowId(id);
  const base = project
    ? SIZES[project.placeholder ? 'placeholder' : 'project']
    : SIZES[id] ?? SIZES[item?.kind] ?? SIZES.file;
  return {
    w: Math.min(base.w, viewport.width - 32),
    h: Math.min(base.h, viewport.height - 30 - 120),
  };
}

/** 창 제목 */
export function windowTitle(id) {
  const item = getItem(id);
  if (item) return item.label;
  const project = projectFromWindowId(id);
  if (project) return project.folderName;
  return { finder: 'Desktop', shortcuts: 'Keyboard Shortcuts', 'about-site': `About ${profile.brand}` }[id] ?? id;
}
