/**
 * Original artwork drawn in code (SVG) for the Designs gallery.
 * No stock imagery or third-party assets.
 */
import type { JSX } from 'react'

const SERIF = "'Fraunces Variable', Georgia, serif"
const SANS = "'Inter Tight Variable', system-ui, sans-serif"
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace"
const GUJ = "'Noto Serif Gujarati Variable', serif"

const Monsoon = () => (
  <>
    <rect width="1600" height="1000" fill="#1f4d3a" />
    {Array.from({ length: 26 }, (_, i) => (
      <line key={i} x1={80 + i * 60} y1={-40} x2={20 + i * 60} y2={260} stroke="#f2efe8" strokeOpacity=".14" strokeWidth="3" />
    ))}
    <circle cx="1240" cy="330" r="190" fill="#e9c46a" />
    <path d="M1240 140 a190 190 0 0 1 0 380 z" fill="#d9a441" />
    <text x="110" y="560" fill="#f2efe8" fontFamily={SERIF} fontSize="210" style={{ fontVariationSettings: "'SOFT' 100, 'WONK' 1, 'opsz' 144", fontWeight: 600 }}>monsoon</text>
    <text x="110" y="740" fill="#f2efe8" fontFamily={SERIF} fontStyle="italic" fontSize="210" style={{ fontVariationSettings: "'SOFT' 100, 'opsz' 144", fontWeight: 300 }}>market</text>
    {[['#e9c46a', 'MANGO'], ['#7fb069', 'GREENS'], ['#5b8fb9', 'RAIN'], ['#c8553d', 'ROOTS']].map(([c, l], i) => (
      <g key={l} transform={`translate(${110 + i * 230} 830)`}>
        <rect width="200" height="110" rx="55" fill={c} />
        <text x="100" y="64" textAnchor="middle" fontFamily={MONO} fontSize="20" letterSpacing="3" fill="#1f4d3a">{l}</text>
      </g>
    ))}
    <text x="1490" y="940" textAnchor="end" fontFamily={MONO} fontSize="18" fill="#f2efe8" opacity=".7">SEASON SLOT — 04 VARIANTS</text>
  </>
)

const Phone = ({ x, children, bg }: { x: number; bg: string; children: JSX.Element }) => (
  <g transform={`translate(${x} 120)`}>
    <rect width="400" height="780" rx="46" fill="#2a2826" />
    <rect x="14" y="14" width="372" height="752" rx="34" fill={bg} />
    {children}
  </g>
)

const SlowScroll = () => (
  <>
    <rect width="1600" height="1000" fill="#121110" />
    <Phone x={150} bg="#f2efe8">
      <>
        <text x="44" y="150" fontFamily={MONO} fontSize="18" fill="#121110" opacity=".6">WEEK 01 — BREATHE</text>
        <text x="40" y="560" fontFamily={SERIF} fontSize="104" fill="#121110" style={{ fontWeight: 300 }}>Put it</text>
        <text x="40" y="660" fontFamily={SERIF} fontStyle="italic" fontSize="104" fill="#ff4a1c">down.</text>
      </>
    </Phone>
    <Phone x={600} bg="#ff4a1c">
      <>
        <circle cx="200" cy="390" r="90" fill="#f2efe8" />
        <text x="200" y="640" textAnchor="middle" fontFamily={SANS} fontSize="30" fill="#121110" style={{ fontWeight: 600 }}>60 seconds. Look up.</text>
        <text x="200" y="690" textAnchor="middle" fontFamily={MONO} fontSize="16" fill="#121110" opacity=".7">SAVE THIS FOR LATER ↓</text>
      </>
    </Phone>
    <Phone x={1050} bg="#1c1b19">
      <>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect key={`${r}${c}`} x={34 + c * 114} y={150 + r * 114} width="104" height="104" fill={(r + c) % 2 ? '#ff4a1c' : '#f2efe8'} opacity={(r * 3 + c) % 4 === 0 ? 1 : 0.9} />
          )),
        )}
        <text x="34" y="560" fontFamily={MONO} fontSize="16" fill="#f2efe8" opacity=".6">GRID SPELLS THE LINE</text>
        <text x="34" y="640" fontFamily={SERIF} fontSize="56" fill="#f2efe8" style={{ fontWeight: 400 }}>slow / scroll</text>
      </>
    </Phone>
  </>
)

