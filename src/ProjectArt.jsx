import { useId } from 'react'

const sequence = (length, render) => Array.from({ length }, (_, index) => render(index))

// A shared set of materials keeps all five illustrations in the same lighting.
function Materials({ name }) {
  return (
    <defs>
      <radialGradient id={name('back')} r=".69">
        <stop stopColor="#323234" />
        <stop offset=".62" stopColor="#151516" />
        <stop offset="1" stopColor="#0c0c0d" />
      </radialGradient>
      <radialGradient id={name('glow')}>
        <stop stopColor="white" stopOpacity=".76" />
        <stop offset=".32" stopColor="white" stopOpacity=".26" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={name('sphere')} cx=".27" cy=".13" r=".9">
        <stop stopColor="#888889" />
        <stop offset=".27" stopColor="#434346" />
        <stop offset=".79" stopColor="#0b0b0c" />
        <stop offset=".94" stopColor="#151518" />
        <stop offset="1" stopColor="#545459" />
      </radialGradient>
      <linearGradient id={name('silver')} x2=".67" y2="1">
        <stop stopColor="#aaa" />
        <stop offset=".17" stopColor="#fff" />
        <stop offset=".44" stopColor="#dbdbdd" />
        <stop offset=".8" stopColor="#929296" />
        <stop offset="1" stopColor="#f7f7f7" />
      </linearGradient>
      <linearGradient id={name('rim')} x2=".86" y2="1">
        <stop stopColor="#747478" />
        <stop offset=".15" stopColor="#fff" />
        <stop offset=".28" stopColor="#828287" />
        <stop offset=".49" stopColor="#29292b" />
        <stop offset=".71" stopColor="#a1a1a3" />
        <stop offset=".83" stopColor="white" />
        <stop offset="1" stopColor="#39393b" />
      </linearGradient>
      <linearGradient id={name('glass')} x2=".44" y2="1">
        <stop stopColor="#737375" />
        <stop offset=".38" stopColor="#303032" />
        <stop offset=".78" stopColor="#101012" />
        <stop offset="1" stopColor="#1c1c1e" />
      </linearGradient>
      <linearGradient id={name('signal')}>
        <stop stopColor="white" stopOpacity="0" />
        <stop offset=".28" stopColor="white" stopOpacity=".94" />
        <stop offset=".72" stopColor="white" stopOpacity=".94" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </linearGradient>
      <pattern id={name('dots')} width="16" height="16" patternUnits="userSpaceOnUse">
        <circle r=".88" cx="8" cy="8" fill="#fff" fillOpacity=".16" />
      </pattern>
    </defs>
  )
}

function Beacon({ x, y, paint, size = 3 }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={size * 7} fill={paint('glow')} />
      <circle r={size} fill="#fff" />
    </g>
  )
}

function Call({ paint }) {
  const handset = 'M-44-27Q-46-39-34-42L-22-43Q-15-44-13-36L-9-21Q-7-16-13-12L-20-7Q-10 12 9 20L15 12Q19 6 25 9L39 14Q46 16 44 23L42 34Q40 45 27 43C-7 39-39 8-44-27Z'
  return (
    <g fill="none">
      <g stroke={paint('signal')}>
        {sequence(21, i => {
          const t = i - 10
          return (
            <path key={i} opacity={i === 10 ? 1 : .32}
              d={`M-340 ${t} C-226 ${-64 - 5 * t} -252 ${152 - 8 * t} -171 ${t}
                  S-97 ${-25 + 8 * t} 0 0 S102 ${130 - 8 * t} 171 ${-t}
                  S240 ${56 + 9 * t} 340 ${-t}`} />
          )
        })}
      </g>
      <circle r="127" stroke="#fff" strokeOpacity=".13" />
      <circle r="111" stroke="#ddd" strokeDasharray="1 7.11" strokeWidth="6" opacity=".52" />
      <circle r="98" stroke={paint('rim')} />
      <circle r="84" fill={paint('glass')} stroke={paint('rim')} strokeWidth="3" />
      <circle r="79" stroke="#fff" strokeOpacity=".19" />
      <path d={handset} fill="#545457" transform="translate(0 4)" />
      <path d={handset} fill={paint('silver')} stroke="#fff" strokeWidth="1.2" />
      <path d="M9-23Q22-20 24-8M9-39Q36-35 40-8" stroke={paint('silver')} strokeWidth="5" strokeLinecap="round" />
      <Beacon x="-70" y="-69" paint={paint} />
      <Beacon x="108" y="67" paint={paint} />
    </g>
  )
}

