import { useEffect, useState } from 'react'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import ProgressBar from './components/ProgressBar'
import MarqueeStrip from './components/MarqueeStrip'
import { PaperTearDivider } from './components/PaperCrumpleSection'
import CommandPalette from './components/CommandPalette'
import Terminal from './components/Terminal'
import ResumeViewer from './components/ResumeViewer'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

const SECTION_IDS = ['about', 'projects', 'skills', 'experience', 'contact']

function App() {
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [cursorMode, setCursorMode] = useState('funny')
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {}
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const toggleCursorMode = () => setCursorMode((m) => (m === 'funny' ? 'minimal' : 'funny'))

  // Global Cmd/Ctrl+K and Escape shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdPaletteOpen((prev) => !prev)
      }
      if (e.key === 'Escape') {
        setCmdPaletteOpen(false)
        setTerminalOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Track active section in viewport for navbar pill
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)] relative">
      <CustomCursor mode={cursorMode} />
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        cursorMode={cursorMode}
        toggleCursorMode={toggleCursorMode}
        onOpenCmd={() => setCmdPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        activeSection={activeSection}
      />
      <ProgressBar />

      <main>
        <Hero onViewResume={() => setResumeOpen(true)} />
        <MarqueeStrip />
        <About />
        <PaperTearDivider label="01 // 02 · CREASE" />
        <Projects />
        <PaperTearDivider label="02 // 03 · FOLD" />
        <Skills />
        <PaperTearDivider label="03 // 04 · CRUMPLE" />
        <Experience />
        <MarqueeStrip reverse />
        <Contact />
      </main>

      <CommandPalette
        isOpen={cmdPaletteOpen}
        onClose={() => setCmdPaletteOpen(false)}
        toggleTheme={toggleTheme}
        toggleCursorMode={toggleCursorMode}
        onOpenTerminal={() => {
          setCmdPaletteOpen(false)
          setTerminalOpen(true)
        }}
      />
      <Terminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
      <ResumeViewer isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  )
}

export default App
