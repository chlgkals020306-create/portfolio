import { useState } from 'react';

const WEEK = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/** 시계 팝오버의 미니 달력 — 이전/다음 달 이동 가능 */
export default function MiniCalendar({ today }) {
  const [offset, setOffset] = useState(0);
  const base = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const year = base.getFullYear();
  const month = base.getMonth();
  const firstDay = base.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const isToday = (d) => d && offset === 0 && d === today.getDate();

  return (
    <div className="calendar">
      <div className="calendar__head">
        <strong>
          {year}년 {month + 1}월
        </strong>
        <div className="calendar__nav">
          <button type="button" aria-label="이전 달" onClick={() => setOffset((o) => o - 1)}>
            ‹
          </button>
          <button type="button" aria-label="오늘" onClick={() => setOffset(0)} disabled={offset === 0}>
            •
          </button>
          <button type="button" aria-label="다음 달" onClick={() => setOffset((o) => o + 1)}>
            ›
          </button>
        </div>
      </div>
      <div className="calendar__grid">
        {WEEK.map((w, i) => (
          <span key={`w${i}`} className="calendar__dow">
            {w}
          </span>
        ))}
        {cells.map((d, i) => (
          <span key={i} className={`calendar__day ${isToday(d) ? 'is-today' : ''} ${i % 7 === 0 ? 'is-sun' : ''}`}>
            {d ?? ''}
          </span>
        ))}
      </div>
    </div>
  );
}
