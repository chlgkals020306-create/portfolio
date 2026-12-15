/**
 * 바탕화면 그리드 계산.
 * 셀 좌표: col 0 = 가장 오른쪽 열, row 0 = 가장 위 행 (macOS 처럼 오른쪽 위부터 채움)
 */

export const DESKTOP_PADDING = { top: 14, right: 14, bottom: 110, left: 14 };

export function gridDims(width, height, cellW, cellH) {
  const usableW = width - DESKTOP_PADDING.left - DESKTOP_PADDING.right;
  const usableH = height - DESKTOP_PADDING.top - DESKTOP_PADDING.bottom;
  return {
    cols: Math.max(1, Math.floor(usableW / cellW)),
    rows: Math.max(1, Math.floor(usableH / cellH)),
  };
}

export function cellToPx({ col, row }, width, cellW, cellH) {
  return {
    x: width - DESKTOP_PADDING.right - (col + 1) * cellW,
    y: DESKTOP_PADDING.top + row * cellH,
  };
}

export function pxToCell(x, y, width, cellW, cellH, dims) {
  // 아이콘 중심점 기준으로 가장 가까운 셀
  const col = Math.round((width - DESKTOP_PADDING.right - cellW - x) / cellW);
  const row = Math.round((y - DESKTOP_PADDING.top) / cellH);
  return {
    col: clamp(col, 0, dims.cols - 1),
    row: clamp(row, 0, dims.rows - 1),
  };
}

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const key = (c) => `${c.col}:${c.row}`;

/** 비어 있는 가장 가까운 셀 찾기 (거리순 탐색) */
export function nearestFree(target, occupied, dims) {
  if (!occupied.has(key(target))) return target;
  let best = null;
  let bestD = Infinity;
  for (let col = 0; col < dims.cols; col++) {
    for (let row = 0; row < dims.rows; row++) {
      const c = { col, row };
      if (occupied.has(key(c))) continue;
      const d = (col - target.col) ** 2 + (row - target.row) ** 2;
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
  }
  return best ?? target;
}

/**
 * 저장된 위치 → 실제 셀.
 *  - { order: n } 형태(정렬 직후)는 column-major 로 배치
 *  - 화면이 작아져 범위를 벗어난 셀, 겹친 셀은 가까운 빈 셀로 이동
 */
export function resolvePositions(ids, positions, dims) {
  const occupied = new Set();
  const result = {};
  const pending = [];

  ids.forEach((id) => {
    const p = positions[id];
    if (p && Number.isInteger(p.col) && p.col < dims.cols && p.row < dims.rows) {
      const cell = nearestFree({ col: p.col, row: p.row }, occupied, dims);
      occupied.add(key(cell));
      result[id] = cell;
    } else {
      pending.push(id);
    }
  });

  pending
    .sort((a, b) => (positions[a]?.order ?? 999) - (positions[b]?.order ?? 999))
    .forEach((id) => {
      const order = positions[id]?.order;
      const target = Number.isInteger(order)
        ? { col: Math.floor(order / dims.rows), row: order % dims.rows }
        : { col: 0, row: 0 };
      target.col = Math.min(target.col, dims.cols - 1);
      const cell = nearestFree(target, occupied, dims);
      occupied.add(key(cell));
      result[id] = cell;
    });

  return result;
}
