/** 메뉴바 상태 아이콘 */

export function WifiIcon({ online = true, strength = 3 }) {
  const op = (n) => (online && strength >= n ? 1 : 0.28);
  return (
    <svg viewBox="0 0 20 16" width="17" height="14" fill="currentColor" aria-hidden="true">
      <path opacity={op(3)} d="M10 2.2c3 0 5.8 1.1 7.9 3.1l-1.4 1.5A9.3 9.3 0 0 0 10 4.2c-2.4 0-4.7.9-6.5 2.6L2.1 5.3A11.3 11.3 0 0 1 10 2.2z" />
      <path opacity={op(2)} d="M10 6.4c1.9 0 3.7.7 5 2l-1.4 1.5a5.2 5.2 0 0 0-7.2 0L5 8.4a7.2 7.2 0 0 1 5-2z" />
      <path opacity={op(1)} d="M10 10.6c.8 0 1.6.3 2.2.9L10 13.8l-2.2-2.3c.6-.6 1.4-.9 2.2-.9z" />
      {!online && <path d="M3 14L17 1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}

export function BatteryIcon({ level, charging, supported }) {
  const pct = supported && level != null ? level : 1;
  const low = supported && pct <= 0.2 && !charging;
  return (
    <svg viewBox="0 0 28 14" width="26" height="13" aria-hidden="true">
      <rect x=".75" y=".75" width="23" height="12.5" rx="3.6" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.3" />
      <path d="M25.4 4.8v4.4c.9-.3 1.5-1.2 1.5-2.2s-.6-1.9-1.5-2.2z" fill="currentColor" fillOpacity=".45" />
      <rect
        x="2.4"
        y="2.4"
        width={Math.max(1.5, 19.7 * pct)}
        height="9.2"
        rx="2.2"
        fill={low ? '#ff453a' : 'currentColor'}
      />
      {charging && (
        <path d="M13.6 2.2L9.6 7.6h3l-1.2 4.2 4-5.4h-3z" fill="var(--menubar-bg-solid, #fff)" stroke="currentColor" strokeWidth=".5" />
      )}
    </svg>
  );
}
