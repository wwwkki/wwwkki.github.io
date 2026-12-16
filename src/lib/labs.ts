export const cols = 15;
export const rows = 8;
export const start = cols * 5 + 1;
export const goal = cols * 2 - 2;
export const initialWalls = [4,19,34,49,64,79,94, 38,53,68,83,98,113, 11,26,41,56,71,86];

export function shortestPath(walls: Set<number>) {
  const queue = [start];
  const parent = new Map([[start, -1]]);
  for (let i = 0; i < queue.length; i++) {
    const cell = queue[i];
    if (cell === goal) break;
    const neighbors = [cell - cols, cell + cols];
    if (cell % cols !== 0) neighbors.push(cell - 1);
    if (cell % cols !== cols - 1) neighbors.push(cell + 1);
    for (const next of neighbors) {
      if (next < 0 || next >= cols * rows || walls.has(next) || parent.has(next)) continue;
      queue.push(next);
      parent.set(next, cell);
    }
  }
  const path: number[] = [];
  if (parent.has(goal)) {
    for (let cell = goal; cell !== -1; cell = parent.get(cell)!) path.push(cell);
  }
  return path.reverse();
}

export function stereoDepth(baselineMm: number, disparity: number) {
  return 600 * baselineMm / (1000 * disparity);
}

const samples = Array.from({ length: 56 }, (_, i) => {
  const angle = i * 2.4;
  const radius = 115 * Math.sqrt((i % 28 + 1) / 28);
  const circle = i < 28;
  return {
    x: Math.round((circle ? 206 : 394) + 1.45 * radius * Math.cos(angle)),
    y: Math.round((circle ? 176 : 144) + radius * Math.sin(angle)),
    circle,
  };
});

export function classify(x: number, y: number, k: number) {
  const distance = (p: typeof samples[number]) => (p.x - x) ** 2 + (p.y - y) ** 2;
  const sorted = [...samples].sort((a, b) => distance(a) - distance(b));
  const votes = sorted.slice(0, k).filter(p => p.circle).length;
  return { sorted, votes };
}
