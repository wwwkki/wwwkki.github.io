import { AudioLines } from "lucide-react";

// Components share board coordinates. Offsets between layers give the PCB depth.
const pins = Array.from({ length: 16 }, (_, i) => 122 + 13 * i);
const traces = Array.from({ length: 8 }, (_, i) => i * 7);

export default function Board() {
  return (
    <div className="board" aria-hidden="true">
      <svg viewBox="0 0 550 408" fill="none">
        <defs>
          <linearGradient id="pcb" x2=".9" y2="1">
            <stop stopColor="#ff7737"/><stop offset=".45" stopColor="#f94b19"/><stop offset="1" stopColor="#cf2b06"/>
          </linearGradient>
          <linearGradient id="chip" x2=".4" y2="1">
            <stop stopColor="#555453"/><stop offset=".5" stopColor="#29292b"/><stop offset="1" stopColor="#141517"/>
          </linearGradient>
          <linearGradient id="steel">
            <stop stopColor="#8f8e89"/><stop offset=".17" stopColor="white"/><stop offset=".5" stopColor="#b2b2b0"/><stop offset=".88" stopColor="#eee"/><stop offset="1" stopColor="#84827e"/>
          </linearGradient>
          <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="15"/></filter>
          <g id="pad">
            <rect width="16" height="16" x="-8" y="-8" rx="3" fill="#e59034"/>
            <circle r="6.7" fill="#ffdc84"/><circle r="4" fill="#58280f"/><circle cy="1" r="3" fill="#221b14"/>
          </g>
          <g id="cap">
            <rect x="-1" y="2" width="21" height="10" rx="2" fill="#9b290f"/>
            <rect width="20" height="9" rx="1" fill="url(#steel)"/>
            <rect x="4" width="12" height="9" fill="#302e2b"/>
          </g>
          <g id="screw">
            <circle r="13" stroke="white"/><circle r="10.5" fill="#ffd982"/>
            <circle r="7" fill="#781b0c"/><circle cy="2" r="5.5" fill="#fff9ee"/>
          </g>
        </defs>
        <g transform="translate(12 20) scale(.9) matrix(1.03 -.41 .81 .7 -113 193)">
          <rect x="82" y="77" width="357" height="215" rx="21" fill="#55290f" opacity=".26" filter="url(#blur)"/>
          {[14,11,8,5,2,0].map(y => (
            <rect key={y} x={70-y*.65} y={50+y*.8} width="365" height="225" rx="19"
              fill={y===0 ? "url(#pcb)" : y===8 ? "#cc4212" : "#8c240c"} />
          ))}
          <rect x="74" y="54" width="357" height="217" rx="16" stroke="#ffb17a"/>
          {[71,254].map(y => (
            <g key={y}>
              {[91,414].map(x => <use key={x} href="#screw" x={x} y={y}/>)}
              {pins.map((x,i) => <use key={i} href="#pad" x={x+i*5} y={y}/>)}
            </g>
          ))}
          <g stroke="#ffbb76" opacity=".83" strokeWidth="1.5">
            {traces.map(d => (
              <g key={d}>
                <path d={`M${217+d} 124 v-${10+d*.4} l-16 -16 V80 M${245+d} 201 v${12+d*.4} l13 13 V246`}/>
                <path d={`M209 ${146+d} h-${20+d*.42} l-32 32 v20 l-24 24 H83 M300 ${135+d} h${14+d*.6} l37 -37 H423`}/>
                <path d={`M300 ${174+d*.7} h18 l32 32 H420`}/>
              </g>
            ))}
          </g>
          {Array.from({length:10}, (_,i) => (
            <g key={i} fill="url(#steel)" stroke="#9a9993" strokeWidth=".6">
              <rect x={211+i*9} y="105" width="5" height="112"/>
              <rect y={119+i*9} x="194" width="116" height="5" fill="#deded5"/>
            </g>
          ))}
          <rect x="200" y="116" width="99" height="96" rx="5" fill="#101012"/>
          <rect x="205" y="109" width="99" height="96" rx="5" fill="url(#chip)" stroke="#666"/>
          <circle cx="215" cy="119" r="3" fill="#19191a"/>
          <AudioLines x="234" y="126" size={41} stroke="#fff" strokeWidth={2}/>
          <g fontFamily="monospace" fill="#fff" fontWeight="bold" fontSize="13">
            <text x="231" y="184" letterSpacing="2">MCU</text>
            <text x="99" y="99">TX</text><text x="98" y="231">RX</text>
            <text x="328" y="235" letterSpacing="1">W.K / 01</text>
            <text x="373" y="150">3V3</text>
          </g>
          {[0,1,2,3].map(i => (
            <g key={i}>
              <use href="#cap" x="139" y={101+14*i}/>
              <use href="#cap" x="329" y={95+14*i}/>
              <use href="#cap" x={168+i*27} y="225"/>
              <use href="#cap" x="385" y={157+14*i}/>
            </g>
          ))}
          <rect x="338" y="169" width="39" height="38" rx="5" fill="#282525"/>
          <rect x="341" y="164" width="39" height="37" rx="5" fill="url(#steel)"/>
          <circle cx="360" cy="183" r="13" fill="#121315"/>
          <circle cx="362" cy="180" r="11" fill="url(#chip)"/>
          <rect x="160" y="167" width="21" height="42" rx="10" fill="#701f09"/>
          <rect x="163" y="163" width="21" height="42" rx="10" fill="url(#steel)"/>
          <path d="M55 136 L75 115 H128 V187 L108 209 H55Z" fill="#494949"/>
          <rect x="74" y="115" width="54" height="72" rx="4" fill="url(#steel)"/>
          <path d="M81 121h8v11h-8z M81 170h8v11h-8z" fill="#525252"/>
          <path d="M55 136 L74 115 V187 L55 209Z" fill="#222" stroke="#bcbdbb" strokeWidth="4" strokeLinejoin="round"/>
          <path d="M65 137 V185" stroke="#9d9d98" strokeWidth="4"/>
        </g>
      </svg>
    </div>
  );
}
