import { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { desktopItems } from '../data/desktopItems.js';
import { DEFAULT_WALLPAPER, wallpapers } from '../data/wallpapers.js';
import { storage } from '../utils/storage.js';
import { launchOrigin } from '../utils/launchOrigin.js';
import { windowSizeFor } from '../utils/windows.js';

/**
 * 데스크톱 전역 상태.
 *  - positions: 아이콘 위치를 "그리드 셀" 단위로 저장 ({ col, row }, col 은 오른쪽부터 0)
 *  - windows:   열린 창 목록. 배열 순서 = 쌓이는 순서(마지막이 맨 위)
 *               { id, x, y, w, h, minimized, maximized, origin }
 *  - focused:   현재 활성 창 id (바탕화면을 클릭하면 null)
 */

const STORAGE_KEY = 'hamin-desktop:v1';
const MENUBAR_H = 30;
const CASCADE = 30; // 새 창이 겹쳐 열릴 때 어긋나는 간격

export const ICON_SIZES = {
  s: { icon: 52, cellW: 92, cellH: 100, label: 'Small' },
  m: { icon: 64, cellW: 104, cellH: 114, label: 'Medium' },
  l: { icon: 80, cellW: 124, cellH: 134, label: 'Large' },
};

/** 정렬 순서만 기록 — 실제 셀은 utils/grid.js 의 resolvePositions 에서 계산 */
export function layoutInOrder(ids) {
  return Object.fromEntries(ids.map((id, i) => [id, { order: i }]));
}

const defaultOrder = desktopItems.map((i) => i.id);

const initialState = () => {
  const saved = storage.get(STORAGE_KEY);
  const validWallpaper = saved?.wallpaper && wallpapers.some((w) => w.id === saved.wallpaper);
  return {
    wallpaper: validWallpaper ? saved.wallpaper : DEFAULT_WALLPAPER,
    iconSize: ICON_SIZES[saved?.iconSize] ? saved.iconSize : 'm',
    positions: saved?.positions ?? layoutInOrder(defaultOrder),
    selected: [],
    windows: [],
    focused: null,
    launching: null,
    toast: null,
    power: 'boot', // 'boot' → 'login' → 'on'  (인트로 단계)
    lightbox: null, // { images, index, title }
  };
};

/** 새 창의 위치 — 화면 중앙 약간 위에서 시작해, 열린 창 수만큼 오른쪽 아래로 계단식 배치 */
function placeNewWindow(id, windows, viewport) {
  const { w, h } = windowSizeFor(id, viewport);
  const ref = windowSizeFor('projects', viewport); // 기준점은 창 크기와 무관하게 고정 → 계단 간격이 일정
  const areaH = viewport.height - MENUBAR_H;
  const baseX = Math.round((viewport.width - ref.w) / 2) - 90;
  const baseY = Math.max(16, Math.round((areaH - ref.h) / 2) - 70);
  const visible = windows.filter((win) => !win.minimized).length;
  const step = visible % 8; // 8개마다 처음 자리로 돌아와 화면 밖으로 밀려나지 않게
  return {
    w,
    h,
    x: Math.max(8, Math.min(baseX + step * CASCADE, viewport.width - w - 8)),
    y: Math.max(8, Math.min(baseY + step * CASCADE, areaH - h - 90)),
  };
}

const bringToFront = (windows, id) => {
  const win = windows.find((w) => w.id === id);
  return win ? [...windows.filter((w) => w.id !== id), win] : windows;
};

const update = (windows, id, patch) => windows.map((w) => (w.id === id ? { ...w, ...patch } : w));
const topVisible = (windows) => [...windows].reverse().find((w) => !w.minimized);

function reducer(state, action) {
  switch (action.type) {
    case 'SELECT':
      return { ...state, selected: action.ids };
    case 'TOGGLE_SELECT':
      return {
        ...state,
        selected: state.selected.includes(action.id)
          ? state.selected.filter((id) => id !== action.id)
          : [...state.selected, action.id],
      };
    case 'CLEAR_SELECTION':
      return state.selected.length ? { ...state, selected: [] } : state;
    case 'MOVE_ICONS':
      return { ...state, positions: { ...state.positions, ...action.moves } };
    case 'ARRANGE':
      return { ...state, positions: layoutInOrder(action.order) };
    case 'SET_WALLPAPER':
      return { ...state, wallpaper: action.id };
    case 'SET_ICON_SIZE':
      return { ...state, iconSize: action.size, positions: layoutInOrder(action.order) };

    /* ---------- 창 ---------- */
    case 'OPEN': {
      const existing = state.windows.find((w) => w.id === action.id);
      if (existing) {
        // 이미 열린 창 → 최소화 해제하고 맨 앞으로
        return {
          ...state,
          windows: bringToFront(update(state.windows, action.id, { minimized: false }), action.id),
          focused: action.id,
        };
      }
      const rect = placeNewWindow(action.id, state.windows, action.viewport);
      return {
        ...state,
        windows: [...state.windows, { id: action.id, ...rect, minimized: false, maximized: false, origin: action.origin }],
        focused: action.id,
        launching: action.id,
      };
    }
    case 'CLOSE_WINDOW': {
      const windows = state.windows.filter((w) => w.id !== action.id);
      return { ...state, windows, focused: state.focused === action.id ? topVisible(windows)?.id ?? null : state.focused };
    }
    case 'CLOSE_ALL':
      return { ...state, windows: [], focused: null };
    case 'FOCUS':
      if (state.focused === action.id && state.windows.at(-1)?.id === action.id) return state;
      return { ...state, windows: bringToFront(state.windows, action.id), focused: action.id };
    case 'BLUR':
      return state.focused ? { ...state, focused: null } : state;
    case 'MOVE_WINDOW':
      return { ...state, windows: update(state.windows, action.id, { x: action.x, y: action.y }) };
    case 'MINIMIZE': {
      const windows = update(state.windows, action.id, { minimized: true });
      return { ...state, windows, focused: topVisible(windows)?.id ?? null };
    }
    case 'TOGGLE_MAXIMIZE':
      return {
        ...state,
        windows: bringToFront(
          state.windows.map((w) => (w.id === action.id ? { ...w, maximized: !w.maximized } : w)),
          action.id
        ),
        focused: action.id,
      };
    case 'LIGHTBOX':
      return { ...state, lightbox: action.lightbox };
    case 'LIGHTBOX_STEP': {
      if (!state.lightbox) return state;
      const n = state.lightbox.images.length;
      return { ...state, lightbox: { ...state.lightbox, index: (state.lightbox.index + action.step + n) % n } };
    }
    case 'SET_POWER':
      return { ...state, power: action.power };
    case 'RESTART':
      return { ...state, power: 'boot', windows: [], focused: null, selected: [] };
    case 'LAUNCHED':
      return { ...state, launching: null };
    case 'TOAST':
      return { ...state, toast: action.toast };
    case 'RESET':
      return {
        ...state,
        wallpaper: DEFAULT_WALLPAPER,
        iconSize: 'm',
        positions: layoutInOrder(defaultOrder),
        selected: [],
        windows: [],
        focused: null,
      };
    default:
      return state;
  }
}

const DesktopContext = createContext(null);

export function DesktopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  useEffect(() => {
    storage.set(STORAGE_KEY, {
      wallpaper: state.wallpaper,
      iconSize: state.iconSize,
      positions: state.positions,
    });
  }, [state.wallpaper, state.iconSize, state.positions]);

  useEffect(() => {
    if (!state.launching) return;
    const t = setTimeout(() => dispatch({ type: 'LAUNCHED' }), 900);
    return () => clearTimeout(t);
  }, [state.launching]);

  useEffect(() => {
    if (!state.toast) return;
    const t = setTimeout(() => dispatch({ type: 'TOAST', toast: null }), 2200);
    return () => clearTimeout(t);
  }, [state.toast]);

  const actions = useMemo(
    () => ({
      select: (ids) => dispatch({ type: 'SELECT', ids }),
      toggleSelect: (id) => dispatch({ type: 'TOGGLE_SELECT', id }),
      clearSelection: () => dispatch({ type: 'CLEAR_SELECTION' }),
      selectAll: () => dispatch({ type: 'SELECT', ids: desktopItems.map((i) => i.id) }),
      moveIcons: (moves) => dispatch({ type: 'MOVE_ICONS', moves }),
      arrange: (order) => dispatch({ type: 'ARRANGE', order }),
      setWallpaper: (id) => dispatch({ type: 'SET_WALLPAPER', id }),
      setIconSize: (size, order) => dispatch({ type: 'SET_ICON_SIZE', size, order }),
      open: (id) => {
        dispatch({
          type: 'OPEN',
          id,
          viewport: { width: window.innerWidth, height: window.innerHeight },
          origin: launchOrigin.x != null ? { x: launchOrigin.x, y: launchOrigin.y } : null,
        });
        // 한 번 쓰고 비움 — 메뉴에서 연 창이 엉뚱한 곳에서 튀어나오지 않도록
        launchOrigin.x = null;
        launchOrigin.y = null;
      },
      closeWindow: (id) => dispatch({ type: 'CLOSE_WINDOW', id }),
      closeAll: () => dispatch({ type: 'CLOSE_ALL' }),
      focus: (id) => dispatch({ type: 'FOCUS', id }),
      blur: () => dispatch({ type: 'BLUR' }),
      moveWindow: (id, x, y) => dispatch({ type: 'MOVE_WINDOW', id, x, y }),
      minimize: (id) => dispatch({ type: 'MINIMIZE', id }),
      toggleMaximize: (id) => dispatch({ type: 'TOGGLE_MAXIMIZE', id }),
      reset: () => dispatch({ type: 'RESET' }),
      openLightbox: (images, index = 0, title = '') => dispatch({ type: 'LIGHTBOX', lightbox: { images, index, title } }),
      closeLightbox: () => dispatch({ type: 'LIGHTBOX', lightbox: null }),
      stepLightbox: (step) => dispatch({ type: 'LIGHTBOX_STEP', step }),
      setPower: (power) => dispatch({ type: 'SET_POWER', power }),
      restart: () => dispatch({ type: 'RESTART' }),
      notify: (message) => dispatch({ type: 'TOAST', toast: message ? { message, at: Date.now() } : null }),
    }),
    []
  );

  const value = useMemo(() => ({ state, actions }), [state, actions]);
  return <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>;
}

export function useDesktop() {
  const ctx = useContext(DesktopContext);
  if (!ctx) throw new Error('useDesktop must be used inside <DesktopProvider>');
  return ctx;
}

/** 편의 셀렉터 */
export const isOpen = (state, id) => state.windows.some((w) => w.id === id);
export const topWindow = (state) => topVisible(state.windows) ?? null;
