import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineTerminal, HiOutlineDownload } from 'react-icons/hi'

const navLinks = [
  { num: '01', name: 'Story', href: '#about' },
  { num: '02', name: 'Work', href: '#projects' },
  { num: '03', name: 'Arsenal', href: '#skills' },
  { num: '04', name: 'Journey', href: '#experience' },
  { num: '05', name: 'Contact', href: '#contact' },
]

export default function Navbar({
  theme,
  toggleTheme,
  cursorMode,
  toggleCursorMode,
  onOpenCmd,
  onOpenTerminal,
  activeSection,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setTimeStr(fmt)
      } catch {
        setTimeStr('IST')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-xl"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-14 md:h-16 flex items-center justify-between gap-4">
          {/* Brand + Live Location Clock */}
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="#top"
              onClick={(e) => scrollTo(e, '#top')}
              data-cursor-text="top!"
              className="font-display font-extrabold text-sm md:text-base tracking-tight uppercase text-[var(--fg)] whitespace-nowrap"
            >
              KP<span className="text-[var(--fg-muted)] font-normal">.IN</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--fg-muted)] border-l border-[var(--border)] pl-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--fg)] animate-pulse" />
              COIMBATORE · {timeStr || 'IST'}
            </span>
          </div>

          {/* Desktop Center Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const id = link.href.replace('#', '')
              const isActive = activeSection === id
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  data-cursor-text={link.name.toLowerCase()}
                  className={`relative px-3 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[var(--inv-fg)]'
                      : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--inv-bg)] -z-10"
                    />
                  )}
                  <span className="opacity-50 mr-1">{link.num}</span>
                  {link.name}
                </a>
              )
            })}
          </nav>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1.5 md:gap-2">
            <a
              href="/resume.pdf"
              download="Kavinprasanth_KM_Resume.pdf"
              data-cursor-text="save pdf!"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-mono text-[10px] uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
              title="Download Resume PDF"
              aria-label="Download Resume PDF"
            >
              <HiOutlineDownload size={12} />
              <span>Resume</span>
            </a>

            <button
              onClick={toggleCursorMode}
              data-cursor-text={cursorMode === 'funny' ? 'boring?' : 'fun mode!'}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--border-strong)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
              title="Toggle Funny / Minimal Cursor"
              aria-label="Toggle cursor mode"
            >
              <span>{cursorMode === 'funny' ? '◔ FUN' : '· MIN'}</span>
            </button>

            <button
              onClick={onOpenTerminal}
              data-cursor-text="hack!"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--border-strong)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
              title="Open Interactive Terminal"
              aria-label="Open Terminal"
            >
              <HiOutlineTerminal size={13} />
              <span className="hidden lg:inline">CLI</span>
            </button>

            <button
              onClick={onOpenCmd}
              data-cursor-text="⌘K"
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--border-strong)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
              aria-label="Open Command Palette"
            >
              <span>⌘K</span>
            </button>

            <button
              onClick={toggleTheme}
              data-cursor-text={theme === 'dark' ? 'lights on' : 'dark mode'}
              className="px-3 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg)] transition-colors"
              aria-label="Invert Theme"
            >
              {theme === 'dark' ? '◐ B/W' : '◑ W/B'}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden w-9 h-9 rounded-full border border-[var(--border)] flex flex-col items-center justify-center gap-1.5 text-[var(--fg)]"
              aria-label="Toggle Navigation Menu"
              aria-expanded={menuOpen}
            >
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? 'rotate-45 translate-y-[4.5px]' : ''
                }`}
              />
              <span
                className={`w-4 h-[1.5px] bg-current transition-transform duration-300 ${
                  menuOpen ? '-rotate-45 -translate-y-[4.5px]' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 pt-20 px-6 pb-8 bg-[var(--bg)] flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="py-5 flex items-baseline justify-between group"
                >
                  <span className="font-display text-3xl font-bold uppercase tracking-tight text-[var(--fg)]">
                    {link.name}
                  </span>
                  <span className="font-mono text-xs text-[var(--fg-muted)]">{link.num}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-[var(--border)] gap-2">
              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  download="Kavinprasanth_KM_Resume.pdf"
                  className="font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-semibold"
                >
                  Resume ↓
                </a>
                <button
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenTerminal()
                  }}
                  className="font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-full border border-[var(--border)] text-[var(--fg)]"
                >
                  &gt;_ CLI
                </button>
              </div>
              <span className="font-mono text-[10px] text-[var(--fg-muted)] uppercase tracking-widest">
                Coimbatore · IN
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
