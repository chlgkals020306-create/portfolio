import { useDesktop } from './store/DesktopContext.jsx';
import { wallpapers } from './data/wallpapers.js';
import { useMediaQuery } from './hooks/useLayout.js';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts.js';
import MenuBar from './components/MenuBar/MenuBar.jsx';
import Desktop from './components/Desktop/Desktop.jsx';
import Dock from './components/Dock/Dock.jsx';
import QuickLook from './components/QuickLook/QuickLook.jsx'; // 모바일 하단 시트
import WindowLayer from './components/Window/WindowLayer.jsx';
import MobileHome from './components/Mobile/MobileHome.jsx';
import Toast from './components/Toast.jsx';
import Intro from './components/Intro/Intro.jsx';
import Lightbox from './components/Lightbox/Lightbox.jsx';

export default function App() {
  const { state } = useDesktop();
  const isMobile = useMediaQuery('(max-width: 767px)');
  useKeyboardShortcuts();

  const on = state.power === 'on';
  const wp = wallpapers.find((w) => w.id === state.wallpaper) ?? wallpapers[0];

  return (
    <div className={`os ${isMobile ? 'os--mobile' : 'os--desktop'} ${on ? 'is-on' : ''}`} data-tone={wp.tone}>
      <div
        className="wallpaper"
        style={{ background: wp.image ? `center / cover no-repeat url(${wp.image})` : wp.css }}
        aria-hidden="true"
      />
      <div className="grain" aria-hidden="true" />

      {/* 인트로가 끝난 뒤에 데스크톱 UI 가 나타납니다 */}
      {on &&
        (isMobile ? (
          <>
            <MobileHome />
            <QuickLook />
          </>
        ) : (
          <>
            <MenuBar />
            <Desktop />
            <WindowLayer />
            <Dock />
          </>
        ))}
      <Lightbox />
      <Toast />
      <Intro />
    </div>
  );
}
