import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useDesktop } from '../../store/DesktopContext.jsx';
import Glyph from '../icons/Glyph.jsx';
import './Lightbox.css';

/**
 * 이미지 라이트박스 — 작품 이미지를 화면 가득 크게.
 * ← → 키 / 버튼 / 좌우 스와이프로 이동, Esc · 바깥 클릭으로 닫기.
 */
export default function Lightbox() {
  const { state, actions } = useDesktop();
  const lb = state.lightbox;
  const swipe = useRef(null);

  useEffect(() => {
    if (!lb) return;
    const onKey = (e) => {
      if (e.key === 'Escape') actions.closeLightbox();
      if (e.key === 'ArrowRight') actions.stepLightbox(1);
      if (e.key === 'ArrowLeft') actions.stepLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lb, actions]);

  // 다음 이미지 미리 불러오기
  useEffect(() => {
    if (!lb) return;
    const next = lb.images[(lb.index + 1) % lb.images.length];
    const img = new Image();
    img.src = next;
  }, [lb]);

  return (
    <AnimatePresence>
      {lb && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-label={`${lb.title} 이미지 보기`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.target === e.currentTarget && actions.closeLightbox()}
          onPointerDown={(e) => (swipe.current = e.clientX)}
          onPointerUp={(e) => {
            if (swipe.current == null) return;
            const dx = e.clientX - swipe.current;
            swipe.current = null;
            if (e.pointerType === 'touch' && Math.abs(dx) > 50) actions.stepLightbox(dx < 0 ? 1 : -1);
          }}
        >
          <header className="lightbox__bar">
            <span className="lightbox__title">{lb.title}</span>
            <span className="lightbox__count">
              {lb.index + 1} / {lb.images.length}
            </span>
            <button type="button" className="lightbox__close" onClick={actions.closeLightbox} aria-label="닫기">
              <Glyph name="close" size={16} stroke={2} />
            </button>
          </header>

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={lb.images[lb.index]}
              src={lb.images[lb.index]}
              alt={`${lb.title} ${lb.index + 1}`}
              className="lightbox__img"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              draggable="false"
              onClick={(e) => e.stopPropagation()}
            />
          </AnimatePresence>

          {lb.images.length > 1 && (
            <>
              <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => actions.stepLightbox(-1)} aria-label="이전 이미지">
                ‹
              </button>
              <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => actions.stepLightbox(1)} aria-label="다음 이미지">
                ›
              </button>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
