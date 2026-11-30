import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { HiArrowDownRight, HiEye } from 'react-icons/hi2'

export default function Hero({ onViewResume }) {
  const scrollToWork = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="relative pt-24 pb-8 md:pt-28 md:pb-12 flex flex-col max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"
    >
      {/* Main Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-8 md:pb-12">
        {/* Left: Monumental Typography */}
        <div className="lg:col-span-8 min-w-0 flex flex-col">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.98] text-[clamp(1.35rem,5.2vw,4.15rem)] lg:text-[clamp(2.2rem,3.9vw,4.25rem)] text-[var(--fg)] select-none sm:whitespace-nowrap"
          >
            Kavinprasanth{' '}
            <span className="inline-block font-mono text-xs sm:text-base md:text-xl align-top tracking-normal font-medium text-[var(--fg-muted)]">
              KM
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 md:mt-4 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] w-fit font-mono text-[11px] md:text-xs uppercase tracking-[0.18em] text-[var(--fg)]"
          >
            <span aria-hidden="true" className="text-[var(--fg-muted)]">→</span>
            <span>Full-Stack &amp; Security Engineer</span>
            <span className="hidden sm:inline text-[var(--fg-muted)]">· Applied AI &amp; Cloud</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 md:mt-8 max-w-xl text-sm sm:text-base md:text-lg text-[var(--fg-muted)] leading-relaxed font-normal"
          >
            I build production web platforms with verified payment &amp; auth flows, alongside
            automated VAPT &amp; CTF security tooling — backed by Google Cloud &amp; JWPT credentials.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 md:mt-10 flex flex-wrap items-center gap-3 md:gap-4"
          >
            <button
              onClick={scrollToWork}
              data-cursor-text="let's go!"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 md:px-8 md:py-4 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:scale-[1.03] active:scale-[0.98] transition-transform duration-300"
            >
              Explore Work
              <HiArrowDownRight className="text-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              onClick={onViewResume}
              data-cursor-text="hire him?"
              className="inline-flex items-center gap-2 px-6 py-3.5 md:px-7 md:py-4 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--fg)] font-mono text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] transition-colors duration-300"
            >
              <HiEye size={15} />
              View Resume
            </button>

            <div className="flex items-center gap-2 ml-1">
              <a
                href="https://github.com/kavinprasanth2306-a11y"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                data-cursor-text="code!"
                className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--fg)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] hover:border-[var(--inv-bg)] transition-colors duration-300"
              >
                <FaGithub size={17} />
              </a>
              <a
                href="https://linkedin.com/in/Kavinprasanthkm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                data-cursor-text="connect"
                className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--fg)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] hover:border-[var(--inv-bg)] transition-colors duration-300"
              >
                <FaLinkedinIn size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Editorial Monochrome Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-4 w-full max-w-sm mx-auto lg:max-w-none flex flex-col"
        >
          <div
            data-cursor-text="that's him"
            className="group relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 overflow-hidden"
          >
            <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
              <img
                src="/profile.png"
                alt="Portrait of Kavinprasanth KM"
                width="480"
                height="520"
                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-[1.03] transition-all duration-700 ease-expo"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white font-mono text-[10px] uppercase tracking-[0.18em]">
                <span>KAVINPRASANTH.IN</span>
                <span>10.93°N 76.74°E</span>
              </div>
            </div>

            <div className="pt-3 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              <span>B.Tech CSE ’29 · Karunya</span>
              <span>JWPT · GCP</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="pt-4 border-t border-[var(--border)] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]"
      >
        <span>Scroll to explore</span>
        <span className="hidden sm:inline">Press ⌘K for command palette</span>
        <span>00 / 05</span>
      </motion.div>
    </section>
  )
}
