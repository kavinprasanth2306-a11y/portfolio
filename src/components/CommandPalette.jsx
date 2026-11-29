import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiSearch,
  HiMoon,
  HiCode,
  HiHome,
  HiUser,
  HiCollection,
  HiBriefcase,
  HiChat,
  HiExternalLink,
  HiClipboardCopy,
  HiCursorClick,
} from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaTerminal } from 'react-icons/fa'

const ACTIONS = [
  { id: 'home', label: 'Go to Top / Index', icon: HiHome, target: '#top', category: 'Navigation' },
  { id: 'about', label: 'Go to Story', icon: HiUser, target: '#about', category: 'Navigation' },
  { id: 'projects', label: 'Go to Selected Work', icon: HiCollection, target: '#projects', category: 'Navigation' },
  { id: 'skills', label: 'Go to Arsenal', icon: HiCode, target: '#skills', category: 'Navigation' },
  { id: 'journey', label: 'Go to Journey & Certs', icon: HiBriefcase, target: '#experience', category: 'Navigation' },
  { id: 'contact', label: 'Go to Contact', icon: HiChat, target: '#contact', category: 'Navigation' },

  { id: 'copy-email', label: 'Copy Email Address', icon: HiClipboardCopy, action: 'copy-email', category: 'Actions' },
  { id: 'toggle-theme', label: 'Invert Black / White Theme', icon: HiMoon, action: 'toggle-theme', category: 'Actions' },
  { id: 'toggle-cursor', label: 'Toggle Funny / Minimal Cursor', icon: HiCursorClick, action: 'toggle-cursor', category: 'Actions' },
  { id: 'terminal', label: 'Open Terminal CLI', icon: FaTerminal, action: 'terminal', category: 'Actions' },

  { id: 'github', label: 'Open GitHub', icon: FaGithub, url: 'https://github.com/kavinprasanth2306-a11y', category: 'Links' },
  { id: 'linkedin', label: 'Open LinkedIn', icon: FaLinkedinIn, url: 'https://linkedin.com/in/Kavinprasanthkm', category: 'Links' },
  { id: 'wazabi', label: 'Open Wazabi.in', icon: HiExternalLink, url: 'https://wazabi.in', category: 'Links' },
]

export default function CommandPalette({
  isOpen,
  onClose,
  toggleTheme,
  toggleCursorMode,
  onOpenTerminal,
}) {
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const filtered = query
    ? ACTIONS.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))
    : ACTIONS

  useEffect(() => {
    setSelectedIdx(0)
  }, [query])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIdx(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIdx((prev) => Math.min(prev + 1, filtered.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIdx((prev) => Math.max(prev - 1, 0))
      } else if (e.key === 'Enter' && filtered[selectedIdx]) {
        executeAction(filtered[selectedIdx])
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, selectedIdx, filtered])

  const executeAction = (action) => {
    onClose()
    if (action.target) {
      if (action.target === '#top') window.scrollTo({ top: 0, behavior: 'smooth' })
      else document.querySelector(action.target)?.scrollIntoView({ behavior: 'smooth' })
    } else if (action.action === 'copy-email') {
      navigator.clipboard?.writeText('kavinprasanth2306@gmail.com')
    } else if (action.action === 'toggle-theme') {
      toggleTheme?.()
    } else if (action.action === 'toggle-cursor') {
      toggleCursorMode?.()
    } else if (action.action === 'terminal') {
      onOpenTerminal?.()
    } else if (action.url) {
      window.open(action.url, '_blank')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[101] w-[92vw] max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
              <HiSearch className="text-[var(--fg-muted)]" size={16} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to section..."
                className="flex-1 bg-transparent text-sm text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:outline-none font-mono"
              />
              <kbd className="font-mono text-[10px] px-2 py-0.5 rounded border border-[var(--border)] text-[var(--fg-muted)]">
                ESC
              </kbd>
            </div>

            <div ref={listRef} className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-[var(--fg-muted)]">
                  No matching commands.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon
                  const isSelected = idx === selectedIdx
                  return (
                    <button
                      key={item.id}
                      onClick={() => executeAction(item)}
                      onMouseEnter={() => setSelectedIdx(idx)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-colors ${
                        isSelected
                          ? 'bg-[var(--inv-bg)] text-[var(--inv-fg)]'
                          : 'text-[var(--fg)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={15} className={isSelected ? 'opacity-100' : 'opacity-60'} />
                        <span className="text-xs font-medium">{item.label}</span>
                      </div>
                      <span
                        className={`font-mono text-[9px] uppercase tracking-widest ${
                          isSelected ? 'opacity-70' : 'text-[var(--fg-muted)]'
                        }`}
                      >
                        {item.category}
                      </span>
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
