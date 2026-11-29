import { motion } from 'framer-motion'

const CRUMPLED_CLIP =
  'polygon(4% 3%, 18% 0%, 34% 4%, 52% 0%, 69% 4%, 85% 0%, 96% 3%, 99% 25%, 95% 50%, 99% 76%, 96% 97%, 80% 99%, 62% 95%, 45% 99%, 26% 96%, 4% 98%, 0% 74%, 4% 49%, 0% 24%)'

const FLAT_CLIP =
  'polygon(0% 0%, 18% 0%, 34% 0%, 52% 0%, 69% 0%, 85% 0%, 100% 0%, 100% 25%, 100% 50%, 100% 76%, 100% 100%, 80% 100%, 62% 100%, 45% 100%, 26% 100%, 0% 100%, 0% 74%, 0% 49%, 0% 24%)'

/**
 * Wraps individual content blocks/cards so they crumple when out of view
 * and smoothly unfold/open like a sheet of paper as you scroll to them.
 */
export function CrumpleReveal({ children, delay = 0, dir = 1, className = '' }) {
  return (
    <div style={{ perspective: '1000px' }} className={className}>
      <motion.div
        initial={{
          opacity: 0.15,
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
          duration: 0.72,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative will-change-transform"
      >
        {children}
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
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-10 bg-[var(--bg-subtle)] border-y border-[var(--border)]"
        style={{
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
