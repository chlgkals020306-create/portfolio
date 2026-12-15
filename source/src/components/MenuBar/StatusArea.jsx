import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useBattery, useClock, useNetwork } from '../../hooks/useSystemStatus.js';
import { useOutsideClick } from '../../hooks/useLayout.js';
import { BatteryIcon, WifiIcon } from '../icons/StatusIcons.jsx';
import MiniCalendar from './MiniCalendar.jsx';

const DAY = ['일', '월', '화', '수', '목', '금', '토'];

const popoverMotion = {
  initial: { opacity: 0, y: -4, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, transition: { duration: 0.12 } },
  transition: { duration: 0.16, ease: [0.2, 0.8, 0.2, 1] },
};

/** 메뉴바 오른쪽 — Wi-Fi · 배터리 · 날짜/시계. 각각 클릭하면 실제 상태를 보여주는 팝오버가 열립니다. */
export default function StatusArea() {
  const now = useClock();
  const net = useNetwork();
  const battery = useBattery();
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const close = useCallback(() => setOpen(null), []);
  useOutsideClick(ref, close, open !== null);

  const toggle = (id) => setOpen((cur) => (cur === id ? null : id));
  const strength = net.type === '4g' ? 3 : net.type === '3g' ? 2 : net.type ? 1 : 3;
  const pct = battery.supported ? Math.round(battery.level * 100) : null;

  const dateLabel = `${now.getMonth() + 1}월 ${now.getDate()}일 (${DAY[now.getDay()]})`;
  const timeLabel = now.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' });

  return (
    <div className="menubar__right" ref={ref} onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="menubar__menu">
        <button
          type="button"
          className={`menubar__trigger menubar__status ${open === 'wifi' ? 'is-open' : ''}`}
          aria-label={net.online ? 'Wi-Fi 연결됨' : '오프라인'}
          onClick={() => toggle('wifi')}
        >
          <WifiIcon online={net.online} strength={strength} />
        </button>
        <AnimatePresence>
          {open === 'wifi' && (
            <motion.div className="popover" {...popoverMotion}>
              <div className="popover__row popover__row--title">
                <span>Wi-Fi</span>
                <span className={`pill ${net.online ? 'pill--on' : ''}`}>{net.online ? '연결됨' : '오프라인'}</span>
              </div>
              <div className="popover__sep" />
              <dl className="popover__list">
                <div>
                  <dt>연결 품질</dt>
                  <dd>{net.type ? net.type.toUpperCase() : '정보 없음'}</dd>
                </div>
                {net.downlink != null && (
                  <div>
                    <dt>예상 속도</dt>
                    <dd>{net.downlink} Mbps</dd>
                  </div>
                )}
                {net.rtt != null && (
                  <div>
                    <dt>지연 시간</dt>
                    <dd>{net.rtt} ms</dd>
                  </div>
                )}
              </dl>
              <p className="popover__note">방문 중인 브라우저의 실제 네트워크 상태예요.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="menubar__menu">
        <button
          type="button"
          className={`menubar__trigger menubar__status ${open === 'battery' ? 'is-open' : ''}`}
          aria-label={pct != null ? `배터리 ${pct}%` : '배터리'}
          onClick={() => toggle('battery')}
        >
          {pct != null && <span className="menubar__pct">{pct}%</span>}
          <BatteryIcon {...battery} />
        </button>
        <AnimatePresence>
          {open === 'battery' && (
            <motion.div className="popover" {...popoverMotion}>
              <div className="popover__row popover__row--title">
                <span>배터리</span>
                <span>{pct != null ? `${pct}%` : '—'}</span>
              </div>
              <div className="popover__sep" />
              {battery.supported ? (
                <>
                  <div className="meter">
                    <span style={{ width: `${pct}%` }} className={pct <= 20 && !battery.charging ? 'is-low' : ''} />
                  </div>
                  <p className="popover__note">
                    {battery.charging ? '전원 어댑터에 연결되어 충전 중' : '배터리 사용 중'}
                  </p>
                </>
              ) : (
                <p className="popover__note">이 브라우저는 배터리 정보를 제공하지 않아요. (Chrome · Edge 에서 표시)</p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="menubar__menu">
        <button
          type="button"
          className={`menubar__trigger menubar__clock ${open === 'clock' ? 'is-open' : ''}`}
          onClick={() => toggle('clock')}
          aria-label={`${dateLabel} ${timeLabel}`}
        >
          <span className="menubar__date">{dateLabel}</span>
          <span className="menubar__time">{timeLabel}</span>
        </button>
        <AnimatePresence>
          {open === 'clock' && (
            <motion.div className="popover popover--calendar" {...popoverMotion}>
              <div className="clock-big">
                {now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
              </div>
              <MiniCalendar today={now} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
