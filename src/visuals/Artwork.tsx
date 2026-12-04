/**
 * Original artwork drawn in code (SVG) for the Designs gallery.
 * No stock imagery or third-party assets.
 */
import type { JSX } from 'react'

const SERIF = "'Fraunces Variable', Georgia, serif"
const SANS = "'Inter Tight Variable', system-ui, sans-serif"
const MONO = "'JetBrains Mono Variable', ui-monospace, monospace"
const GUJ = "'Noto Serif Gujarati Variable', serif"
const DEVA_BOLD = "'Baloo 2 Variable', 'Noto Sans Devanagari', sans-serif"
const DEVA_HAND = "Kalam, 'Noto Sans Devanagari', cursive"

const pt = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180
  return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
}
/** SVG arc from angle a to b (degrees, clockwise when b > a). */
const arc = (cx: number, cy: number, r: number, a: number, b: number) => {
  const cw = b > a
  const large = Math.abs(b - a) > 180 ? 1 : 0
  return `M ${pt(cx, cy, r, a)} A ${r} ${r} 0 ${large} ${cw ? 1 : 0} ${pt(cx, cy, r, b)}`
}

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

/** अध्याय (Adhyay, “chapter”) — education brand. Vector redraw of Hasti’s logo. */
const Adhyay = () => {
  const NAVY = '#173a6b'
  const BLUE = '#1f5a8c'
  const ORANGE = '#f29a2e'
  const GREEN = '#5aa04a'
  // Emblem lives in a 400×400 box, placed at (170, 300) on the 1600×1000 board.
  // Two rails as cubic Béziers; the band between them is the track.
  type P = [number, number]
  const bez = (p: P[], t: number): P => {
    const u = 1 - t
    return [0, 1].map(
      (i) => u * u * u * p[0][i] + 3 * u * u * t * p[1][i] + 3 * u * t * t * p[2][i] + t * t * t * p[3][i],
    ) as P
  }
  const A: P[] = [[112, 396], [148, 300], [212, 216], [312, 134]]
  const B: P[] = [[206, 396], [222, 312], [262, 238], [326, 148]]
  const track = {
    left: `M ${A[0].join(' ')} C ${A[1].join(' ')}, ${A[2].join(' ')}, ${A[3].join(' ')}`,
    right: { end: B[3].join(' '), rev: `C ${B[2].join(' ')}, ${B[1].join(' ')}, ${B[0].join(' ')}` },
    sleepers: Array.from({ length: 13 }, (_, k) => {
      const t = 0.04 + k * 0.072
      const a1 = bez(A, t)
      const b1 = bez(B, t)
      // Inset the sleeper so the rails stay visible on both sides.
      const ins = 0.16
      return [
        a1[0] + (b1[0] - a1[0]) * ins, a1[1] + (b1[1] - a1[1]) * ins,
        b1[0] - (b1[0] - a1[0]) * ins, b1[1] - (b1[1] - a1[1]) * ins,
        7 - t * 4,
      ]
    }),
  }
  return (
    <>
      <defs>
        <linearGradient id="ad-word" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={NAVY} />
          <stop offset=".45" stopColor={BLUE} />
          <stop offset="1" stopColor={GREEN} />
        </linearGradient>
        <linearGradient id="ad-track" x1="0" x2="1" y1="1" y2="0">
          <stop offset="0" stopColor={NAVY} />
          <stop offset="1" stopColor={GREEN} />
        </linearGradient>
        <linearGradient id="ad-cap" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={NAVY} />
          <stop offset="1" stopColor="#2d7a7a" />
        </linearGradient>
        <clipPath id="ad-inner"><circle cx="200" cy="200" r="158" /></clipPath>
      </defs>
      <rect width="1600" height="1000" fill="#f5f7fc" />
      <g transform="translate(170 300)">
        {/* Ring: navy left, orange crown, green right */}
        <path d={arc(200, 200, 172, 95, 252)} stroke={NAVY} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d={arc(200, 200, 172, 258, 322)} stroke={ORANGE} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d={arc(200, 200, 172, 18, 88)} stroke={GREEN} strokeWidth="10" fill="none" strokeLinecap="round" />
        <g clipPath="url(#ad-inner)">
          {/* Sun and rays */}
          {Array.from({ length: 9 }, (_, k) => {
            const d = 200 + k * 20
            return <path key={k} d={`M ${pt(262, 172, 46, d)} L ${pt(262, 172, 66, d)}`} stroke={ORANGE} strokeWidth="6" strokeLinecap="round" />
          })}
          <circle cx="262" cy="172" r="38" fill={ORANGE} />
          {/* City */}
          {[
            [112, 120, 34, 82],
            [146, 78, 36, 124],
            [182, 100, 30, 102],
          ].map(([x, y, w, h], k) => (
            <g key={k}>
              <rect x={x} y={y} width={w} height={h} fill={k === 1 ? BLUE : NAVY} />
              {Array.from({ length: Math.floor(h / 16) }, (_, r) => (
                <rect key={r} x={x + 7} y={y + 8 + r * 16} width={w - 14} height="5" fill="#f5f7fc" opacity=".55" />
              ))}
            </g>
          ))}
          {/* Graduation cap */}
          <path d="M 70 232 L 196 190 L 318 232 L 192 272 Z" fill="url(#ad-cap)" />
          <path d="M 122 250 L 122 286 Q 192 312 262 286 L 262 250 L 192 272 Z" fill={NAVY} />
          <path d="M 86 238 L 86 292" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
          <circle cx="86" cy="292" r="7" fill={NAVY} />
          <path d="M 80 296 L 92 296 L 96 330 L 76 330 Z" fill={NAVY} />
          {/* Track rising into an arrow: wide at the bottom, narrowing as it climbs */}
          <path d={`${track.left} L ${track.right.end} ${track.right.rev} Z`} fill="url(#ad-track)" />
          {track.sleepers.map(([x1, y1, x2, y2, w], k) => (
            <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f5f7fc" strokeWidth={w} strokeLinecap="butt" />
          ))}
        </g>
        <path d="M 292 122 L 360 86 L 338 160 Z" fill={GREEN} />
      </g>
      <text x="640" y="610" fontFamily={DEVA_BOLD} fontSize="300" fill="url(#ad-word)" style={{ fontWeight: 800 }}>
        अध्याय
      </text>
      <g transform="translate(170 860)">
        {[NAVY, BLUE, ORANGE, GREEN].map((c, k) => (
          <rect key={c} x={k * 90} width="70" height="40" rx="20" fill={c} />
        ))}
        <text x="1260" y="28" textAnchor="end" fontFamily={MONO} fontSize="20" letterSpacing="3" fill={NAVY} opacity=".7">ADHYAY — EDUCATION BRAND</text>
      </g>
    </>
  )
}

