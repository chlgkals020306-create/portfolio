import { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useDesktop, topWindow } from '../../store/DesktopContext.jsx';
import { desktopItems, dockItems } from '../../data/desktopItems.js';
import { profile } from '../../data/profile.js';
import { useBattery, useClock, useNetwork } from '../../hooks/useSystemStatus.js';
import { BatteryIcon, WifiIcon } from '../icons/StatusIcons.jsx';
import ItemIcon from '../icons/ItemIcon.jsx';
import AppTile from '../icons/AppTile.jsx';
import BrandMark from '../MenuBar/BrandMark.jsx';
import './Mobile.css';

/**
 * 모바일 전용 홈 — 데스크톱을 축소하지 않고, 터치하기 좋은 큰 타일 + 하단 Dock 으로 재구성.
 * 탭 한 번으로 열립니다(더블탭 불필요). 미리보기는 하단 시트로 표시됩니다.
 */
export default function MobileHome() {
  const { state, actions } = useDesktop();
  const now = useClock();
  const net = useNetwork();
  const battery = useBattery();
  const reduce = useReducedMotion();
  const top = topWindow(state)?.id;
  const pct = battery.supported ? Math.round(battery.level * 100) : null;

  return (
    <div className="mobile">
      <div className="mobile-status">
        <span className="mobile-status__time">
          {now.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })}
        </span>
        <span className="mobile-status__icons">
          <WifiIcon online={net.online} />
          {pct != null && <span>{pct}%</span>}
          <BatteryIcon {...battery} />
        </span>
      </div>

      <header className="mobile-hero">
        <span className="mobile-hero__mark">
          <BrandMark size={34} />
        </span>
        <div>
          <h1>{profile.name}</h1>
          <p>{profile.role}</p>
        </div>
      </header>

      <main className="mobile-grid" aria-label="폴더">
        {desktopItems.map((item, i) => (
          <motion.button
            key={item.id}
            type="button"
            className={`mobile-tile ${top === item.id ? 'is-active' : ''}`}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 * i, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            whileTap={{ scale: 0.94 }}
            onClick={() => actions.open(item.id)}
          >
            <ItemIcon item={item} size={58} />
            <span>{item.label}</span>
          </motion.button>
        ))}
      </main>

      <nav className="mobile-dock" aria-label="Dock">
        {dockItems.map((item) => (
          <MobileDockButton
            key={item.id}
            item={item}
            running={top === item.target}
            onOpen={() => actions.open(item.target)}
          />
        ))}
      </nav>
    </div>
  );
}

function MobileDockButton({ item, running, onOpen }) {
  const ref = useRef(null);
  return (
    <motion.button ref={ref} type="button" className="mobile-dock__item" whileTap={{ scale: 0.9 }} onClick={onOpen} aria-label={item.label}>
      <AppTile glyph={item.glyph} size={48} />
      <span className={`dock__dot ${running ? 'is-on' : ''}`} aria-hidden="true" />
    </motion.button>
  );
}