function Lens({ x, y, paint }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="14.2" stroke={paint('rim')} strokeWidth="2" fill="#111" />
      <circle r="9" fill={paint('glass')} />
      <circle r="6" fill="#080808" stroke="#888" strokeWidth=".8" />
      <ellipse cx="-2.3" cy="-2.8" rx="2.8" ry="2.3" fill="#bbb" />
    </g>
  )
}

function Mobile({ paint, name }) {
  return (
    <g>
      <g fill="none" stroke="#fff" transform="rotate(-14)">
        <ellipse rx="234" ry="73" opacity=".25" />
        <ellipse rx="262" ry="89" opacity=".5" strokeDasharray="1 7" />
        <Beacon x="205" y="-35" paint={paint} />
        <Beacon x="-223" y="22" paint={paint} />
      </g>
      <g transform="translate(-62 0) rotate(-12)">
        <rect x="-63" y="-115" width="126" height="236" rx="23" fill={paint('rim')} />
        <rect x="-61" y="-118" width="121" height="235" rx="21" stroke="#eee" fill={paint('glass')} />
        <rect x="-54" y="-111" width="68" height="71" rx="16" fill={paint('glass')} stroke={paint('rim')} />
        <Lens x="-36" y="-93" paint={paint} />
        <Lens x="-36" y="-59" paint={paint} />
        <Lens x="-6" y="-76" paint={paint} />
        <circle cx="-6" cy="-99" r="5.7" fill={paint('silver')} />
        <circle cx="-6" cy="-53" r="5.7" fill="#151515" />
        <path d="M-63-37v22m0 9v23" stroke="#aaa" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(54 -1) rotate(12)">
        <rect x="-63" y="-115" width="126" height="237" rx="24" fill={paint('rim')} />
        <rect x="-60" y="-118" width="122" height="236" rx="22" stroke={paint('silver')} strokeWidth="2" fill="#080808" />
        <clipPath id={name('screen')}>
          <rect x="-55" y="-113" width="112" height="226" rx="17" />
        </clipPath>
        <g clipPath={paint('screen')}>
          <rect x="-56" y="-113" width="113" height="226" fill={paint('glass')} />
          <circle cx="-51" cy="-63" r="115" fill={paint('glow')} opacity=".56" />
          {sequence(26, i => (
            <ellipse key={i} cx={21 + i * .4} cy={11 + i * .8} rx={33 + i * 1.35} ry="116"
              transform={`rotate(${24 + i * 2.1})`} fill="none" stroke={paint('silver')} strokeWidth="1.15" opacity={.88 - i * .023} />
          ))}
        </g>
        <rect x="-17" y="-107" width="36" height="9" rx="4.5" fill="#080808" />
        <path d="M-63-43v20m0 8V7M63-26V7" stroke="#aaa" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  )
}

