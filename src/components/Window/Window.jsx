import { useEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { getItem } from '../../data/desktopItems.js';
import { windowTitle } from '../../utils/windows.js';
import { clamp } from '../../utils/grid.js';
import ItemIcon from '../icons/ItemIcon.jsx';
import TrafficLights from './TrafficLights.jsx';
import { ItemContent, SpecialContent } from './WindowContent.jsx';

const SPRING = { type: 'spring', stiffness: 420, damping: 38, mass: 0.8 };
const DOCK_RESERVE = 92; // 최대화 시 Dock 영역은 비워둠
const MIN_VISIBLE = 160; // 창을 옆으로 밀어도 최소 이만큼은 화면에 남김
const BOTTOM_LIMIT = 130; // 제목 표시줄이 Dock 뒤로 숨지 않도록

/**
 * 데스크톱 창 하나.
 *  - 제목 표시줄을 드래그하면 따라 움직임 (화면 밖으로 사라지지 않게 제한)
 *  - 창 어디든 누르면 맨 앞으로
 *  - 닫기 / 최소화(Dock 으로) / 최대화, 제목 표시줄 더블클릭 = 최대화
 */
export default function Window({ win, z, active, layer, actions }) {
  const reduce = useReducedMotion();
  const item = getItem(win.id);
  const title = windowTitle(win.id);
  const drag = useRef(null);

  // 실제 표시 위치·크기 (최대화 상태면 화면 전체)
  const rect = win.maximized
    ? { x: 0, y: 0, w: layer.width, h: Math.max(240, layer.height - DOCK_RESERVE) }
    : { x: win.x, y: win.y, w: win.w, h: win.h };

  // 열릴 때 아이콘/Dock 위치에서 출발
  const startX = win.origin && !reduce ? win.origin.x - rect.w / 2 : rect.x;
  const startY = win.origin && !reduce ? win.origin.y - 30 - rect.h / 2 : rect.y;
  const x = useMotionValue(startX);
  const y = useMotionValue(startY);

  // 목표 위치가 바뀌면(열기 · 최대화 · 최소화 복원) 스프링으로 이동. 드래그 중엔 손을 따라감.
  useEffect(() => {
    if (drag.current?.moved) return;
    if (win.minimized) {
      // Dock 쪽으로 빨려 들어가듯
      const tx = layer.width / 2 - rect.w / 2;
      const ty = layer.height - rect.h / 2;
      animate(x, tx, { duration: 0.32, ease: [0.4, 0, 0.6, 1] });
      animate(y, ty, { duration: 0.32, ease: [0.4, 0, 0.6, 1] });
      return;
    }
    animate(x, rect.x, SPRING);
    animate(y, rect.y, SPRING);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rect.x, rect.y, win.minimized, win.maximized]);

  /* ---------- 드래그 ---------- */
  const onTitlePointerDown = (e) => {
    if (e.button !== 0 || e.target.closest('button')) return;
    if (win.maximized) return; // 최대화 중에는 고정 (더블클릭으로 해제)
    e.preventDefault();
    drag.current = { sx: e.clientX, sy: e.clientY, ox: x.get(), oy: y.get(), moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onTitlePointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 2) return;
    d.moved = true;
    x.stop();
    y.stop();
    x.set(clamp(d.ox + dx, MIN_VISIBLE - rect.w, layer.width - MIN_VISIBLE));
    y.set(clamp(d.oy + dy, 0, layer.height - BOTTOM_LIMIT));
  };

  const onTitlePointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d?.moved) actions.moveWindow(win.id, Math.round(x.get()), Math.round(y.get()));
  };

  return (
    <motion.section
      className={`window ${active ? 'is-active' : ''} ${win.maximized ? 'is-maximized' : ''}`}
      role="dialog"
      aria-label={title}
      aria-hidden={win.minimized || undefined}
      style={{ x, y, zIndex: z, pointerEvents: win.minimized ? 'none' : 'auto' }}
      initial={reduce ? { opacity: 0, width: rect.w, height: rect.h } : { opacity: 0, scale: 0.3, width: rect.w, height: rect.h }}
      animate={{
        width: rect.w,
        height: rect.h,
        opacity: win.minimized ? 0 : 1,
        scale: win.minimized ? 0.12 : 1,
      }}
      exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.16, ease: 'easeIn' } }}
      transition={{
        ...SPRING,
        opacity: { duration: win.minimized ? 0.3 : 0.18 },
        scale: win.minimized ? { duration: 0.32, ease: [0.4, 0, 0.6, 1] } : SPRING,
      }}
      onPointerDownCapture={() => !active && actions.focus(win.id)}
    >
      <header
        className="window__bar"
        onPointerDown={onTitlePointerDown}
        onPointerMove={onTitlePointerMove}
        onPointerUp={onTitlePointerUp}
        onPointerCancel={onTitlePointerUp}
        onDoubleClick={(e) => !e.target.closest('button') && actions.toggleMaximize(win.id)}
      >
        <TrafficLights
          onClose={() => actions.closeWindow(win.id)}
          onMinimize={() => actions.minimize(win.id)}
          onMaximize={() => actions.toggleMaximize(win.id)}
          maximized={win.maximized}
        />
        <span className="window__title">
          {item && <ItemIcon item={item} size={16} />}
          {title}
        </span>
        <span />
      </header>
      <div className="window__body">{item ? <ItemContent item={item} /> : <SpecialContent id={win.id} />}</div>
    </motion.section>
  );
}
