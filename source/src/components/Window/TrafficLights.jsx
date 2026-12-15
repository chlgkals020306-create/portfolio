/**
 * 창 컨트롤 — macOS 트래픽 라이트에서 영감을 받되 사이트 팔레트로 재해석.
 * 닫기(오렌지) · 최소화(머스터드) · 최대화(민트). 그룹에 마우스를 올리면 기호가 나타남.
 */
export default function TrafficLights({ onClose, onMinimize, onMaximize, maximized }) {
  return (
    <div className="lights">
      <button type="button" className="lights__btn lights__btn--close" onClick={onClose} aria-label="창 닫기">
        <svg viewBox="0 0 10 10" aria-hidden="true">
          <path d="M3 3l4 4M7 3l-4 4" />
        </svg>
      </button>
      <button type="button" className="lights__btn lights__btn--min" onClick={onMinimize} aria-label="최소화">
        <svg viewBox="0 0 10 10" aria-hidden="true">
          <path d="M2.6 5h4.8" />
        </svg>
      </button>
      <button
        type="button"
        className="lights__btn lights__btn--max"
        onClick={onMaximize}
        aria-label={maximized ? '원래 크기로' : '최대화'}
      >
        <svg viewBox="0 0 10 10" aria-hidden="true">
          {maximized ? <path d="M4.2 2.6v1.6H2.6M5.8 7.4V5.8h1.6" /> : <path d="M2.8 5.6V2.8h2.8M7.2 4.4v2.8H4.4" />}
        </svg>
      </button>
    </div>
  );
}
