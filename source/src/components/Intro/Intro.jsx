import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useDesktop } from '../../store/DesktopContext.jsx';
import { useClock } from '../../hooks/useSystemStatus.js';
import { profile } from '../../data/profile.js';
import BrandMark from '../MenuBar/BrandMark.jsx';
import './Intro.css';

/**
 * 부팅 인트로.
 *  1) boot  — 검은 화면에 로고 + 로딩 바 (컴퓨터가 켜지는 느낌)
 *  2) login — 흐린 배경화면 위로 사용자(Hamin) 등장, 잠시 후 자동 로그인
 *  3) on    — 블러가 걷히며 바탕화면 · 메뉴바 · Dock 등장
 * 클릭하거나 아무 키나 누르면 다음 단계로 바로 넘어갑니다.
 * 타이밍은 TIMING 에서 조절하세요 (ms).
 */
export const TIMING = { boot: 1900, login: 1700 };

export default function Intro() {
  const { state, actions } = useDesktop();
  const { power } = state;
  const reduce = useReducedMotion();

  // 단계별 자동 진행
  useEffect(() => {
    if (power === 'on') return;
    const next = power === 'boot' ? 'login' : 'on';
    const t = setTimeout(() => actions.setPower(next), TIMING[power] * (reduce ? 0.6 : 1));
    return () => clearTimeout(t);
  }, [power, actions, reduce]);

  // 클릭 / 키 입력으로 건너뛰기
  useEffect(() => {
    if (power === 'on') return;
    const skip = () => actions.setPower(power === 'boot' ? 'login' : 'on');
    window.addEventListener('keydown', skip);
    return () => window.removeEventListener('keydown', skip);
  }, [power, actions]);

  const skip = () => actions.setPower(power === 'boot' ? 'login' : 'on');

  return (
    <AnimatePresence>
      {power === 'boot' && <BootScreen key="boot" onSkip={skip} reduce={reduce} />}
      {power === 'login' && <LoginScreen key="login" onSkip={skip} reduce={reduce} />}
    </AnimatePresence>
  );
}

function BootScreen({ onSkip, reduce }) {
  return (
    <motion.div
      className="boot"
      onPointerDown={onSkip}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
      role="status"
      aria-label={`${profile.brand} 시작 중`}
    >
      <motion.div
        className="boot__mark"
        initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <BrandMark size={72} />
      </motion.div>
      <motion.div
        className="boot__bar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.3 }}
      >
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: [0, 0.55, 0.62, 1] }}
          // 실제 로딩처럼 중간에 한 번 멈칫했다가 끝까지 차오름
          transition={{ delay: 0.6, duration: 1.2, times: [0, 0.45, 0.6, 1], ease: 'easeOut' }}
          style={{ originX: 0 }}
        />
      </motion.div>
    </motion.div>
  );
}

function LoginScreen({ onSkip, reduce }) {
  const now = useClock();
  const date = now.toLocaleDateString('ko-KR', { month: 'long', day: 'numeric', weekday: 'long' });
  const time = now.toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit', hour12: false });
  const ease = [0.2, 0.8, 0.2, 1];

  return (
    <motion.div
      className="login"
      onPointerDown={onSkip}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="login__clock"
        initial={{ opacity: 0, y: reduce ? 0 : -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6, ease }}
      >
        <span className="login__date">{date}</span>
        <span className="login__time">{time}</span>
      </motion.div>

      <motion.div
        className="login__user"
        initial={{ opacity: 0, y: reduce ? 0 : 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, ease }}
      >
        <div className="login__avatar" aria-hidden="true">
          {profile.avatar ? (
            <img src={profile.avatar} alt="" draggable="false" />
          ) : (
            <span>{profile.name.slice(0, 1)}</span>
          )}
          <svg className="login__ring" viewBox="0 0 100 100">
            <motion.circle
              cx="50"
              cy="50"
              r="48"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 0.5, duration: 1.1, ease: 'easeInOut' }}
            />
          </svg>
        </div>
        <strong className="login__name">{profile.name}</strong>
        <span className="login__status">
          로그인 중
          <span className="login__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </span>
      </motion.div>

      <motion.p
        className="login__hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        화면을 누르면 바로 시작
      </motion.p>
    </motion.div>
  );
}
