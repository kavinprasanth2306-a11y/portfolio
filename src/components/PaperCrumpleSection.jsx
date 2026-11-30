import { useId, useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'

const CRUMPLED_CLIP =
  'polygon(4% 3%, 18% 0%, 34% 4%, 52% 0%, 69% 4%, 85% 0%, 96% 3%, 99% 25%, 95% 50%, 99% 76%, 96% 97%, 80% 99%, 62% 95%, 45% 99%, 26% 96%, 4% 98%, 0% 74%, 4% 49%, 0% 24%)'

const FLAT_CLIP =
  'polygon(0% 0%, 18% 0%, 34% 0%, 52% 0%, 69% 0%, 85% 0%, 100% 0%, 100% 25%, 100% 50%, 100% 76%, 100% 100%, 80% 100%, 62% 100%, 45% 100%, 26% 100%, 0% 100%, 0% 74%, 0% 49%, 0% 24%)'

/**
 * Wraps content blocks/cards:
 * - Unfolds from a crumpled paper state on scroll
 * - Text & content physically warp along paper creases via SVG feDisplacementMap
 * - Moving the mouse irons out both the paper texture and the text smoothly
 */
export function CrumpleReveal({ children, delay = 0, dir = 1, className = '' }) {
  const rawId = useId().replace(/:/g, '')
  const filterId = `crumble-${rawId}`
  const cardRef = useRef(null)
  const dispRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const sx = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.35 })
  const sy = useSpring(my, { stiffness: 260, damping: 28, mass: 0.35 })

  const ironMask = useMotionTemplate`radial-gradient(circle 180px at ${sx}px ${sy}px, transparent 0%, rgba(0,0,0,0.25) 48%, black 100%)`
  const ironSheen = useMotionTemplate`radial-gradient(circle 160px at ${sx}px ${sy}px, rgba(255,255,255,0.24) 0%, transparent 72%)`

  // Smoothly animate SVG displacement scale: 4.5 (crumpled text) <-> 0 (ironed crisp text)
  useEffect(() => {
    let rafId
    const target = hovered ? 0 : 4.5
    let current = parseFloat(dispRef.current?.getAttribute('scale') || '4.5')

    const tick = () => {
      current += (target - current) * 0.16
      if (Math.abs(target - current) < 0.05) {
        current = target
        dispRef.current?.setAttribute('scale', String(current))
        return
      }
      dispRef.current?.setAttribute('scale', current.toFixed(2))
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [hovered])

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    mx.set(e.clientX - rect.left)
    my.set(e.clientY - rect.top)
  }

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      {/* Per-card SVG paper-crumble displacement filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.022 0.032"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="4.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMouseMove}
        initial={{
          opacity: 0.2,
          scale: 0.86,
          rotateX: 20,
          rotateZ: -2.8 * dir,
          skewY: 2.2 * dir,
          clipPath: CRUMPLED_CLIP,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateZ: 0,
          skewY: 0,
          clipPath: FLAT_CLIP,
        }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative will-change-transform rounded-2xl overflow-hidden group/paper"
      >
        {/* Real crumpled paper texture — ironed smooth wherever the mouse goes */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.75, scale: 1.12, rotate: 2 * dir }}
          whileInView={{ opacity: 0.42, scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-20 bg-cover bg-center mix-blend-multiply dark:invert dark:mix-blend-screen dark:opacity-25"
          style={{
            backgroundImage: "url('/crumpled-paper.jpg')",
            WebkitMaskImage: hovered ? ironMask : 'none',
            maskImage: hovered ? ironMask : 'none',
          }}
        />

        {/* Warm-iron light sheen following the mouse */}
        {hovered && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{ background: ironSheen }}
          />
        )}

        {/* Content & text physically warped along paper creases until ironed by the mouse */}
        <motion.div
          animate={{
            scale: hovered ? 1 : 0.992,
            skewX: hovered ? 0 : 0.35 * dir,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `url(#${filterId})` }}
          className="relative z-10 will-change-transform"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}

/**
 * Layered deckled torn-paper seam divider between sections.
 */
export function PaperTearDivider({ label = 'FOLIO // 01' }) {
  return (
    <div
      className="relative w-full h-14 md:h-20 overflow-hidden select-none pointer-events-none flex items-center justify-center"
      aria-hidden="true"
    >
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-[42%] h-10 bg-[var(--fg)]/10"
        style={{
          clipPath:
            'polygon(0% 35%, 6% 10%, 13% 45%, 21% 15%, 29% 55%, 37% 12%, 46% 48%, 54% 18%, 63% 52%, 71% 14%, 80% 46%, 88% 12%, 95% 44%, 100% 20%, 100% 82%, 93% 95%, 85% 65%, 77% 92%, 68% 60%, 59% 96%, 50% 66%, 41% 94%, 32% 62%, 23% 95%, 15% 64%, 7% 90%, 0% 72%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-10 bg-[var(--bg-subtle)] border-y border-[var(--border)] bg-cover bg-center"
        style={{
          backgroundImage: "url('/crumpled-paper.jpg')",
          clipPath:
            'polygon(0% 35%, 6% 10%, 13% 45%, 21% 15%, 29% 55%, 37% 12%, 46% 48%, 54% 18%, 63% 52%, 71% 14%, 80% 46%, 88% 12%, 95% 44%, 100% 20%, 100% 82%, 93% 95%, 85% 65%, 77% 92%, 68% 60%, 59% 96%, 50% 66%, 41% 94%, 32% 62%, 23% 95%, 15% 64%, 7% 90%, 0% 72%)',
        }}
      />
      <span className="relative z-10 px-3.5 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] font-mono text-[9px] uppercase tracking-[0.25em] text-[var(--fg-muted)] shadow-sm">
        {label}
      </span>
    </div>
  )
}
