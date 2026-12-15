import { useEffect } from 'react';
import { useDesktop } from '../store/DesktopContext.jsx';

const isTyping = (el) => el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);

/**
 * 전역 키보드 단축키.
 *  ⌘/Ctrl+A 전체 선택 · ⌘/Ctrl+O · Space 열기 · Esc 선택 해제
 * (PHASE 5 에서 ⌘/Ctrl+Space Spotlight 추가 예정)
 */
export function useKeyboardShortcuts() {
  const { state, actions } = useDesktop();

  useEffect(() => {
    if (state.power !== 'on' || state.lightbox) return; // 인트로 · 라이트박스 중에는 단축키 비활성
    const onKey = (e) => {
      if (isTyping(e.target)) return;
      const mod = e.metaKey || e.ctrlKey;
      const last = state.selected[state.selected.length - 1];
      const onButton = e.target?.tagName === 'BUTTON' && !e.target.classList.contains('dicon');

      if (mod && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        actions.selectAll();
      } else if (mod && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        if (last) actions.open(last);
      } else if (e.key === ' ' && !mod && !onButton && last) {
        e.preventDefault();
        actions.open(last);
      } else if (e.key === 'Escape') {
        actions.clearSelection();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.selected, state.power, state.lightbox, actions]);
}
