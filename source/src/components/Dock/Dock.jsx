import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { dockItems, getItem } from '../../data/desktopItems.js';
import { useDesktop, isOpen } from '../../store/DesktopContext.jsx';
import { setLaunchOriginFromEl } from '../../utils/launchOrigin.js';
import { windowTitle } from '../../utils/windows.js';
import AppTile from '../icons/AppTile.jsx';
import ItemIcon from '../icons/ItemIcon.jsx';
import ProjectFolderIcon from '../icons/ProjectFolderIcon.jsx';
import { projectFromWindowId } from '../../data/projects.js';
import './Dock.css';

const BASE = 50; // 기본 아이콘 크기
const MAX = 78; // 최대 확대 크기
const RANGE = 150; // 확대 영향 거리(px)

const SPECIAL_GLYPH = { finder: 'finder', shortcuts: 'grid', 'about-site': 'person' };

/**
 * 하단 Dock — 마우스 거리 기반 확대, 실행 표시 점, 열 때 바운스.
 * 이미 열린 창은 클릭하면 맨 앞으로. 최소화된 창은 구분선 오른쪽에 모이고, 클릭하면 복원됩니다.
 */
export default function Dock() {
  const mouseX = useMotionValue(Infinity);
  const { state, actions } = useDesktop();
  const minimized = state.windows.filter((w) => w.minimized);

  const launch = (id, el) => {
    setLaunchOriginFromEl(el);
    actions.open(id);
  };

  return (
    <div className="dock-wrap">
      <motion.nav
        className="dock"
        aria-label="Dock"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
      >
        {dockItems.map((item) => (
          <DockItem
            key={item.id}
            label={item.label}
            mouseX={mouseX}
            running={isOpen(state, item.target)}
            launching={state.launching === item.target}
            onClick={(el) => launch(item.target, el)}
          >
            <AppTile glyph={item.glyph} size="100%" />
          </DockItem>
        ))}

        <AnimatePresence>
          {minimized.length > 0 && (
            <motion.span
              key="divider"
              className="dock__divider"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
            />
          )}
          {minimized.map((win) => {
            const item = getItem(win.id);
            return (
              <motion.div
                key={`min-${win.id}`}
                className="dock__slot"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <DockItem
                  label={`${windowTitle(win.id)} (최소화됨)`}
                  mouseX={mouseX}
                  onClick={() => actions.open(win.id)}
                  minimized
                >
                  {projectFromWindowId(win.id) ? (
                    <span className="dock__mini">
                      <ProjectFolderIcon cover={projectFromWindowId(win.id).thumbnail} size="86%" />
                    </span>
                  ) : item ? (
                    <span className="dock__mini">
                      <ItemIcon item={item} size="100%" />
                    </span>
                  ) : (
                    <AppTile glyph={SPECIAL_GLYPH[win.id] ?? 'finder'} size="100%" />
                  )}
                </DockItem>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}

function DockItem({ label, mouseX, running, launching, onClick, children, minimized }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();

  const distance = useTransform(mouseX, (x) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || !Number.isFinite(x)) return RANGE;
    return x - (r.left + r.width / 2);
  });
  const target = useTransform(distance, [-RANGE, 0, RANGE], [BASE, reduce ? BASE : MAX, BASE], { clamp: true });
  const size = useSpring(target, { mass: 0.12, stiffness: 190, damping: 14 });

  return (
    <motion.button
      ref={ref}
      type="button"
      className={`dock__item ${minimized ? 'is-minimized' : ''}`}
      style={{ width: size, height: size }}
      onClick={() => onClick(ref.current)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      aria-label={`${label}${running ? ' (열림)' : ''}`}
    >
      <motion.span
        className="dock__tile"
        animate={launching && !reduce ? { y: [0, -18, 0, -9, 0] } : { y: 0 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
      >
        {children}
      </motion.span>
      <span className={`dock__label ${hover ? 'is-visible' : ''}`} role="tooltip">
        {label}
      </span>
      {!minimized && <span className={`dock__dot ${running ? 'is-on' : ''}`} aria-hidden="true" />}
    </motion.button>
  );
}