function Travel({ paint }) {
  return (
    <g fill="none">
      <g transform="translate(-24 3) rotate(-18)">
        <circle r="124" stroke="white" strokeOpacity=".28" strokeDasharray="1 5" />
        <circle r="107" fill={paint('sphere')} stroke={paint('silver')} strokeWidth="2" />
        <g stroke="#eee" opacity=".52">
          {sequence(6, i => <ellipse key={i} rx={107 * Math.sin((i + 1) * Math.PI / 14)} ry="107" />)}
          <path d="M0-107V107" />
          {sequence(11, i => {
            const angle = (i - 5) * Math.PI / 12
            const y = Math.sin(angle) * 107
            const x = Math.cos(angle) * 107
            return <path key={i} d={`M${-x} ${y}q${x} ${.22 * x} ${2 * x} 0`} />
          })}
        </g>
      </g>
      <path d="M-124-34 C-300 25-241 141 53 34 S231-97 87-72" stroke="#ccc" strokeOpacity=".56" />
      <path d="M-143-33 C-299 31-254 155 56 40 S255-109 101-76" stroke="#fff" strokeOpacity=".25" />
      <path d="M-79-11 C-39 91 20 69 130-13" stroke="white" strokeDasharray="5 7" strokeWidth="2" />
      <g transform="translate(-79 -11)">
        <ellipse rx="17" ry="5" stroke="white" strokeOpacity=".8" />
        <path d="M0 0C-7-10-26-28-26-44a26 26 0 0 1 52 0C26-28 7-10 0 0ZM-10-44a10 10 0 1 0 20 0a10 10 0 1 0-20 0Z"
          fill={paint('silver')} fillRule="evenodd" stroke="white" />
      </g>
      <g transform="translate(137 -20) rotate(50)">
        <path d="M0-55Q8-54 8-36L8-13L52 14V21L7 9L5 34L18 45V49L0 45L-18 49V45L-5 34L-7 9L-52 21V14L-8-13L-8-36Q-8-54 0-55Z"
          stroke="#111" strokeWidth="2" fill={paint('silver')} />
        <path d="M0-53V44" stroke="white" strokeWidth="2" />
      </g>
      <Beacon x="-169" y="79" paint={paint} />
      <Beacon x="73" y="-42" paint={paint} />
    </g>
  )
}

function Speech({ paint }) {
  const amplitudes = [3, 9, 6, 18, 36, 25, 12, 22, 48, 32, 17, 9, 14, 27, 12, 6, 3]
  return (
    <g>
      <g fill="none" stroke={paint('signal')}>
        <path d="M-310 0H310" opacity=".5" strokeDasharray="2 6" />
        <path d="M-286-105H286M-286 105H286" opacity=".22" />
        <circle cx="-133" r="93" opacity=".35" strokeDasharray="1 6" />
      </g>
      <g transform="translate(-133)">
        <rect x="-7" y="61" width="14" height="37" fill={paint('silver')} />
        <rect x="-46" y="91" width="92" height="13" rx="6.5" fill={paint('silver')} />
        <path d="M-57-8V8a57 57 0 0 0 114 0V-8" fill="none" stroke={paint('silver')} strokeWidth="8" strokeLinecap="round" />
        <rect x="-41" y="-103" rx="41" width="82" height="153" fill={paint('glass')} stroke={paint('rim')} strokeWidth="3" />
        <rect x="-37" y="-99" rx="37" width="74" height="145" fill={paint('silver')} />
        <g stroke="#2e2e31" strokeWidth="5.4" strokeLinecap="round">
          {sequence(7, i => <path key={i} d={`M-36 ${-70 + 12 * i}h19m34 0h19`} />)}
        </g>
        <circle cy="24" r="5" fill="#363638" />
      </g>
      <g transform="translate(139 -4)">
        <rect x="-64" y="-78" rx="12" width="131" height="169" fill={paint('glass')} stroke={paint('rim')} transform="rotate(11)" />
        <path d="M-63-72Q-63-84-51-84H27L63-48V73Q63 85 51 85H-51Q-63 85-63 73Z" fill={paint('silver')} stroke="#fafafa" strokeWidth="2" />
        <path d="M27-84V-58Q27-48 37-48H63" fill={paint('glass')} />
        <g stroke="#29292b" strokeWidth="6" strokeLinecap="round">
          <path d="M-41-50h38M-41-25h74M-41-9h84M-41 7h61M-41 32h84M-41 48h47" />
        </g>
      </g>
      <ellipse rx="82" ry="49" fill={paint('glow')} opacity=".28" />
      <g fill={paint('silver')}>
        {amplitudes.map((n, i) => <rect key={i} x={i * 7 - 58} y={-n} width="4" height={2 * n} rx="2" />)}
      </g>
    </g>
  )
}

