import { useEffect, useMemo } from 'react'
import { motion, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { still } from '@/lib/still'

type Win = { x: number; y: number; w: number; h: number; block: 0 | 1 | 2; curtain: number }

// 0 = main block (front, tappable), 1 = left block, 2 = right block
function buildWindows(): Win[] {
  const out: Win[] = []
  const rnd = mulberry(7)
  for (let f = 0; f < 7; f++)
    for (let c = 0; c < 4; c++) out.push({ x: 124 + c * 44, y: 128 + f * 42, w: 30, h: 30, block: 0, curtain: Math.floor(rnd() * 4) })
  for (let f = 0; f < 5; f++)
    for (let c = 0; c < 3; c++) out.push({ x: 20 + c * 34, y: 236 + f * 38, w: 22, h: 26, block: 1, curtain: Math.floor(rnd() * 4) })
  for (let f = 0; f < 6; f++)
    for (let c = 0; c < 3; c++) out.push({ x: 310 + c * 32, y: 196 + f * 38, w: 22, h: 26, block: 2, curtain: Math.floor(rnd() * 4) })
  return out
}
const WINS = buildWindows()
export const WINDOW_COUNT = WINS.length

function mulberry(a: number) {
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 17)

const STARS = (() => {
  const r = mulberry(3)
  return Array.from({ length: 34 }, () => ({ x: r() * 400, y: r() * 190, r: 0.5 + r() * 1.1, d: r() * 4 }))
})()

/** Pointer / phone-tilt parallax, smoothed. Returns values in about -1..1. */
export function useTilt() {
  const x = useSpring(0, { stiffness: 60, damping: 18 })
  const y = useSpring(0, { stiffness: 60, damping: 18 })
  useEffect(() => {
    if (still || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set((e.clientX / innerWidth) * 2 - 1)
      y.set((e.clientY / innerHeight) * 2 - 1)
    }
    const orient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      x.set(Math.max(-1, Math.min(1, e.gamma / 25)))
      y.set(Math.max(-1, Math.min(1, (e.beta - 45) / 25)))
    }
    const askIOS = () => {
      const D = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> }
      D.requestPermission?.().catch(() => {})
    }
    addEventListener('pointermove', move)
    addEventListener('deviceorientation', orient)
    addEventListener('touchend', askIOS, { once: true })
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('deviceorientation', orient)
      removeEventListener('touchend', askIOS)
    }
  }, [x, y])
  return { x, y }
}

function Layer({ tilt, depth, children }: { tilt: { x: MotionValue<number>; y: MotionValue<number> }; depth: number; children: React.ReactNode }) {
  const tx = useTransform(tilt.x, (v) => v * depth)
  const ty = useTransform(tilt.y, (v) => v * depth * 0.5)
  return <motion.g style={{ x: tx, y: ty }}>{children}</motion.g>
}

/**
 * The Etuk night block. `lit` windows glow for the chosen place; `seed` decides which,
 * and the first `hotspots` lit windows on the front block open an apartment when tapped.
 */