/** अनंतावेयर (Anantaveyar) — infinity mark. Vector redraw of Hasti’s logo. */
const Anantaveyar = () => {
  const BLUE = '#1f4fae'
  const TEAL = '#1f8c86'
  const GREEN = '#2f7d5b'
  const L = { x: 260, y: 360 }
  const R = { x: 540, y: 360 }
  const r = 138
  // Left loop runs clockwise from 58° to EL, then a smooth S (control points on each
  // circle's tangent) into the right loop, which runs anticlockwise from SR to 238°.
  const EL = -48
  const SR = 132
  const K = 105
  const rad = (d: number) => (d * Math.PI) / 180
  const p1 = { x: L.x + r * Math.cos(rad(EL)), y: L.y + r * Math.sin(rad(EL)) }
  const p2 = { x: R.x + r * Math.cos(rad(SR)), y: R.y + r * Math.sin(rad(SR)) }
  const c1 = { x: p1.x - K * Math.sin(rad(EL)), y: p1.y + K * Math.cos(rad(EL)) }
  const c2 = { x: p2.x - K * Math.sin(rad(SR)), y: p2.y + K * Math.cos(rad(SR)) }
  const f = (n: number) => n.toFixed(1)
  const loop = [
    `M ${pt(L.x, L.y, r, 58)}`,
    `A ${r} ${r} 0 1 1 ${f(p1.x)} ${f(p1.y)}`,
    `C ${f(c1.x)} ${f(c1.y)}, ${f(c2.x)} ${f(c2.y)}, ${f(p2.x)} ${f(p2.y)}`,
    `A ${r} ${r} 0 1 0 ${pt(R.x, R.y, r, 238)}`,
  ].join(' ')
  return (
    <>
      <rect width="800" height="1000" fill="#ffffff" />
      <path d={loop} stroke={BLUE} strokeWidth="26" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={arc(L.x, L.y, 72, -58, 158)} stroke={TEAL} strokeWidth="24" fill="none" strokeLinecap="round" />
      <path d={arc(R.x, R.y, 72, 62, 338)} stroke={TEAL} strokeWidth="24" fill="none" strokeLinecap="round" />
      <text x="400" y="700" textAnchor="middle" fontFamily={DEVA_HAND} fontSize="118" fill={GREEN}>
        अनंतावेयर
      </text>
      <g transform="translate(250 860)">
        {[BLUE, TEAL, GREEN].map((c, k) => (
          <rect key={c} x={k * 110} width="80" height="40" rx="20" fill={c} />
        ))}
      </g>
    </>
  )
}

const art: Record<string, { draw: () => JSX.Element; w: number; h: number }> = {
  'monsoon-market': { draw: Monsoon, w: 1600, h: 1000 },
  'slow-scroll': { draw: SlowScroll, w: 1600, h: 1000 },
  'hold-the-line': { draw: HoldTheLine, w: 1600, h: 1000 },
  'two-scripts': { draw: TwoScripts, w: 1600, h: 1000 },
  ledger: { draw: Ledger, w: 1600, h: 1000 },
  'variable-weather': { draw: Variable, w: 1600, h: 1000 },
  'chai-ghar': { draw: ChaiGhar, w: 800, h: 1000 },
  adhyay: { draw: Adhyay, w: 1600, h: 1000 },
  anantaveyar: { draw: Anantaveyar, w: 800, h: 1000 },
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
