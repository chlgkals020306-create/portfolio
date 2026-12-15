import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDesktop, topWindow } from '../../store/DesktopContext.jsx';
import { getItem } from '../../data/desktopItems.js';
import { windowTitle } from '../../utils/windows.js';
import Glyph from '../icons/Glyph.jsx';
import { ItemContent, SpecialContent } from '../Window/WindowContent.jsx';
import './QuickLook.css';

/**
 * 모바일 전용 하단 시트.
 * 작은 화면에서는 창을 겹쳐 띄우는 대신, 가장 위에 열린 항목 하나를 시트로 보여줍니다.
 */
export default function QuickLook() {
  const { state, actions } = useDesktop();
  const id = topWindow(state)?.id ?? null;
  const panelRef = useRef(null);

  useEffect(() => {
    if (id) panelRef.current?.focus({ preventScroll: true });
  }, [id]);

  const item = id ? getItem(id) : null;
  const title = id ? windowTitle(id) : '';
  // 맨 위 항목만 닫음 → 작품을 닫으면 그 작품이 있던 폴더로 돌아감
  const close = () => id && actions.closeWindow(id);

  return (
    <div className="ql-layer ql-layer--mobile">
      <AnimatePresence>
        {id && (
          <motion.div
            key="backdrop"
            className="ql-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
        )}
        {id && (
          <motion.section
            key={id}
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-label={title}
            className="quicklook quicklook--mobile"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%', transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
          >
            <header className="quicklook__bar">
              <button type="button" className="quicklook__close" onClick={close} aria-label="닫기">
                <Glyph name="close" size={12} stroke={2.4} />
              </button>
              <span className="quicklook__title">{title}</span>
              <span />
            </header>
            <div className="quicklook__body">{item ? <ItemContent item={item} /> : <SpecialContent id={id} />}</div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
