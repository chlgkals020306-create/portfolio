import { useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useDesktop } from '../../store/DesktopContext.jsx';
import { useElementSize } from '../../hooks/useLayout.js';
import Window from './Window.jsx';
import './Window.css';

/** 모든 창을 담는 레이어. 배열 순서대로 z-index 를 부여해 겹침 순서를 관리합니다. */
export default function WindowLayer() {
  const { state, actions } = useDesktop();
  const ref = useRef(null);
  const layer = useElementSize(ref);

  return (
    <div className="window-layer" ref={ref}>
      {layer.width > 0 && (
        <AnimatePresence>
          {state.windows.map((win, i) => (
            <Window
              key={win.id}
              win={win}
              z={i + 1}
              active={state.focused === win.id}
              layer={layer}
              actions={actions}
            />
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
