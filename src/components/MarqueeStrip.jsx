import { motion } from 'framer-motion'

const ITEMS = [
  'FULL-STACK ARCHITECTURE',
  'PYTORCH & GENERATIVE AI',
  'PENETRATION TESTING (JWPT)',
  'GOOGLE CLOUD DIGITAL LEADER',
  'REACT · TYPESCRIPT · FLUTTER',
  'PRODUCTION SYSTEMS',
]

export default function MarqueeStrip({ reverse = false }) {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS]

  return (
    <div className="w-full overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)] py-3.5 select-none">
      <motion.div
        animate={{ x: reverse ? ['-33.333%', '0%'] : ['0%', '-33.333%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-8 whitespace-nowrap w-max"
      >
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.24em] text-[var(--fg-muted)]">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--fg-faint)]" />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

