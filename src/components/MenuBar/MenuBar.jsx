import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useMenus } from '../../hooks/useCommands.js';
import { useOutsideClick } from '../../hooks/useLayout.js';
import { profile } from '../../data/profile.js';
import MenuDropdown from './MenuDropdown.jsx';
import StatusArea from './StatusArea.jsx';
import BrandMark from './BrandMark.jsx';
import './MenuBar.css';

/**
 * 상단 메뉴바.
 *  - 클릭으로 메뉴 열기, 메뉴가 열린 상태에서는 hover 만으로 다른 메뉴로 이동 (macOS 방식)
 *  - Esc / 바깥 클릭으로 닫기, ←/→ 로 메뉴 이동
 */
export default function MenuBar() {
  const menus = useMenus();
  const [openId, setOpenId] = useState(null);
  const barRef = useRef(null);

  const close = useCallback(() => setOpenId(null), []);
  useOutsideClick(barRef, close, openId !== null);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = menus.findIndex((m) => m.id === openId);
        const next = (idx + (e.key === 'ArrowRight' ? 1 : -1) + menus.length) % menus.length;
        setOpenId(menus[next].id);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [openId, menus, close]);

  return (
    <header className="menubar" ref={barRef}>
      <nav className="menubar__left" aria-label="Main menu">
        {menus.map((menu) => (
          <div key={menu.id} className="menubar__menu">
            <button
              type="button"
              className={`menubar__trigger ${menu.id === 'brand' ? 'is-brand' : ''} ${openId === menu.id ? 'is-open' : ''}`}
              aria-haspopup="menu"
              aria-expanded={openId === menu.id}
              onPointerDown={(e) => {
                e.preventDefault();
                setOpenId((cur) => (cur === menu.id ? null : menu.id));
              }}
              onPointerEnter={() => openId && openId !== menu.id && setOpenId(menu.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  setOpenId(menu.id);
                }
              }}
            >
              {menu.id === 'brand' ? (
                <>
                  <BrandMark />
                  <span className="menubar__brand-name">{profile.brand}</span>
                </>
              ) : (
                menu.label
              )}
            </button>
            <AnimatePresence>
              {openId === menu.id && <MenuDropdown items={menu.items} onClose={close} />}
            </AnimatePresence>
          </div>
        ))}
      </nav>
      <StatusArea />
    </header>
  );
}

