import { motion } from 'framer-motion'

const METRICS = [
  { value: '02', label: 'Live Storefronts', note: 'Wazabi & DMPKart' },
  { value: '04', label: 'Case Studies', note: 'Web, Sec & Arch' },
  { value: '03', label: 'Core Credentials', note: 'GCP, JWPT, MATLAB' },
  { value: '2029', label: 'B.Tech CSE', note: 'Karunya Institute' },
]

export default function About() {
  return (
    <section
      id="about"
      className="py-20 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 border-b border-[var(--border)]"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
        <div>
          <p className="section-index mb-3">01 / THE STORY</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tight text-[var(--fg)] leading-[0.95]">
            Code that ships.
            <br />
            <span className="text-[var(--fg-muted)] font-medium">Security that holds.</span>
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
          COIMBATORE · INDIA
        </span>
      </div>

      {/* Editorial 12-Col Narrative */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-14 md:pb-20 border-b border-[var(--border)]"
      >
        <div className="lg:col-span-5">
          <p className="font-display text-xl sm:text-2xl md:text-3xl font-semibold leading-snug text-[var(--fg)]">
            “I care about how software feels in real hands — fast storefronts, sharp interfaces, and systems built to survive real-world audits.”
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 text-sm md:text-base text-[var(--fg-muted)] leading-relaxed">
          <p>
            I&apos;m Kavinprasanth, a full-stack developer and security-minded engineer building
            live commerce platforms like Wazabi and DMPKart alongside developer tools like
            MemSee and automated CTF security suites.
          </p>
          <p>
            Currently pursuing my B.Tech in Computer Science &amp; Engineering at Karunya
            Institute of Technology and Sciences, working across React, TypeScript, Flutter,
            and Python. I&apos;m a Google Cloud Digital Leader and a JWPT-certified penetration
            tester from HackersDaddy.
          </p>
        </div>
      </motion.div>

      {/* Monochrome Metric Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)] mt-10 md:mt-14 rounded-2xl overflow-hidden">
        {METRICS.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: idx * 0.07 }}
            data-cursor-text={item.value}
            className="group bg-[var(--bg-elevated)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] p-6 md:p-8 transition-colors duration-400 flex flex-col justify-between min-h-[150px] md:min-h-[180px]"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] group-hover:text-[var(--inv-fg)]/60">
              <span>0{idx + 1}</span>
              <span>{item.note}</span>
            </div>
            <div className="mt-6">
              <p className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
                {item.value}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] mt-2 text-[var(--fg-muted)] group-hover:text-[var(--inv-fg)]/75">
                {item.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
