/** localStorage 래퍼 — 시크릿 모드나 임베드 환경에서 막혀 있어도 사이트가 멈추지 않도록 */
export const storage = {
  get(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* 저장 불가 환경 — 무시 */
    }
  },
};
