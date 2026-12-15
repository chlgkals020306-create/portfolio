import { useEffect, useState } from 'react';

/** 실시간 시계 — 초가 바뀌는 순간에 맞춰 갱신 */
export function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timer;
    const tick = () => {
      setNow(new Date());
      timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    timer = setTimeout(tick, 1000 - (Date.now() % 1000));
    return () => clearTimeout(timer);
  }, []);
  return now;
}

/** 브라우저 온라인 상태 + (지원 시) 네트워크 정보 */
export function useNetwork() {
  const read = () => {
    const c = typeof navigator !== 'undefined' ? navigator.connection : null;
    return {
      online: typeof navigator === 'undefined' ? true : navigator.onLine,
      type: c?.effectiveType ?? null,
      downlink: c?.downlink ?? null,
      rtt: c?.rtt ?? null,
    };
  };
  const [net, setNet] = useState(read);
  useEffect(() => {
    const update = () => setNet(read());
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    navigator.connection?.addEventListener?.('change', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
      navigator.connection?.removeEventListener?.('change', update);
    };
  }, []);
  return net;
}

/** Battery Status API (Chrome/Edge 지원, Safari/Firefox 는 supported: false) */
export function useBattery() {
  const [battery, setBattery] = useState({ supported: false, level: null, charging: false });
  useEffect(() => {
    if (!navigator.getBattery) return;
    let bat;
    let alive = true;
    const update = () =>
      alive && setBattery({ supported: true, level: bat.level, charging: bat.charging });
    navigator
      .getBattery()
      .then((b) => {
        bat = b;
        update();
        b.addEventListener('levelchange', update);
        b.addEventListener('chargingchange', update);
      })
      .catch(() => {});
    return () => {
      alive = false;
      bat?.removeEventListener('levelchange', update);
      bat?.removeEventListener('chargingchange', update);
    };
  }, []);
  return battery;
}
