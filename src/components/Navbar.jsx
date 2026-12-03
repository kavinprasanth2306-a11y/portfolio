import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineTerminal, HiOutlineDownload, HiOutlineAdjustments } from 'react-icons/hi'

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
  const [toolsOpen, setToolsOpen] = useState(false)
  const toolsRef = useRef(null)

  useEffect(() => {
    const onOutside = (e) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target)) {
        setToolsOpen(false)
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => scrollTo(e, '#top')}
            data-cursor-text="top!"
            className="font-display font-extrabold text-sm md:text-base tracking-tight uppercase text-[var(--fg)] whitespace-nowrap"
          >
            KP<span className="text-[var(--fg-muted)] font-normal">.IN</span>
          </a>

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

          {/* Right Controls: Resume + Grouped Tools / ⌘K */}
          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download="Kavinprasanth_KM_Resume.pdf"
              data-cursor-text="save pdf!"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-mono text-[10px] uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity"
              title="Download Resume PDF"
              aria-label="Download Resume PDF"
            >
              <HiOutlineDownload size={12} />
              <span>Resume</span>
            </a>

            {/* Compact Tools / ⌘K Dropdown */}
            <div ref={toolsRef} className="relative hidden sm:block">
              <button
                onClick={() => setToolsOpen((o) => !o)}
                data-cursor-text="tools"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] hover:border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg)] transition-colors"
                aria-expanded={toolsOpen}
                aria-label="Open Tools Menu"
              >
                <HiOutlineAdjustments size={13} />
                <span>Tools</span>
                <span className="text-[var(--fg-muted)]">· ⌘K</span>
              </button>

              <AnimatePresence>
                {toolsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-52 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] shadow-2xl p-1.5 space-y-1 z-50"
                  >
                    <button
                      onClick={() => {
                        setToolsOpen(false)
                        onOpenCmd()
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl font-mono text-[11px] text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-colors"
                    >
                      <span>Command Palette</span>
                      <span className="text-[var(--fg-muted)]">⌘K</span>
                    </button>
                    <button
                      onClick={() => {
                        setToolsOpen(false)
                        onOpenTerminal()
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl font-mono text-[11px] text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <HiOutlineTerminal size={13} /> Terminal CLI
                      </span>
                      <span className="text-[var(--fg-muted)]">&gt;_</span>
                    </button>
                    <button
                      onClick={toggleTheme}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl font-mono text-[11px] text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-colors"
                    >
                      <span>Theme</span>
                      <span className="text-[var(--fg-muted)]">
                        {theme === 'dark' ? '◐ B/W' : '◑ W/B'}
                      </span>
                    </button>
                    <button
                      onClick={toggleCursorMode}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl font-mono text-[11px] text-[var(--fg)] hover:bg-[var(--bg-elevated)] transition-colors"
                    >
                      <span>Cursor</span>
                      <span className="text-[var(--fg-muted)]">
                        {cursorMode === 'funny' ? '◔ Buddy' : '· Minimal'}
                      </span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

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
                <button
                  onClick={toggleTheme}
                  className="font-mono text-xs uppercase tracking-widest px-3 py-2 rounded-full border border-[var(--border)] text-[var(--fg)]"
                >
                  {theme === 'dark' ? '◐' : '◑'}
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
