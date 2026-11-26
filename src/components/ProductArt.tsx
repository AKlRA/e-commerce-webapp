import { useId } from 'react'
import type { ArtKind } from '../data/products'
import { SANDAL } from '../data/products'

/** Lighten (pct > 0) or darken (pct < 0) a hex colour. */
export function shade(hex: string, pct: number) {
  const n = parseInt(hex.slice(1), 16)
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const t = pct < 0 ? 0 : 255
    return Math.round(c + (t - c) * Math.abs(pct))
  })
  return '#' + ch.map((c) => c.toString(16).padStart(2, '0')).join('')
}

interface Props {
  kind: ArtKind
  tint?: string
  /** draw the tile background (grain lattice) */
  bg?: boolean
  className?: string
  /** variant for gallery thumbnails: 0 = hero, 1 = close-up, 2 = top view */
  view?: number
}

export default function ProductArt({ kind, tint = SANDAL, bg = true, className, view = 0 }: Props) {
  const id = useId().replace(/:/g, '')
  const light = shade(tint, 0.35)
  const dark = shade(tint, -0.3)
  const darker = shade(tint, -0.55)
  const scale = view === 1 ? 1.45 : 1
  const rotate = view === 2 ? -14 : 0

  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label={kind} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`w${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light} />
          <stop offset="0.55" stopColor={tint} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={`wh${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={dark} />
          <stop offset="0.4" stopColor={light} />
          <stop offset="1" stopColor={tint} />
        </linearGradient>
        <radialGradient id={`r${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={light} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
        <linearGradient id={`glass${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6b3410" />
          <stop offset="0.35" stopColor="#b36a2a" />
          <stop offset="0.6" stopColor="#8a4a1a" />
          <stop offset="1" stopColor="#4d2408" />
        </linearGradient>
        <pattern id={`grain${id}`} width="40" height="400" patternUnits="userSpaceOnUse">
          <path d="M20 0 C 14 80, 26 160, 18 240 S 24 360, 20 400" stroke="var(--grain-line, #e7dccb)" strokeWidth="1.2" fill="none" />
          <path d="M34 0 C 30 100, 38 200, 32 300 S 36 380, 34 400" stroke="var(--grain-line, #e7dccb)" strokeWidth="0.6" fill="none" />
        </pattern>
      </defs>
      {bg && (
        <>
          <rect width="400" height="400" fill="var(--tile, #f4eee4)" />
          <rect width="400" height="400" fill={`url(#grain${id})`} />
        </>
      )}
      <ellipse cx="200" cy="306" rx="120" ry="13" fill="#3b2a1e" opacity="0.1" />
      <g transform={`translate(200 210) scale(${scale}) rotate(${rotate}) translate(-200 -210)`}>
        {renderKind(kind, { id, tint, light, dark, darker })}
      </g>
    </svg>
  )
}

interface C {
  id: string
  tint: string
  light: string
  dark: string
  darker: string
}

function renderKind(kind: ArtKind, c: C) {
  const W = `url(#w${c.id})`
  switch (kind) {
    case 'billet':
      return (
        <g>
          <path d="M90 175 Q 80 215 90 255 L 300 262 Q 280 218 300 168 Z" fill={W} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M95 ${185 + i * 15} C 150 ${180 + i * 15}, 210 ${195 + i * 14}, 290 ${183 + i * 16}`}
              stroke={c.dark}
              strokeWidth="1.4"
              fill="none"
              opacity="0.5"
            />
          ))}
          <ellipse cx="90" cy="215" rx="14" ry="40" fill={c.dark} />
          <ellipse cx="300" cy="215" rx="28" ry="47" fill={c.light} />
          {[38, 28, 18, 9].map((r, i) => (
            <ellipse key={r} cx="300" cy="215" rx={r * 0.6} ry={r} fill="none" stroke={i % 2 ? c.tint : c.dark} strokeWidth="2" opacity="0.7" />
          ))}
          <circle cx="300" cy="215" r="3" fill={c.darker} />
        </g>
      )
    case 'chips': {
      const chips: [number, number, number][] = [
        [150, 260, 10], [180, 250, -20], [210, 262, 35], [240, 255, -5], [265, 268, 20], [135, 280, -30],
        [170, 280, 15], [200, 285, -12], [232, 282, 40], [258, 290, -25], [190, 236, 5], [222, 240, -35],
        [205, 220, 18], [160, 300, 8], [215, 302, -18], [245, 305, 30],
      ]
      return (
        <g>
          {chips.map(([x, y, r], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) rotate(${r})`}
              d="M-20 -6 L 14 -10 L 22 2 L -8 9 Z"
              fill={i % 3 === 0 ? c.light : i % 3 === 1 ? c.tint : c.dark}
              stroke={c.darker}
              strokeWidth="0.6"
            />
          ))}
        </g>
      )
    }
    case 'powder':
      return (
        <g>
          <path d="M110 220 Q 200 330 290 220 Z" fill="#8a5a33" />
          <path d="M110 220 Q 200 330 290 220" fill="none" stroke="#5c3a1f" strokeWidth="3" />
          <ellipse cx="200" cy="220" rx="90" ry="22" fill="#6e4526" />
          <path d="M122 220 Q 200 150 278 220 Q 200 240 122 220 Z" fill={c.tint} />
          <path d="M150 210 Q 200 168 250 210" fill="none" stroke={c.light} strokeWidth="6" strokeLinecap="round" opacity="0.7" />
          <g transform="rotate(-18 300 270)">
            <rect x="240" y="276" width="110" height="9" rx="4.5" fill="#a87447" />
            <ellipse cx="240" cy="280" rx="22" ry="13" fill="#a87447" />
            <ellipse cx="240" cy="279" rx="15" ry="8" fill={c.tint} />
          </g>
        </g>
      )
    case 'oil':
      return (
        <g>
          <rect x="185" y="92" width="30" height="34" rx="4" fill={`url(#wh${c.id})`} />
          <rect x="190" y="124" width="20" height="18" fill="#3d1c06" />
          <path d="M150 170 Q 150 142 190 140 L 210 140 Q 250 142 250 170 L 250 290 Q 250 300 240 300 L 160 300 Q 150 300 150 290 Z" fill={`url(#glass${c.id})`} />
          <rect x="160" y="196" width="80" height="70" rx="3" fill="#f4ead8" />
          <text x="200" y="226" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="15" fill="#3b2a1e">Chandan</text>
          <line x1="175" y1="236" x2="225" y2="236" stroke="#c99a6b" />
          <text x="200" y="252" textAnchor="middle" fontFamily="sans-serif" fontSize="8" letterSpacing="2" fill="#7a5a3e">SANTALUM</text>
          <rect x="160" y="150" width="6" height="140" rx="3" fill="#fff" opacity="0.25" />
        </g>
      )
    case 'incense':
      return (
        <g>
          <Smoke x={160} y={110} />
          <Smoke x={232} y={100} delay />
          <rect x="118" y="262" width="164" height="36" rx="6" fill="#7a4b2a" />
          <rect x="118" y="262" width="164" height="10" rx="5" fill="#94603a" />
          {[[-14, 160], [-4, 196], [9, 232]].map(([r, x], i) => (
            <g key={i} transform={`rotate(${r} ${x} 266)`}>
              <line x1={x} y1="266" x2={x} y2="120" stroke="#b98a52" strokeWidth="2.5" />
              <line x1={x} y1="230" x2={x} y2="126" stroke={c.dark} strokeWidth="6" strokeLinecap="round" />
              <circle cx={x} cy="124" r="3.5" fill="#e8743b" />
            </g>
          ))}
        </g>
      )
    case 'cones':
      return (
        <g>
          <Smoke x={200} y={130} />
          <ellipse cx="200" cy="282" rx="120" ry="20" fill="#5c3a1f" />
          <ellipse cx="200" cy="276" rx="112" ry="16" fill="#8a5a33" />
          {[140, 200, 260].map((x, i) => (
            <g key={x}>
              <path d={`M${x - 24} 276 L ${x} ${i === 1 ? 196 : 212} L ${x + 24} 276 Z`} fill={W} />
              <ellipse cx={x} cy="276" rx="24" ry="5" fill={c.dark} />
            </g>
          ))}
          <circle cx="200" cy="198" r="4" fill="#e8743b" />
        </g>
      )
    case 'mala': {
      const beads = Array.from({ length: 46 }, (_, i) => {
        const t = (i / 46) * Math.PI * 2
        return [200 + Math.sin(t) * 86, 190 - Math.cos(t) * 92 + (Math.cos(t) < 0 ? -Math.cos(t) * 18 : 0)]
      })
      return (
        <g>
          {beads.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="9" fill={`url(#r${c.id})`} stroke={c.darker} strokeWidth="0.5" />
          ))}
          <circle cx="200" cy="296" r="14" fill={`url(#r${c.id})`} stroke={c.darker} strokeWidth="0.6" />
          <rect x="194" y="308" width="12" height="8" fill="#b23a2a" />
          {Array.from({ length: 9 }, (_, i) => (
            <line key={i} x1={196 + i} y1="314" x2={186 + i * 3.4} y2="362" stroke="#b23a2a" strokeWidth="1.8" />
          ))}
        </g>
      )
    }
    case 'box':
      return (
        <g>
          <path d="M110 180 L 160 140 L 320 140 L 290 180 Z" fill={c.light} />
          <path d="M290 180 L 320 140 L 320 250 L 290 296 Z" fill={c.dark} />
          <rect x="110" y="180" width="180" height="116" fill={W} />
          <line x1="110" y1="202" x2="290" y2="202" stroke={c.darker} strokeWidth="2" />
          <g stroke={c.darker} strokeWidth="1.4" fill="none" opacity="0.75">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M${124 + i * 26} 249 l13 -30 l13 30 l-13 30 Z`} />
            ))}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={`c${i}`} cx={137 + i * 26} cy="249" r="4" />
            ))}
          </g>
          <path d="M160 160 Q 215 150 270 160" stroke={c.dark} strokeWidth="1.5" fill="none" />
          <rect x="190" y="196" width="20" height="14" rx="2" fill="#c9a24a" stroke="#8a6a20" />
        </g>
      )
    case 'comb':
      return (
        <g transform="rotate(-8 200 220)">
          <rect x="90" y="160" width="220" height="40" rx="18" fill={W} />
          <path d="M100 172 Q 200 162 300 172" stroke={c.light} strokeWidth="3" fill="none" opacity="0.7" />
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} x={104 + i * 11.4} y="196" width="6.5" height={i < 8 ? 82 : 74} rx="3.2" fill={c.tint} stroke={c.dark} strokeWidth="0.5" />
          ))}
        </g>
      )
    case 'holder':
      return (
        <g>
          <g transform="rotate(-38 210 268)">
            <line x1="210" y1="268" x2="210" y2="120" stroke="#b98a52" strokeWidth="2.5" />
            <line x1="210" y1="232" x2="210" y2="126" stroke="#8a5a33" strokeWidth="6" strokeLinecap="round" />
            <circle cx="210" cy="124" r="3.5" fill="#e8743b" />
          </g>
          <Smoke x={118} y={140} />
          <path d="M60 268 Q 60 252 80 252 L 340 252 Q 352 252 352 268 Q 352 284 336 284 L 76 284 Q 60 284 60 268 Z" fill={W} />
          <path d="M70 258 L 340 258" stroke={c.light} strokeWidth="2" opacity="0.6" />
          {[110, 150, 250, 290].map((x) => (
            <circle key={x} cx={x} cy="268" r="3" fill="#d4ae52" />
          ))}
          <path d="M180 268 l 10 -6 l 10 6 l -10 6 Z" fill="#d4ae52" />
          <circle cx="210" cy="268" r="4" fill="#2a1a10" />
        </g>
      )
    case 'soap':
      return (
        <g>
          <rect x="104" y="262" width="192" height="22" rx="4" fill="#8a5a33" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={112 + i * 26} y="254" width="18" height="12" rx="2" fill="#a87447" />
          ))}
          <rect x="132" y="178" width="136" height="82" rx="26" fill="#efdcbf" />
          <rect x="132" y="178" width="136" height="70" rx="26" fill="#f6e8d0" />
          <text x="200" y="226" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="28" fill="#d8bf98">N</text>
          <path d="M226 196 q 16 4 14 22 q -14 -4 -14 -22 Z" fill="#d8bf98" />
        </g>
      )
    case 'diffuser':
      return (
        <g>
          {[-28, -16, -6, 4, 14, 26].map((a, i) => (
            <line key={i} x1="200" y1="190" x2={200 + Math.sin((a * Math.PI) / 180) * 170} y2={190 - Math.cos((a * Math.PI) / 180) * 170} stroke="#8a6a44" strokeWidth="3" strokeLinecap="round" />
          ))}
          <path d="M150 210 Q 150 196 166 196 L 234 196 Q 250 196 250 210 L 256 290 Q 256 302 244 302 L 156 302 Q 144 302 144 290 Z" fill="#e8dfd0" opacity="0.6" stroke="#cfc2ac" />
          <path d="M146 240 L 254 240 L 256 290 Q 256 302 244 302 L 156 302 Q 144 302 144 290 Z" fill={c.tint} opacity="0.75" />
          <rect x="176" y="178" width="48" height="22" rx="4" fill="#9a6a3a" />
          <rect x="176" y="178" width="48" height="6" rx="3" fill="#b98a52" />
          <rect x="160" y="254" width="80" height="28" rx="2" fill="#f4ead8" />
          <text x="200" y="272" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="11" fill="#3b2a1e">Chandan</text>
        </g>
      )
  }
}

function Smoke({ x, y, delay }: { x: number; y: number; delay?: boolean }) {
  return (
    <g className={`smoke ${delay ? 'smoke-delay' : ''}`} fill="none" stroke="#9c8f80" strokeWidth="2" strokeLinecap="round" opacity="0.5">
      <path d={`M${x} ${y} c -10 -18, 12 -26, 2 -44 s 10 -26, 0 -42`} />
      <path d={`M${x + 4} ${y - 4} c 8 -14, -6 -24, 4 -36`} opacity="0.6" />
    </g>
  )
}
