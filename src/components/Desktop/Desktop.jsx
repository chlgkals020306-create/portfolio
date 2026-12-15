import { useMemo, useRef, useState } from 'react';
import { useDesktop, ICON_SIZES, isOpen } from '../../store/DesktopContext.jsx';
import { desktopItems } from '../../data/desktopItems.js';
import { useElementSize } from '../../hooks/useLayout.js';
import { cellToPx, clamp, gridDims, nearestFree, pxToCell, resolvePositions } from '../../utils/grid.js';
import { setLaunchOriginFromEl } from '../../utils/launchOrigin.js';
import DesktopIcon from './DesktopIcon.jsx';
import './Desktop.css';

const DRAG_THRESHOLD = 4;

/**
 * 바탕화면 — 아이콘 배치, 드래그 이동(그리드 스냅), 드래그 영역 선택(러버밴드).
 */
export default function Desktop() {
  const { state, actions } = useDesktop();
  const areaRef = useRef(null);
  const { width, height } = useElementSize(areaRef);
  const cfg = ICON_SIZES[state.iconSize];

  const ids = useMemo(() => desktopItems.map((i) => i.id), []);
  const dims = gridDims(width, height, cfg.cellW, cfg.cellH);
  const cells = useMemo(
    () => (width ? resolvePositions(ids, state.positions, dims) : {}),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ids, state.positions, dims.cols, dims.rows, width]
  );

  const [drag, setDrag] = useState(null); // { ids, dx, dy }
  const [marquee, setMarquee] = useState(null); // { x, y, w, h }
  const gesture = useRef(null);

  const iconPx = (id) => cellToPx(cells[id], width, cfg.cellW, cfg.cellH);

  /* ---------- 아이콘 드래그 ---------- */
  const onIconPointerDown = (e, id) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const additive = e.shiftKey || e.metaKey || e.ctrlKey;
    const wasSelected = state.selected.includes(id);
    let selection = state.selected;

    if (additive) {
      actions.toggleSelect(id);
      selection = wasSelected ? selection.filter((s) => s !== id) : [...selection, id];
    } else if (!wasSelected) {
      actions.select([id]);
      selection = [id];
    }
    if (!selection.includes(id)) return; // 선택 해제된 경우 드래그하지 않음

    const rect = areaRef.current.getBoundingClientRect();
    gesture.current = {
      type: 'icon',
      id,
      additive,
      wasSelected,
      ids: selection,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
      bounds: rect,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onIconPointerMove = (e) => {
    const g = gesture.current;
    if (!g || g.type !== 'icon') return;
    let dx = e.clientX - g.startX;
    let dy = e.clientY - g.startY;
    if (!g.moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
    g.moved = true;

    // 선택된 아이콘들이 바탕화면 밖으로 나가지 않도록 제한
    const pts = g.ids.map(iconPx);
    const minX = Math.min(...pts.map((p) => p.x));
    const maxX = Math.max(...pts.map((p) => p.x));
    const minY = Math.min(...pts.map((p) => p.y));
    const maxY = Math.max(...pts.map((p) => p.y));
    dx = clamp(dx, -minX, width - cfg.cellW - maxX);
    dy = clamp(dy, -minY, height - cfg.cellH - maxY);
    g.dx = dx;
    g.dy = dy;
    setDrag({ ids: g.ids, dx, dy });
  };

  const onIconPointerUp = (e) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.type !== 'icon') return;

    if (!g.moved) {
      // 이미 선택된 아이콘을 그냥 클릭 → 그 아이콘만 선택
      if (!g.additive && g.wasSelected) actions.select([g.id]);
      setDrag(null);
      return;
    }

    const { dx = 0, dy = 0 } = g;
    const occupied = new Set(
      ids.filter((id) => !g.ids.includes(id)).map((id) => `${cells[id].col}:${cells[id].row}`)
    );
    const next = { ...cells };
    // 잡고 있던 아이콘을 먼저 배치해서 그 아이콘이 원하는 자리를 차지하도록
    const order = [g.id, ...g.ids.filter((i) => i !== g.id)];
    order.forEach((id) => {
      const p = iconPx(id);
      const target = pxToCell(p.x + dx, p.y + dy, width, cfg.cellW, cfg.cellH, dims);
      const cell = nearestFree(target, occupied, dims);
      occupied.add(`${cell.col}:${cell.row}`);
      next[id] = cell;
    });
    actions.moveIcons(next);
    setDrag(null);
  };

  /* ---------- 러버밴드 선택 ---------- */
  const onAreaPointerDown = (e) => {
    if (e.button !== 0 || e.target !== areaRef.current) return;
    actions.blur(); // 바탕화면을 누르면 활성 창 해제
    const rect = areaRef.current.getBoundingClientRect();
    gesture.current = {
      type: 'marquee',
      ox: e.clientX - rect.left,
      oy: e.clientY - rect.top,
      rect,
      base: e.shiftKey || e.metaKey ? state.selected : [],
      moved: false,
    };
    areaRef.current.setPointerCapture(e.pointerId);
  };

  const onAreaPointerMove = (e) => {
    const g = gesture.current;
    if (!g || g.type !== 'marquee') return;
    const x = clamp(e.clientX - g.rect.left, 0, width);
    const y = clamp(e.clientY - g.rect.top, 0, height);
    if (!g.moved && Math.hypot(x - g.ox, y - g.oy) < DRAG_THRESHOLD) return;
    g.moved = true;
    const box = { x: Math.min(x, g.ox), y: Math.min(y, g.oy), w: Math.abs(x - g.ox), h: Math.abs(y - g.oy) };
    setMarquee(box);

    const hit = ids.filter((id) => {
      const p = iconPx(id);
      // 아이콘 본체 영역 기준 (셀 전체가 아니라 실제 아이콘+라벨 영역)
      const ix = p.x + (cfg.cellW - cfg.icon) / 2;
      const iy = p.y + 4;
      return ix < box.x + box.w && ix + cfg.icon > box.x && iy < box.y + box.h && iy + cfg.cellH - 12 > box.y;
    });
    actions.select([...new Set([...g.base, ...hit])]);
  };

  const onAreaPointerUp = () => {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.type !== 'marquee') return;
    if (!g.moved) actions.clearSelection();
    setMarquee(null);
  };

  const open = (id, el) => {
    setLaunchOriginFromEl(el);
    actions.open(id);
  };

  return (
    <div
      ref={areaRef}
      className="desktop"
      onPointerDown={onAreaPointerDown}
      onPointerMove={onAreaPointerMove}
      onPointerUp={onAreaPointerUp}
      onPointerCancel={onAreaPointerUp}
      role="application"
      aria-label="바탕화면"
    >
      {width > 0 &&
        desktopItems.map((item, index) => {
          const p = iconPx(item.id);
          const dragging = drag?.ids.includes(item.id);
          return (
            <DesktopIcon
              key={item.id}
              item={item}
              index={index}
              x={p.x + (dragging ? drag.dx : 0)}
              y={p.y + (dragging ? drag.dy : 0)}
              cfg={cfg}
              selected={state.selected.includes(item.id)}
              dragging={dragging}
              running={isOpen(state, item.id)}
              onPointerDown={(e) => onIconPointerDown(e, item.id)}
              onPointerMove={onIconPointerMove}
              onPointerUp={onIconPointerUp}
              onOpen={(el) => open(item.id, el)}
            />
          );
        })}

      {marquee && (
        <div
          className="marquee"
          style={{ left: marquee.x, top: marquee.y, width: marquee.w, height: marquee.h }}
        />
      )}
    </div>
  );
}