function Vegetable({ paint }) {
  const levels = [-60, -28, -42, -5, 17, 1, 27, 50, 34, 69, 96]
  return (
    <g>
      <g fill="none" stroke={paint('signal')} strokeOpacity=".31">
        <path d="M-298 96H298M-298 48H298M-298 0H298M-298-48H298M-298-96H298" />
      </g>
      <g opacity=".75">
        {levels.map((n, i) => (
          <rect key={i} x={i * 44 - 233} y={15 - n} width="26" height={81 + n} rx="3" fill={paint('glass')} stroke={paint('rim')} />
        ))}
      </g>
      <polyline points={levels.map((n, i) => `${i * 44 - 220},${-n}`).join(' ')} stroke={paint('silver')} strokeWidth="2" fill="none" />
      {levels.map((n, i) => Math.abs(i - 5) > 1 && <Beacon key={i} x={i * 44 - 220} y={-n} size={3.3} paint={paint} />)}
      <ellipse cy="97" rx="136" ry="18" fill="#0c0c0e" opacity=".57" />
      <g transform="translate(-18 17) rotate(-11)">
        <path d="M0-68C-61-95-121-51-100 21C-88 66-49 91 0 82C49 91 88 66 100 21C121-51 61-95 0-68Z"
          fill={paint('sphere')} stroke={paint('silver')} strokeWidth="2" />
        <g stroke={paint('silver')} fill="none" strokeOpacity=".48">
          {[-1, 1].map(side => (
            <g key={side} transform={`scale(${side} 1)`}>
              {sequence(5, i => <path key={i} d={`M2-60C${29 + i * 28}-86 ${31 + i * 25} 80 0 82`} />)}
            </g>
          ))}
          <path d="M-93-47C-72 4 72 4 93-47M-103-23C-76 32 76 32 103-23M-103 1C-78 54 78 54 103 1M-97 31C-58 72 58 72 97 31M-79 58C-51 81 51 81 79 58" />
        </g>
        <path d="M1-61Q-16-86-6-120L6-119Q-1-88 9-63" fill={paint('silver')} stroke="#161616" />
        <path d="M0-64Q-27-93-62-90Q-36-85-31-68Q-60-74-83-52Q-54-61-33-53Q-43-47-46-30Q-22-51-13-50Q-7-29 5-21Q3-44 12-51Q38-52 57-28Q52-50 34-59Q60-65 82-56Q65-78 29-71Q35-87 54-96Q20-95 0-64Z"
          stroke="#262628" strokeWidth="1.5" fill={paint('silver')} />
      </g>
    </g>
  )
}

const subjects = { call: Call, mobile: Mobile, travel: Travel, speech: Speech, vegetable: Vegetable }

export default function ProjectArt({ id }) {
  // The same project can be mounted in a card and an open dialog at once.
  const prefix = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const name = key => `project-${prefix}-${key}`
  const paint = key => `url(#${name(key)})`
  const Subject = subjects[id]

  return (
    <svg aria-hidden="true" focusable="false" width="100%" height="100%"
      viewBox="-336 -160 672 320" preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <Materials name={name} />
      <rect x="-336" y="-160" width="672" height="320" fill={paint('back')} />
      <rect x="-336" y="-160" width="672" height="320" fill={paint('dots')} />
      <path d="M-265-104h12m-6-6v12M253 104h12m-6-6v12M-265 104h12m-6-6v12M253-104h12m-6-6v12"
        stroke="#fff" strokeOpacity=".48" />
      <Subject name={name} paint={paint} />
    </svg>
  )
}