export function Skyline({ lit, seed, hotspots, onPick, className = '', fit = 'meet' }: { lit: number; seed: string; hotspots: number; onPick: (i: number) => void; className?: string; fit?: 'meet' | 'slice' }) {
  const tilt = useTilt()
  const { rank, hot } = useMemo(() => {
    const r = mulberry(hash(seed))
    const order = WINS.map((_, i) => i).sort(() => r() - 0.5)
    const rank = new Map<number, number>()
    order.slice(0, lit).forEach((w, i) => rank.set(w, i))
    const hot = order.slice(0, lit).filter((i) => WINS[i].block === 0 && WINS[i].y < 380).slice(0, hotspots)
    return { rank, hot }
  }, [seed, lit, hotspots])

  return (
    <svg viewBox="0 0 400 470" preserveAspectRatio={fit === 'slice' ? 'xMidYMax slice' : 'xMidYMid meet'} className={className} role="img" aria-label={`Apartment block at night with ${lit} lit windows`}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B0E14" />
          <stop offset=".65" stopColor="#121a2c" />
          <stop offset="1" stopColor="#1d2238" />
        </linearGradient>
        <linearGradient id="lit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE2A6" />
          <stop offset=".55" stopColor="#FFB547" />
          <stop offset="1" stopColor="#E8952A" />
        </linearGradient>
        <linearGradient id="dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c2232" />
          <stop offset="1" stopColor="#121622" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2f3649" />
          <stop offset="1" stopColor="#252b3b" />
        </linearGradient>
        <radialGradient id="lampglow">
          <stop offset="0" stopColor="#FFB547" stopOpacity=".55" />
          <stop offset="1" stopColor="#FFB547" stopOpacity="0" />
        </radialGradient>
        <filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
        <mask id="moon"><rect width="400" height="470" fill="#fff" /><circle cx="352" cy="62" r="17" fill="#000" /></mask>
      </defs>

      <rect width="400" height="470" fill="url(#sky)" />
      <Layer tilt={tilt} depth={-3}>
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#F4EFE6" className="twinkle" style={{ animationDelay: `${s.d}s` }} />
        ))}
        <circle cx="342" cy="70" r="18" fill="#F4EFE6" opacity=".9" mask="url(#moon)" />
      </Layer>

      {/* back blocks */}
      <Layer tilt={tilt} depth={-8}>
        <rect x="6" y="210" width="116" height="250" rx="3" fill="#1A2030" />
        <rect x="298" y="170" width="102" height="290" rx="3" fill="#1A2030" />
        <rect x="330" y="150" width="6" height="20" fill="#1A2030" />
      </Layer>
      <Layer tilt={tilt} depth={-8}>
        <Windows wins={WINS} rank={rank} only={[1, 2]} />
      </Layer>

      {/* main block */}
      <Layer tilt={tilt} depth={5}>
        {/* rooftop: solar panel + water tank */}
        <path d="M126 92 L132 74 L192 74 L186 92 Z" fill="#26304a" stroke="#3b4766" strokeWidth="1" />
        <path d="M144 74 L139 92 M162 74 L157 92 M180 74 L175 92 M129 83 L189 83" stroke="#3b4766" strokeWidth=".8" />
        <rect x="236" y="70" width="5" height="22" fill="#232838" />
        <rect x="268" y="70" width="5" height="22" fill="#232838" />
        <rect x="232" y="44" width="44" height="30" rx="7" fill="#151924" />
        <path d="M236 52h36M236 60h36M236 68h36" stroke="#232838" strokeWidth="1.2" />
        <rect x="104" y="90" width="192" height="10" rx="2" fill="#343c52" />
        <rect x="110" y="98" width="180" height="362" fill="url(#wall)" />
        {Array.from({ length: 7 }, (_, f) => (
          <rect key={f} x="116" y={160 + f * 42} width="168" height="3" rx="1" fill="#3a4258" />
        ))}
        <Windows wins={WINS} rank={rank} only={[0]} />
        {/* ground floor + gate */}
        <rect x="110" y="418" width="180" height="42" fill="#20263a" />
        <rect x="178" y="424" width="44" height="36" rx="2" fill="#11141d" />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={182 + i * 7} y="426" width="2" height="34" fill="#3a4258" />
        ))}
        <circle cx="234" cy="430" r="26" fill="url(#lampglow)" />
        <circle cx="234" cy="430" r="3" fill="#FFD58A" />
        {/* tappable windows */}
        {hot.map((w, i) => {
          const win = WINS[w]
          return (
            <g
              key={w}
              role="button"
              tabIndex={0}
              aria-label={`Open apartment ${i + 1}`}
              onClick={() => onPick(i)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onPick(i))}
              className="cursor-pointer outline-none [&:focus-visible>rect:last-child]:stroke-cream"
            >
              <rect x={win.x - 7} y={win.y - 7} width={win.w + 14} height={win.h + 14} fill="transparent" />
              <motion.rect
                x={win.x - 3}
                y={win.y - 3}
                width={win.w + 6}
                height={win.h + 6}
                rx="5"
                fill="none"
                stroke="#FFD58A"
                strokeWidth="1.5"
                initial={false}
                animate={still ? { opacity: 0.9 } : { opacity: [0, 0.9, 0], scale: [0.9, 1.08, 1.15] }}
                transition={still ? { duration: 0 } : { duration: 2.2, repeat: Infinity, delay: 1.2 + i * 0.4 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
            </g>
          )
        })}
      </Layer>

      {/* street */}
      <rect x="0" y="458" width="400" height="12" fill="#0e1119" />
      <rect x="0" y="458" width="400" height="1.5" fill="#2A3142" />
    </svg>
  )
}

function Windows({ wins, rank, only }: { wins: Win[]; rank: Map<number, number>; only: number[] }) {
  return (
    <>
      <g filter="url(#blur)" aria-hidden="true">
        {wins.map((w, i) =>
          only.includes(w.block) ? (
            <motion.rect
              key={i}
              x={w.x - 4}
              y={w.y - 4}
              width={w.w + 8}
              height={w.h + 8}
              fill="#FFB547"
              initial={false}
              animate={{ opacity: rank.has(i) ? 0.45 : 0 }}
              transition={{ duration: 0.4, delay: rank.has(i) && !still ? 0.15 + rank.get(i)! * 0.035 : 0 }}
            />
          ) : null,
        )}
      </g>
      {wins.map((w, i) => {
        if (!only.includes(w.block)) return null
        const on = rank.has(i)
        return (
          <g key={i}>
            <rect x={w.x} y={w.y} width={w.w} height={w.h} rx="2" fill="url(#dark)" />
            <motion.g initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: on ? 0.3 : 0.18, delay: on && !still ? 0.15 + rank.get(i)! * 0.035 : 0 }}>
              <rect x={w.x} y={w.y} width={w.w} height={w.h} rx="2" fill="url(#lit)" />
              {w.curtain === 1 && <rect x={w.x} y={w.y} width={w.w * 0.32} height={w.h} rx="2" fill="#C9761F" opacity=".7" />}
              {w.curtain === 2 && <rect x={w.x + w.w * 0.68} y={w.y} width={w.w * 0.32} height={w.h} rx="2" fill="#C9761F" opacity=".7" />}
              {w.curtain === 3 && <rect x={w.x} y={w.y} width={w.w} height={w.h * 0.3} rx="2" fill="#C9761F" opacity=".55" />}
            </motion.g>
            <rect x={w.x + w.w / 2 - 0.5} y={w.y} width="1" height={w.h} fill="#0B0E14" opacity=".35" />
          </g>
        )
      })}
    </>
  )
}