const Kite = ({ x, y, s, c, r }: { x: number; y: number; s: number; c: string; r: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -100 L80 0 L0 120 L-80 0 Z" fill={c} />
    <path d="M0 -100 L0 120 M-80 0 L80 0" stroke="#121110" strokeOpacity=".35" strokeWidth="3" />
    <path d="M0 120 q20 40 -10 80 q-25 40 10 80" stroke={c} strokeWidth="6" fill="none" />
  </g>
)

const HoldTheLine = () => (
  <>
    <rect width="1600" height="1000" fill="#0f3b66" />
    <rect y="620" width="1600" height="380" fill="#0b2f52" />
    {[[-100, 1000, 1700, -100], [-200, 900, 1500, -200], [200, 1100, 1800, 100]].map(([a, b, c, d], i) => (
      <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#f2efe8" strokeWidth="2" strokeOpacity=".8" />
    ))}
    <Kite x={1180} y={240} s={1.4} c="#ff4a1c" r={18} />
    <Kite x={1440} y={140} s={0.7} c="#f7d046" r={-12} />
    <Kite x={900} y={120} s={0.5} c="#f2efe8" r={30} />
    <text x="110" y="420" fontFamily={SERIF} fontSize="180" fill="#f2efe8" style={{ fontWeight: 800, fontVariationSettings: "'opsz' 144, 'WONK' 1" }}>Hold</text>
    <text x="110" y="590" fontFamily={SERIF} fontStyle="italic" fontSize="180" fill="#f7d046" style={{ fontWeight: 300 }}>the line.</text>
    <text x="110" y="790" fontFamily={GUJ} fontSize="92" fill="#ff4a1c" style={{ fontWeight: 700 }}>ઉત્તરાયણ</text>
    <text x="110" y="900" fontFamily={MONO} fontSize="20" letterSpacing="2" fill="#f2efe8" opacity=".75">PATANG &amp; CO. — FLY SAFE THIS SEASON</text>
  </>
)

const TwoScripts = () => (
  <>
    <rect width="1600" height="1000" fill="#f2efe8" />
    {Array.from({ length: 21 }, (_, i) => (
      <line key={i} x1="0" x2="1600" y1={i * 50} y2={i * 50} stroke="#121110" strokeOpacity=".06" />
    ))}
    <line x1="0" x2="1600" y1="700" y2="700" stroke="#ff4a1c" strokeWidth="2" />
    <line x1="0" x2="1600" y1="460" y2="460" stroke="#ff4a1c" strokeWidth="1" strokeDasharray="8 8" />
    <text x="120" y="700" fontFamily={GUJ} fontSize="520" fill="#121110" style={{ fontWeight: 500 }}>અ</text>
    <text x="760" y="700" fontFamily={SERIF} fontSize="520" fill="#121110" style={{ fontWeight: 400, fontVariationSettings: "'opsz' 144" }}>Aa</text>
    <text x="1500" y="690" textAnchor="end" fontFamily={MONO} fontSize="18" fill="#ff4a1c">BASELINE</text>
    <text x="1500" y="450" textAnchor="end" fontFamily={MONO} fontSize="18" fill="#ff4a1c">X-HEIGHT / HEADLINE</text>
    <text x="120" y="860" fontFamily={MONO} fontSize="22" fill="#121110">NOTO SERIF GUJARATI × FRAUNCES</text>
    <text x="120" y="900" fontFamily={MONO} fontSize="22" fill="#121110" opacity=".55">SHARED 8PT BASELINE · OPTICAL SIZE MATCHED</text>
  </>
)

const Ledger = () => (
  <>
    <rect width="1600" height="1000" fill="#e6ecef" />
    <g transform="translate(160 110)">
      <rect width="1280" height="780" rx="18" fill="#fff" stroke="#123a4a" strokeOpacity=".15" />
      <rect width="1280" height="80" rx="18" fill="#123a4a" />
      <rect y="60" width="1280" height="20" fill="#123a4a" />
      <text x="40" y="52" fontFamily={SANS} fontSize="26" fill="#fff" style={{ fontWeight: 600 }}>Payments — daily ledger</text>
      <text x="1240" y="52" textAnchor="end" fontFamily={MONO} fontSize="18" fill="#fff" opacity=".7">SAMPLE DATA</text>
      {['DATE', 'REF', 'MODE', 'AMOUNT', 'STATUS'].map((h, i) => (
        <text key={h} x={40 + i * 250} y="140" fontFamily={MONO} fontSize="16" fill="#123a4a" opacity=".6">{h}</text>
      ))}
      {Array.from({ length: 8 }, (_, r) => (
        <g key={r} transform={`translate(0 ${170 + r * 64})`}>
          <line x1="40" x2="1240" y1="0" y2="0" stroke="#123a4a" strokeOpacity=".08" />
          {[110, 90, 70, 120].map((w, c) => (
            <rect key={c} x={40 + c * 250} y="22" width={w} height="16" rx="8" fill="#123a4a" opacity=".12" />
          ))}
          <rect x="1040" y="16" width="120" height="28" rx="14" fill={r === 2 ? '#ff4a1c' : '#2f9e6f'} opacity=".9" />
          <text x="1100" y="36" textAnchor="middle" fontFamily={MONO} fontSize="14" fill="#fff">{r === 2 ? 'CHECK' : 'MATCHED'}</text>
        </g>
      ))}
    </g>
  </>
)

const Variable = () => (
  <>
    <rect width="1600" height="1000" fill="#121110" />
    {[100, 300, 500, 700, 900].map((w, i) => (
      <text key={w} x={110 + i * 290} y="600" fontFamily={SERIF} fontSize="300" fill={i === 4 ? '#ff4a1c' : '#f2efe8'} style={{ fontWeight: w, fontVariationSettings: `'opsz' 144, 'SOFT' ${i * 25}` }}>
        a
      </text>
    ))}
    <line x1="110" x2="1490" y1="760" y2="760" stroke="#f2efe8" strokeOpacity=".3" />
    {[100, 300, 500, 700, 900].map((w, i) => (
      <text key={w} x={110 + i * 290} y="810" fontFamily={MONO} fontSize="18" fill="#f2efe8" opacity=".6">wght {w}</text>
    ))}
  </>
)

const ChaiGhar = () => (
  <>
    <rect width="800" height="1000" fill="#b5522c" />
    <circle cx="400" cy="380" r="210" fill="#f4e3c3" />
    <path d="M300 330 h200 v70 a100 100 0 0 1 -200 0 z" fill="#b5522c" />
    <path d="M500 345 a38 38 0 0 1 0 76" stroke="#b5522c" strokeWidth="16" fill="none" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${352 + i * 48} 300 q-14 -26 0 -52 q14 -26 0 -52`} stroke="#b5522c" strokeWidth="9" fill="none" strokeLinecap="round" />
    ))}
    <text x="400" y="720" textAnchor="middle" fontFamily={SERIF} fontSize="104" fill="#f4e3c3" style={{ fontWeight: 600, fontVariationSettings: "'SOFT' 100, 'WONK' 1, 'opsz' 144" }}>chai ghar</text>
    <text x="400" y="775" textAnchor="middle" fontFamily={MONO} fontSize="20" letterSpacing="6" fill="#f4e3c3" opacity=".8">EST. AHMEDABAD</text>
    {['#f4e3c3', '#3b2416', '#e7a54a', '#7a8f5a'].map((c, i) => (
      <rect key={c} x={190 + i * 110} y="860" width="90" height="60" rx="30" fill={c} />
    ))}
  </>
)

const Navratri = () => (
  <>
    <rect width="800" height="1000" fill="#1d1a4f" />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx="400" cy="400" r={40 + i * 34} fill="none" stroke={i % 3 === 0 ? '#ff4a1c' : i % 3 === 1 ? '#f7d046' : '#e84a8a'} strokeWidth="10" strokeDasharray={`${6 + i * 2} ${10 + i}`} />
    ))}
    <circle cx="400" cy="400" r="26" fill="#f7d046" />
    <text x="60" y="820" fontFamily={SERIF} fontSize="124" fill="#f2efe8" style={{ fontWeight: 700, fontVariationSettings: "'opsz' 144, 'WONK' 1" }}>Navratri</text>
    <text x="60" y="910" fontFamily={SERIF} fontStyle="italic" fontSize="96" fill="#f7d046" style={{ fontWeight: 300 }}>nine nights.</text>
    <text x="740" y="960" textAnchor="end" fontFamily={GUJ} fontSize="40" fill="#ff4a1c" style={{ fontWeight: 600 }}>નવરાત્રી</text>
  </>
)

const art: Record<string, { draw: () => JSX.Element; w: number; h: number }> = {
  'monsoon-market': { draw: Monsoon, w: 1600, h: 1000 },
  'slow-scroll': { draw: SlowScroll, w: 1600, h: 1000 },
  'hold-the-line': { draw: HoldTheLine, w: 1600, h: 1000 },
  'two-scripts': { draw: TwoScripts, w: 1600, h: 1000 },
  ledger: { draw: Ledger, w: 1600, h: 1000 },
  'variable-weather': { draw: Variable, w: 1600, h: 1000 },
  'chai-ghar': { draw: ChaiGhar, w: 800, h: 1000 },
  navratri: { draw: Navratri, w: 800, h: 1000 },
}

export const artRatio = (id: string) => (art[id] ? `${art[id].w} / ${art[id].h}` : '16 / 10')

export function Artwork({ id, title, className }: { id: string; title: string; className?: string }) {
  const a = art[id]
  if (!a) return null
  const Draw = a.draw
  return (
    <svg className={className} viewBox={`0 0 ${a.w} ${a.h}`} role="img" aria-label={title} preserveAspectRatio="xMidYMid meet">
      <Draw />
    </svg>
  )
}
