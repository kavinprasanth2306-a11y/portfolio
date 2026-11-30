import { useId, useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion'

const CRUMPLED_CLIP =
  'polygon(4% 3%, 18% 0%, 34% 4%, 52% 0%, 69% 4%, 85% 0%, 96% 3%, 99% 25%, 95% 50%, 99% 76%, 96% 97%, 80% 99%, 62% 95%, 45% 99%, 26% 96%, 4% 98%, 0% 74%, 4% 49%, 0% 24%)'

const FLAT_CLIP =
  'polygon(0% 0%, 18% 0%, 34% 0%, 52% 0%, 69% 0%, 85% 0%, 100% 0%, 100% 25%, 100% 50%, 100% 76%, 100% 100%, 80% 100%, 62% 100%, 45% 100%, 26% 100%, 0% 100%, 0% 74%, 0% 49%, 0% 24%)'

/**
 * Realistic 3D crumpled-paper card for Contact:
 * - Physical 3D tilt + dynamic shadow following the cursor
 * - Real-time specular light sheen across the paper creases
 * - Smooth ironing-out of both paper texture & SVG-warped text on hover or input focus
 */
export function CrumpleReveal({ children, delay = 0, dir = 1, className = '' }) {
  const rawId = useId().replace(/:/g, '')
  const filterId = `crumble-${rawId}`
  const cardRef = useRef(null)
  const dispRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)

  const isIroned = hovered || focused

  // Smooth mouse coordinates for ironing & specular light
  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const sx = useSpring(mx, { stiffness: 220, damping: 26, mass: 0.4 })
  const sy = useSpring(my, { stiffness: 220, damping: 26, mass: 0.4 })

  // Realistic 3D paper tilt driven by cursor position
  const rawTiltX = useMotionValue(0)
  const rawTiltY = useMotionValue(0)
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 22 })
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 22 })

  const ironMask = useMotionTemplate`radial-gradient(circle 220px at ${sx}px ${sy}px, transparent 0%, rgba(0,0,0,0.22) 45%, black 100%)`
  const ironSheen = useMotionTemplate`radial-gradient(circle 240px at ${sx}px ${sy}px, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 45%, transparent 75%)`

  // Smoothly animate SVG text displacement: 4.5 (crumpled) <-> 0 (ironed flat)
  useEffect(() => {
    let rafId
    const target = isIroned ? 0 : 4.5
    let current = parseFloat(dispRef.current?.getAttribute('scale') || '4.5')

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
      {/* Per-card SVG paper-crumble displacement filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-4%" y="-4%" width="108%" height="108%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.02 0.03"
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
          opacity: isIroned ? 1 : 0.94,
          scale: isIroned ? 1 : 0.91,
          rotateZ: isIroned ? 0 : -2.2 * dir,
          skewY: isIroned ? 0 : 1.6 * dir,
          clipPath: isIroned ? FLAT_CLIP : CRUMPLED_CLIP,
        }}
        transition={{
          duration: 0.55,
          delay: isIroned ? 0 : delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative will-change-transform rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.16)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
      >
        {/* Real crumpled paper texture — ironed smooth under mouse & faded when typing */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: focused ? 0.12 : hovered ? 0.36 : 0.48,
            scale: isIroned ? 1 : 1.03,
          }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-20 bg-cover bg-center mix-blend-multiply dark:invert dark:mix-blend-screen"
          style={{
            backgroundImage: "url('/crumpled-paper.jpg')",
            WebkitMaskImage: hovered ? ironMask : 'none',
            maskImage: hovered ? ironMask : 'none',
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

        {/* Content & text physically warped along creases until ironed */}
        <motion.div
          animate={{
            scale: isIroned ? 1 : 0.992,
            skewX: isIroned ? 0 : 0.3 * dir,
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
