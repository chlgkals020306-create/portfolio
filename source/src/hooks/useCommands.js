import { useMemo } from 'react';
import { useDesktop, ICON_SIZES } from '../store/DesktopContext.jsx';
import { windowTitle } from '../utils/windows.js';
import { desktopItems } from '../data/desktopItems.js';
import { wallpapers } from '../data/wallpapers.js';
import { profile } from '../data/profile.js';
import { isMac } from './useLayout.js';

export const MOD = isMac ? '⌘' : 'Ctrl+';

/** 정렬 순서 계산 */
export function sortedOrder(mode) {
  const items = [...desktopItems];
  if (mode === 'name') items.sort((a, b) => a.label.localeCompare(b.label));
  if (mode === 'kind') items.sort((a, b) => (a.kind === b.kind ? 0 : a.kind === 'folder' ? -1 : 1));
  return items.map((i) => i.id);
}

/**
 * 메뉴바의 모든 메뉴 정의. 메뉴 항목은 모두 실제로 동작합니다.
 */
export function useMenus() {
  const { state, actions } = useDesktop();
  const { selected, windows, focused, iconSize, wallpaper } = state;

  return useMemo(() => {
    const currentOrder = desktopItems.map((i) => i.id);
    const sep = { separator: true };
    return [
      {
        id: 'brand',
        items: [
          { label: `About ${profile.brand}`, action: () => actions.open('about-site') },
          sep,
          { label: '바탕화면 초기화', action: actions.reset },
          { label: '재시동…', action: actions.restart },
        ],
      },
      {
        id: 'file',
        label: 'File',
        items: [
          { label: 'New Finder Window', action: () => actions.open('finder') },
          sep,
          {
            label: 'Open',
            shortcut: `${MOD}O`,
            disabled: !selected.length,
            action: () => actions.open(selected[selected.length - 1]),
          },
        ],
      },
      {
        id: 'edit',
        label: 'Edit',
        items: [
          { label: 'Select All', shortcut: `${MOD}A`, action: actions.selectAll },
          { label: 'Deselect All', shortcut: 'Esc', disabled: !selected.length, action: actions.clearSelection },
          sep,
          {
            label: 'Copy Site Link',
            action: async () => {
              try {
                await navigator.clipboard.writeText(window.location.href);
                actions.notify('사이트 링크를 복사했어요');
              } catch {
                actions.notify('이 브라우저에서는 복사할 수 없어요');
              }
            },
          },
          {
            label: 'Copy Email Address',
            action: async () => {
              try {
                await navigator.clipboard.writeText(profile.email);
                actions.notify(`${profile.email} 복사됨`);
              } catch {
                actions.notify('이 브라우저에서는 복사할 수 없어요');
              }
            },
          },
        ],
      },
      {
        id: 'view',
        label: 'View',
        items: [
          { label: 'Clean Up', action: () => actions.arrange(currentOrder) },
          { label: 'Sort by Name', action: () => actions.arrange(sortedOrder('name')) },
          { label: 'Sort by Kind', action: () => actions.arrange(sortedOrder('kind')) },
          sep,
          { heading: 'Icon Size' },
          ...Object.entries(ICON_SIZES).map(([key, s]) => ({
            label: s.label,
            checked: iconSize === key,
            action: () => actions.setIconSize(key, currentOrder),
          })),
          sep,
          { heading: 'Wallpaper' },
          ...wallpapers.map((w) => ({
            label: w.name,
            checked: wallpaper === w.id,
            action: () => actions.setWallpaper(w.id),
          })),
        ],
      },
      {
        id: 'window',
        label: 'Window',
        items: [
          { label: 'Minimize', disabled: !focused, action: () => actions.minimize(focused) },
          { label: 'Zoom', disabled: !focused, action: () => actions.toggleMaximize(focused) },
          { label: 'Close Window', disabled: !focused, action: () => actions.closeWindow(focused) },
          { label: 'Close All Windows', disabled: !windows.length, action: actions.closeAll },
          sep,
          ...(windows.length
            ? [...windows]
                .sort((a, b) => windowTitle(a.id).localeCompare(windowTitle(b.id)))
                .map((w) => ({
                  label: `${windowTitle(w.id)}${w.minimized ? ' (최소화됨)' : ''}`,
                  checked: w.id === focused,
                  action: () => actions.open(w.id),
                }))
            : [{ label: '열린 창 없음', disabled: true }]),
        ],
      },
      {
        id: 'help',
        label: 'Help',
        items: [
          { label: 'Keyboard Shortcuts', action: () => actions.open('shortcuts') },
          { label: `About ${profile.brand}`, action: () => actions.open('about-site') },
          sep,
          { label: `Contact ${profile.name}`, action: () => actions.open('contact') },
        ],
      },
    ];
  }, [selected, windows, focused, iconSize, wallpaper, actions]);
}
