import { useRef } from 'react'
import { motion, useScroll, useTransform, useVelocity, useSpring } from 'framer-motion'

/**
 * Fixed viewport-edge glass fracture lines that react to scroll speed.
 * Faster scrolling branches out crisp monochrome cracks; stopping lets them settle.
 */
export function ScrollGlassOverlay() {
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVel = useSpring(scrollVelocity, { stiffness: 140, damping: 24 })

  // Map absolute scroll velocity to crack visibility & extension
  const crackOpacity = useTransform(smoothVel, [-2400, -180, 0, 180, 2400], [0.85, 0.25, 0.04, 0.25, 0.85])
  const crackScale = useTransform(smoothVel, [-2400, 0, 2400], [1.06, 0.96, 1.06])
  const shardShift = useTransform(smoothVel, [-2400, 0, 2400], [-14, 0, 14])

  return (
    <motion.div
      style={{ opacity: crackOpacity, scale: crackScale }}
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Top-left & bottom-right hairline glass fracture SVG */}
      <svg
        className="w-full h-full stroke-[var(--fg)]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        fill="none"
      >
        {/* Top-right fracture cluster */}
        <g opacity="0.35" strokeWidth="1">
          <path d="M1440 0 L1320 95 L1260 110 L1185 185" />
          <path d="M1320 95 L1365 185 L1330 250" />
          <path d="M1260 110 L1210 65 L1145 72" />
          <path d="M1365 185 L1440 215" />
        </g>

        {/* Bottom-left fracture cluster */}
        <g opacity="0.35" strokeWidth="1">
          <path d="M0 900 L115 805 L195 790 L265 710" />
          <path d="M115 805 L72 715 L105 645" />
          <path d="M195 790 L245 845 L320 855" />
          <path d="M72 715 L0 680" />
        </g>
      </svg>

      {/* Floating micro glass/paper splinters that drift with scroll momentum */}
      <motion.div
        style={{ y: shardShift }}
        className="absolute top-28 right-8 w-5 h-5 border border-[var(--fg)]/30 rotate-45 bg-[var(--bg-elevated)]/40"
      />
      <motion.div
        style={{ y: shardShift }}
        className="absolute bottom-24 left-10 w-3.5 h-6 border border-[var(--fg)]/25 -rotate-12 bg-[var(--bg-elevated)]/30"
      />
    </motion.div>
  )
}

/**
 * Scroll-driven torn-paper & shattered-glass divider between sections.
 * As the user scrolls past, interlocking monochrome shards physically split and rotate.
 */
const SHARDS = [
  { points: '0,40 160,12 240,58 90,82', dx: -48, dy: -26, rot: -10, filled: true },
  { points: '160,12 340,48 290,92 240,58', dx: -22, dy: 28, rot: 7, filled: false },
  { points: '340,48 520,8 590,62 410,88', dx: -10, dy: -32, rot: -6, filled: true },
  { points: '520,8 720,52 670,96 590,62', dx: 8, dy: 30, rot: 8, filled: false },
  { points: '720,52 910,14 970,64 790,88', dx: 16, dy: -28, rot: -9, filled: true },
  { points: '910,14 1110,50 1050,94 970,64', dx: 24, dy: 26, rot: 6, filled: false },
  { points: '1110,50 1290,10 1350,60 1180,86', dx: 36, dy: -24, rot: -8, filled: true },
  { points: '1290,10 1440,44 1440,92 1350,60', dx: 52, dy: 22, rot: 11, filled: false },
]

export function FractureDivider({ label = 'FRACTURE // 01' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Peak shatter happens in the middle of the viewport, then settles
  const shatter = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [0, 1, 1, 0])
  const crackLineScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.2, 1, 0.4])
  const labelOpacity = useTransform(scrollYProgress, [0.2, 0.5, 0.8], [0.2, 1, 0.2])

  return (
    <div
      ref={ref}
      className="relative w-full h-24 md:h-32 overflow-hidden select-none pointer-events-none flex items-center justify-center my-2"
      aria-hidden="true"
    >
      {/* Torn paper edge backdrop */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-14 bg-[var(--bg-subtle)] opacity-70"
        style={{
          clipPath:
            'polygon(0% 35%, 6% 10%, 13% 45%, 21% 15%, 29% 55%, 37% 12%, 46% 48%, 54% 18%, 63% 52%, 71% 14%, 80% 46%, 88% 12%, 95% 44%, 100% 20%, 100% 82%, 93% 95%, 85% 65%, 77% 92%, 68% 60%, 59% 96%, 50% 66%, 41% 94%, 32% 62%, 23% 95%, 15% 64%, 7% 90%, 0% 72%)',
        }}
      />

      {/* Central horizontal fracture line */}
      <motion.div
        style={{ scaleX: crackLineScale }}
        className="absolute left-0 right-0 top-1/2 h-px bg-[var(--fg)]/35 origin-center"
      />

      {/* Shattering monochrome glass/paper polygons */}
      <svg
        className="w-full h-full max-w-[1440px]"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
      >
        {SHARDS.map((shard, idx) => (
          <ShardPiece key={idx} shard={shard} shatter={shatter} />
        ))}
      </svg>

      {/* Center stamp */}
      <motion.span
        style={{ opacity: labelOpacity }}
        className="relative z-10 px-3 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--fg-muted)]"
      >
        {label}
      </motion.span>
    </div>
  )
}

function ShardPiece({ shard, shatter }) {
  const x = useTransform(shatter, [0, 1], [0, shard.dx])
  const y = useTransform(shatter, [0, 1], [0, shard.dy])
  const rotate = useTransform(shatter, [0, 1], [0, shard.rot])
  const opacity = useTransform(shatter, [0, 0.5, 1], [0.25, 0.85, 0.65])

  return (
    <motion.polygon
      points={shard.points}
      style={{ x, y, rotate, opacity, transformOrigin: 'center' }}
      fill={shard.filled ? 'var(--fg)' : 'var(--bg-elevated)'}
      fillOpacity={shard.filled ? 0.08 : 0.75}
      stroke="var(--fg)"
      strokeOpacity={0.28}
      strokeWidth="1"
    />
  )
}

