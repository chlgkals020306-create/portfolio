import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Glyph from '../icons/Glyph.jsx';

/** 드롭다운 메뉴 — ↑/↓ 키보드 탐색, Enter 실행 */
export default function MenuDropdown({ items, onClose, align = 'left' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const focusables = () => [...el.querySelectorAll('button:not([disabled])')];
    const onKey = (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      const list = focusables();
      const idx = list.indexOf(document.activeElement);
      const next = e.key === 'ArrowDown' ? (idx + 1) % list.length : (idx - 1 + list.length) % list.length;
      list[next]?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <motion.div
      ref={ref}
      role="menu"
      className={`dropdown dropdown--${align}`}
      initial={{ opacity: 0, y: -4, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {items.map((item, i) => {
        if (item.separator) return <div key={`s${i}`} className="dropdown__sep" role="separator" />;
        if (item.heading)
          return (
            <div key={`h${i}`} className="dropdown__heading">
              {item.heading}
            </div>
          );
        return (
          <button
            key={`${item.label}${i}`}
            type="button"
            role={item.checked !== undefined ? 'menuitemcheckbox' : 'menuitem'}
            aria-checked={item.checked}
            className="dropdown__item"
            disabled={item.disabled}
            onClick={() => {
              onClose();
              item.action?.();
            }}
          >
            <span className="dropdown__check">{item.checked && <Glyph name="check" size={12} stroke={2.4} />}</span>
            <span className="dropdown__label">{item.label}</span>
            {item.shortcut && <kbd className="dropdown__shortcut">{item.shortcut}</kbd>}
          </button>
        );
      })}
    </motion.div>
  );
}
