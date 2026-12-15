import { memo, useRef } from 'react';
import { motion } from 'framer-motion';
import ItemIcon from '../icons/ItemIcon.jsx';

/**
 * 바탕화면 아이콘 하나.
 *  클릭 → 선택 / 더블클릭 · Enter → 열기 / 드래그 → 이동 (로직은 Desktop.jsx)
 */
function DesktopIcon({ item, index = 0, x, y, cfg, selected, dragging, running, onPointerDown, onPointerMove, onPointerUp, onOpen }) {
  const ref = useRef(null);

  return (
    <motion.button
      ref={ref}
      type="button"
      className={`dicon ${selected ? 'is-selected' : ''} ${dragging ? 'is-dragging' : ''} ${running ? 'is-running' : ''}`}
      style={{ width: cfg.cellW, height: cfg.cellH, '--i': index }}
      initial={false}
      animate={{ x, y, scale: dragging ? 1.04 : 1 }}
      transition={
        dragging
          ? { x: { duration: 0 }, y: { duration: 0 }, scale: { duration: 0.15 } }
          : { type: 'spring', stiffness: 520, damping: 38, mass: 0.7 }
      }
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onDoubleClick={() => onOpen(ref.current)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          onOpen(ref.current);
        }
      }}
      aria-label={`${item.label} — ${item.kind === 'folder' ? '폴더' : '파일'}`}
      aria-pressed={selected}
    >
      <span className="dicon__art" style={{ width: cfg.icon + 12, height: cfg.icon + 8 }}>
        <ItemIcon item={item} size={cfg.icon} />
      </span>
      <span className="dicon__label">{item.label}</span>
    </motion.button>
  );
}

export default memo(DesktopIcon);
