import { useId, useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate, AnimatePresence } from 'framer-motion'

const CRUMPLED_CLIP =
  'polygon(5% 4%, 17% 0%, 33% 5%, 51% 0%, 68% 5%, 85% 0%, 96% 4%, 99% 25%, 94% 50%, 99% 76%, 95% 96%, 80% 99%, 62% 94%, 45% 99%, 26% 95%, 5% 97%, 0% 74%, 5% 49%, 0% 24%)'

const FLAT_CLIP =
  'polygon(0% 0%, 17% 0%, 33% 0%, 51% 0%, 68% 0%, 85% 0%, 100% 0%, 100% 25%, 100% 50%, 100% 76%, 100% 100%, 80% 100%, 62% 100%, 45% 100%, 26% 100%, 0% 100%, 0% 74%, 0% 49%, 0% 24%)'

/**
 * Realistic 3D crumpled-paper card for Contact:
 * - Stays visibly crumpled & creased by default with a "HOVER TO UNFOLD" stamp
 * - Unfolds flat on hover/focus with 3D tilt, specular light sheen, and mouse ironing
 */
export function CrumpleReveal({ children, delay = 0, dir = 1, className = '' }) {
  const rawId = useId().replace(/:/g, '')
  const filterId = `crumble-${rawId}`
  const cardRef = useRef(null)
  const dispRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const isIroned = hovered || focused

  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const sx = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 220, damping: 26, mass: 0.4 })

  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 22 })
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 22 })

  const ironMask = useMotionTemplate`radial-gradient(circle 230px at ${sx}px ${sy}px, transparent 0%, rgba(0,0,0,0.2) 45%, black 100%)`
  const ironSheen = useMotionTemplate`radial-gradient(circle 250px at ${sx}px ${sy}px, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.06) 45%, transparent 75%)`

  useEffect(() => {
    let rafId
    const target = isIroned ? 0 : 2.2
    let current = parseFloat(dispRef.current?.getAttribute('scale') || '2.2')

    const tick = () => {
      current += (target - current) * 0.14
      if (Math.abs(target - current) < 0.04) {
        current = target
        dispRef.current?.setAttribute('scale', String(current))
        return
      }
      dispRef.current?.setAttribute('scale', current.toFixed(2))
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isIroned])

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    mx.set(x)
    my.set(y)

    const nx = (x / rect.width - 0.5) * 2
    const ny = (y / rect.height - 0.5) * 2
    rawTiltX.set(-ny * 4.5)
    rawTiltY.set(nx * 4.5)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rawTiltX.set(0)
    rawTiltY.set(0)
  }

  return (
    <div style={{ perspective: '1200px' }} className={className}>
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
              scale="5.5"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={() => setFocused(false)}
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          opacity: isIroned ? 1 : 0.96,
          scale: isIroned ? 1 : 0.96,
          rotateZ: isIroned ? 0 : -1.1 * dir,
          skewY: isIroned ? 0 : 0.8 * dir,
          clipPath: isIroned ? FLAT_CLIP : CRUMPLED_CLIP,
        }}
        transition={{
          duration: 0.58,
          delay: isIroned ? 0 : delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative will-change-transform rounded-2xl overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.18)] dark:shadow-[0_28px_70px_rgba(0,0,0,0.5)]"
      >
        {/* Real crumpled paper texture — ironed smooth under mouse & faded when typing */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: focused ? 0.1 : hovered ? 0.34 : 0.56,
            scale: isIroned ? 1 : 1.05,
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-20 bg-cover bg-center mix-blend-multiply dark:invert dark:mix-blend-screen"
          style={{
            backgroundImage: "url('/crumpled-paper.jpg')",
            WebkitMaskImage: hovered ? ironMask : 'none',
            maskImage: hovered ? ironMask : 'none',
          }}
        />

        {/* Deep crease shadow planes when crumpled */}
        <motion.div
          aria-hidden="true"
          animate={{ opacity: isIroned ? 0 : 0.85 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            backgroundImage: `
              linear-gradient(125deg, transparent 15%, rgba(0,0,0,0.12) 15.5%, transparent 24%),
              linear-gradient(235deg, transparent 35%, rgba(0,0,0,0.1) 35.5%, transparent 45%),
              linear-gradient(65deg, transparent 58%, rgba(0,0,0,0.11) 58.5%, transparent 68%)
            `,
          }}
        />

        {/* Realistic specular light sheen across paper creases */}
        {hovered && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{ background: ironSheen }}
          />
        )}

        {/* Subtle "HOVER TO UNFOLD" archival stamp when crumpled */}
        <AnimatePresence>
          {!isIroned && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="pointer-events-none absolute top-3.5 right-3.5 z-30 px-2.5 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/90 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--fg-muted)] shadow-sm"
            >
              Hover to unfold
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content & text physically warped along creases until ironed */}
        <motion.div
          animate={{
            scale: isIroned ? 1 : 0.988,
            skewX: isIroned ? 0 : 0.4 * dir,
          }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `url(#${filterId})` }}
          className="relative z-10 will-change-transform"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  )
}
