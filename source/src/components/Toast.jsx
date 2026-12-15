import { AnimatePresence, motion } from 'framer-motion';
import { useDesktop } from '../store/DesktopContext.jsx';

/** 작은 알림 (복사 완료 등) */
export default function Toast() {
  const { state } = useDesktop();
  return (
    <div className="toast-region" aria-live="polite">
      <AnimatePresence>
        {state.toast && (
          <motion.div
            key={state.toast.at}
            className="toast"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          >
            {state.toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
