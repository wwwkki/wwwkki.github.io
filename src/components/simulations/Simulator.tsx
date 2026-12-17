"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { constellation, uartFrame } from "@/lib/signals";
import { classify, initialWalls, shortestPath, stereoDepth } from "@/lib/labs";
import { RouteEditor } from "./LabPlots";
import Plot from "./Plot";

function Slider({ label, unit, value, min, max, step = 1, change }: {
  label: string; unit: string; value: number; min: number; max: number; step?: number; change: (v: number) => void;
}) {
  return (
    <label>
      <span>{label} <b>{value}{unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-label={label}
        aria-valuetext={value + unit} onChange={e => change(e.target.valueAsNumber)} />
    </label>
  );
}

function AmLab() {
  const [depth, setDepth] = useState(76);
  const [carrier, setCarrier] = useState(12);
  return (
    <>
      <Plot kind="am" depth={depth} carrier={carrier}/>
      <div className="controls">
        <Slider label="Modulation depth" unit="%" value={depth} min={0} max={130} change={setDepth}/>
        <Slider label="Carrier frequency" unit=" kHz" value={carrier} min={4} max={20} change={setCarrier}/>
      </div>
      <output>{depth > 100 ? "Overmodulated" : depth === 0 ? "Unmodulated carrier" : "Standard AM"} · 2.5 ms window · Peak amplitude {(1+depth/100).toFixed(2)} V</output>
    </>
  );
}

function UartLab() {
  const [byte, setByte] = useState(77);
  const [baud, setBaud] = useState(9600);
  return (
    <>
      <Plot kind="uart" byte={byte}/>
      <div className="controls">
        <Slider label="Byte (decimal)" unit="" min={0} max={255} value={byte} change={setByte}/>
        <label>Baud rate
          <select value={baud} onChange={e => setBaud(Number(e.target.value))}>
            {[1200,4800,9600,19200,57600,115200].map(rate => <option key={rate} value={rate}>{rate} baud</option>)}
          </select>
        </label>
      </div>
      <output>0x{byte.toString(16).toUpperCase().padStart(2,"0")} · Frame {uartFrame(byte).join("")} · {(1e7/baud).toFixed(2)} µs per frame</output>
    </>
  );
}

function QpskLab() {
  const [snr, setSnr] = useState(8);
  const points = constellation(snr);
  const errors = points.filter(p => p.error).length;
  return (
    <>
      <Plot kind="qpsk" points={points} detailed />
      <div className="controls">
        <Slider label="Symbol SNR (Es/N0)" unit=" dB" min={-5} max={20} value={snr} change={setSnr}/>
        <p>Black crosses mark ideal symbols. Orange dots indicate errors. Axes scale to fit.</p>
      </div>
      <output>{errors} / {points.length} symbol errors · SER {(100*errors/points.length).toFixed(2)}%</output>
    </>
  );
}

function RouteLab() {
  const [walls, setWalls] = useState(() => new Set(initialWalls));
  const path = shortestPath(walls);
  function toggle(cell: number) {
    setWalls(previous => {
      const next = new Set(previous);
      if (next.has(cell)) next.delete(cell);
      else next.add(cell);
      return next;
    });
  }
  return (
    <>
      <RouteEditor obstacles={walls} toggle={toggle}/>
      <div className="controls">
        <p>Toggle obstacles to connect the green start and orange goal.</p>
        <button className="action secondary" onClick={() => setWalls(new Set())}>Clear obstacles</button>
      </div>
      <output>{path.length ? (path.length - 1) + " steps" : "No route"} · {walls.size} {walls.size === 1 ? "obstacle" : "obstacles"}</output>
    </>
  );
}

function StereoLab() {
  const [baseline, setBaseline] = useState(120);
  const [disparity, setDisparity] = useState(36);
  return (
    <>
      <Plot kind="stereo" baseline={baseline} disparity={disparity}/>
      <div className="controls">
        <Slider label="Camera spacing" unit=" mm" value={baseline} min={30} max={240} change={setBaseline}/>
        <Slider label="Disparity" unit=" px" value={disparity} min={2} max={120} change={setDisparity}/>
      </div>
      <output>Depth {stereoDepth(baseline, disparity).toFixed(2)} m · Schematic, not to scale</output>
    </>
  );
}

function KnnLab() {
  const [x, setX] = useState(305);
  const [y, setY] = useState(154);
  const [k, setK] = useState(7);
  const { votes } = classify(x,y,k);
  return (
    <>
      <Plot kind="knn" x={x} y={y} k={k}/>
      <div className="controls">
        <Slider label="Sample X" unit="" value={x} min={20} max={580} change={setX}/>
        <Slider label="Sample Y" unit="" value={y} min={20} max={300} change={setY}/>
        <Slider label="Neighbors" unit="" value={k} min={1} max={15} step={2} change={setK}/>
        <p>The black diamond is the query. Outlined samples vote on its class.</p>
      </div>
      <output>Prediction: {votes > k/2 ? "Circle" : "Square"} · Circle votes: {votes} · Square votes: {k-votes}</output>
    </>
  );
}

const labs = { am: AmLab, uart: UartLab, qpsk: QpskLab, route: RouteLab, stereo: StereoLab, knn: KnnLab };

export default function Simulator({kind}: {kind: keyof typeof labs}) {
  const [reset, setReset] = useState(0);
  const Lab = labs[kind];
  return (
    <section className="simulator" aria-label="Interactive simulation">
      <div className="flex items-center justify-between mb-4">
        <span className="mono">Browser simulation</span>
        <button onClick={() => setReset(n => n + 1)} className="flex items-center gap-2 text-sm">
          <RotateCcw size={15}/> Reset
        </button>
      </div>
      <Lab key={reset}/>
    </section>
  );
}
