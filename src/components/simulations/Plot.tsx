import { NeighborsPlot, RoutePlot, StereoPlot } from "./LabPlots";
import type { Simulation } from "@/data/projects";
import { amSample, constellation, uartFrame } from "@/lib/signals";

type PlotProps = {
  kind: Simulation;
  baseline?: number;
  disparity?: number;
  x?: number;
  y?: number;
  k?: number;
  depth?: number;
  carrier?: number;
  byte?: number;
  points?: ReturnType<typeof constellation>;
  detailed?: boolean;
};

function wave(depth: number, carrier: number) {
  const samples = Array.from({ length: 1601 }, (_, i) => amSample(i / 640 - .25, depth, carrier));
  const curve = (key: "envelope" | "signal", sign = 1) =>
    samples.map((p,i) => (36 + i * .33).toFixed(2) + "," + (160 - sign * p[key] * 54).toFixed(2)).join(" ");
  return (
    <>
      <polyline points={curve("signal")} strokeWidth="2.6"/>
      {[1,-1].map(sign => <polyline key={sign} points={curve("envelope",sign)} strokeDasharray="6 5" strokeWidth="2"/>)}
    </>
  );
}

function frame(byte: number) {
  const bits = uartFrame(byte);
  return (
    <>
      <path d={"M30 108H60" + bits.map((bit,i) => "V" + (bit ? 108 : 210) + "H" + (108+i*48)).join("") + "H570"} strokeWidth="4" strokeLinejoin="round"/>
      {bits.map((bit,i) => (
        <g key={i}>
          <path strokeDasharray="4 6" opacity=".45" d={`M${60+i*48} 87v144`}/>
          <text x={84+i*48} y="75">{bit}</text>
          <text x={84+i*48} y="254" fontSize="16">{i === 0 ? "ST" : i === 9 ? "SP" : "D"+(i-1)}</text>
        </g>
      ))}
    </>
  );
}

function scatter(points: ReturnType<typeof constellation>, detailed: boolean) {
  const scale = detailed ? 140 / Math.max(1.45, ...points.flatMap(p => [Math.abs(p.rx),Math.abs(p.ry)])) : 107;
  return (
    <g transform="translate(300 160)">
      <path d="M-190 0H190M0 -140V140" opacity=".5" strokeWidth="2"/>
      <text x="205" y="7">I</text><text x="15" y="-125">Q</text>
      {points.map(({rx,ry,error},i) => (
        <circle key={i} cx={(rx*scale).toFixed(3)} cy={(-ry*scale).toFixed(3)} r={detailed ? 2.7 : 3.9}
          fill={error ? "#e84716" : "currentColor"} stroke="none" opacity=".75"/>
      ))}
      {[-1,1].flatMap(x => [-1,1].map(y =>
        <path key={x+","+y} transform={`translate(${x*scale*Math.SQRT1_2} ${y*scale*Math.SQRT1_2})`} d="M-7 0H7M0 -7V7" stroke="#16231e" strokeWidth="3"/>
      ))}
    </g>
  );
}

export default function Plot({ kind, depth = 76, carrier = 12, byte = 77, points, baseline, disparity, x, y, k, detailed = false }: PlotProps) {
  return (
    <div className={"plot " + kind}>
      <svg viewBox="0 0 600 320" fill="none" stroke="currentColor" aria-hidden="true">
        {kind === "route" && <RoutePlot />}
        {kind === "stereo" && <StereoPlot baseline={baseline} disparity={disparity}/>}
        {kind === "knn" && <NeighborsPlot x={x} y={y} k={k}/>}
        {kind === "am" && wave(depth, carrier)}
        {kind === "uart" && frame(byte)}
        {kind === "qpsk" && scatter(points ?? constellation(13), detailed)}
      </svg>
    </div>
  );
}
