import { classify, cols, goal, initialWalls, rows, shortestPath, start } from "@/lib/labs";

const walls = new Set(initialWalls);
const middle = (cell: number) => [cell % cols * 40 + 20, Math.floor(cell / cols) * 40 + 20];

export function RoutePlot({ obstacles = walls }: { obstacles?: Set<number> }) {
  const path = shortestPath(obstacles);
  return (
    <>
      {[...obstacles].map(cell => {
        const [x,y] = middle(cell);
        return <rect key={cell} x={x-18} y={y-18} width="36" height="36" rx="5" fill="#4e476f" />;
      })}
      <polyline points={path.map(middle).join(" ")} strokeWidth="6" strokeLinejoin="round" />
      {path.map(cell => <circle key={cell} cx={middle(cell)[0]} cy={middle(cell)[1]} r="5" fill="white" strokeWidth="3"/>)}
      {[start, goal].map(cell => {
        const [x,y] = middle(cell);
        return <circle key={cell} cx={x} cy={y} r="14" fill={cell === start ? "#178758" : "#ed501a"} stroke="white" strokeWidth="4"/>;
      })}
    </>
  );
}

export function RouteEditor({ obstacles, toggle }: { obstacles: Set<number>; toggle: (cell: number) => void }) {
  return (
    <div className="plot route relative">
      <svg viewBox="0 0 600 320" fill="none" stroke="currentColor" aria-hidden="true">
        <RoutePlot obstacles={obstacles}/>
      </svg>
      <div className="absolute inset-0 grid" style={{gridTemplateColumns: "repeat(" + cols + ", 1fr)"}}>
        {Array.from({length: rows * cols}, (_, cell) => (
          <button key={cell} disabled={cell === start || cell === goal}
            aria-label={cell === start ? "Start" : cell === goal ? "Goal" :
              "Block row " + (Math.floor(cell / cols)+1) + ", column " + (cell % cols+1)}
            aria-pressed={obstacles.has(cell)} onClick={() => toggle(cell)} />
        ))}
      </div>
    </div>
  );
}

export function StereoPlot({ baseline = 120, disparity = 36 }) {
  // Schematic with separate scales for horizontal separation and depth.
  const half = 55 + baseline * .62;
  const top = 226 - 185 * (baseline / (baseline + 1.5 * disparity));
  return (
    <g strokeWidth="3">
      <path d={`M${300-half} 238L300 ${top}L${300+half} 238Z`} fill="currentColor" fillOpacity=".1"/>
      <path d={`M300 ${top}V238`} strokeDasharray="6 6"/>
      <circle cx="300" cy={top} r="11" fill="#ff6827" stroke="white"/>
      {[-1,1].map(sign => (
        <g key={sign} transform={`translate(${300+sign*half} 238)`} fill="currentColor">
          <rect x="-32" y="-16" width="64" height="38" rx="6"/>
          <rect x="-15" y="-24" width="30" height="12"/>
          <circle r="11" fill="white"/>
        </g>
      ))}
      <text x="300" y="285">{baseline} mm</text>
    </g>
  );
}

export function NeighborsPlot({ x = 305, y = 154, k = 7 }) {
  const { sorted } = classify(x,y,k);
  return (
    <>
      {sorted.slice(0,k).map((p,i) =>
        <line key={i} x1={x} y1={y} x2={p.x} y2={p.y} stroke="#383329" strokeWidth="2" strokeDasharray="6 4"/>)}
      {sorted.map((p,i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`} stroke="white" strokeWidth="2">
          {i < k && <circle r="14" stroke="#383329"/>}
          {p.circle ? <circle r="8" fill="#d95014"/> : <rect x="-8" y="-8" width="16" height="16" rx="2" fill="#2765b2"/>}
        </g>
      ))}
      <path transform={`translate(${x} ${y})`} d="M0 -14L14 0L0 14L-14 0Z" fill="#202120" stroke="white" strokeWidth="3"/>
    </>
  );
}
