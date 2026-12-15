/**
 * 마지막으로 무언가를 연 위치(아이콘 · Dock 좌표).
 * 미리보기/창이 그 지점에서 커지며 열리도록 하는 데 사용합니다. (렌더링과 무관해서 state 대신 모듈 변수)
 */
export const launchOrigin = { x: null, y: null };

export function setLaunchOriginFromEl(el) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  launchOrigin.x = r.left + r.width / 2;
  launchOrigin.y = r.top + r.height / 2;
}
