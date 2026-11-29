import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

const CLICK_WORDS = ['SQUISH!', 'FLAT!', 'OWIE!', 'BOOP!', 'BONK!', 'CRITICAL HIT!']
const HOVER_QUIPS = ['DO IT!!', 'I DARE U', 'click pls', 'spicy 👀', 'free ram?', 'touch it']
const ANGRY_QUIPS = ['STOP POKING!', '911?!', 'I QUIT!!', 'VIOLENCE >:[', 'BRO CHILL']
const IDLE_GAGS = ['ded.', 'battery 1%', 'hire him pls', '*stares*', 'hello??', 'zzZ']
const SCROLL_QUIPS = ['my knees!', 'WEEEE!!', 'crushed!!', 'too fast!']
const HOLD_QUIPS = ['HEAVY!!', 'LET GO!', 'im stuck!!', 'halp >_<']
const TYPE_QUIPS = ['*clack*', 'tap tap!', 'cookin...', 'typey typey', 'words!!']

export default function CustomCursor({ mode = 'funny' }) {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mood, setMood] = useState('normal') // 'normal' | 'hover' | 'fast' | 'dizzy' | 'sleepy' | 'click' | 'hold' | 'angry' | 'text' | 'flip' | 'panic' | 'photo'
  const [quip, setQuip] = useState('')
  const [blink, setBlink] = useState(false)
  const [tongue, setTongue] = useState(false)
  const [typingPulse, setTypingPulse] = useState(false)
  const [handToggle, setHandToggle] = useState(0)
  const [tilt, setTilt] = useState(0)
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 })
  const [clickBurst, setClickBurst] = useState(null)

  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const buddyX = useSpring(rawX, { stiffness: 320, damping: 21, mass: 0.4 })
  const buddyY = useSpring(rawY, { stiffness: 320, damping: 21, mass: 0.4 })

  const lastPos = useRef({ x: 0, y: 0, t: Date.now() })
  const idleTimer = useRef(null)
  const fastTimer = useRef(null)
  const tempTimer = useRef(null)
  const holdTimer = useRef(null)
  const scrollCooldown = useRef(0)
  const clickTimestamps = useRef([])
  const burstId = useRef(0)

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (isCoarse) return
    setEnabled(true)
    document.body.classList.add('custom-cursor-active')
    return () => {
      document.body.classList.remove('custom-cursor-active')
    }
  }, [])

  // Natural periodic blink
  useEffect(() => {
    if (!enabled) return
    const interval = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 130)
    }, 3100)
    return () => clearInterval(interval)
  }, [enabled])

  useEffect(() => {
    if (!enabled) return

    const resetIdle = () => {
      clearTimeout(idleTimer.current)
      idleTimer.current = setTimeout(() => {
        setMood((prev) =>
          prev === 'hover' ||
          prev === 'text' ||
          prev === 'angry' ||
          prev === 'flip' ||
          prev === 'photo' ||
          prev === 'hold'
            ? prev
            : 'sleepy'
        )
        setQuip(IDLE_GAGS[Math.floor(Math.random() * IDLE_GAGS.length)])
      }, 2400)
    }

    const onMove = (e) => {
      if (!visible) setVisible(true)
      rawX.set(e.clientX)
      rawY.set(e.clientY)

      const now = Date.now()
      const dx = e.clientX - lastPos.current.x
      const dy = e.clientY - lastPos.current.y
      const dt = Math.max(now - lastPos.current.t, 8)
      const speed = Math.hypot(dx, dy) / dt

      const mag = Math.hypot(dx, dy) || 1
      setPupilOffset({
        x: Math.max(-3, Math.min(3, (dx / mag) * 3)),
        y: Math.max(-3, Math.min(3, (dy / mag) * 3)),
      })

      setTilt(Math.max(-22, Math.min(22, dx * 0.8)))
      lastPos.current = { x: e.clientX, y: e.clientY, t: now }

      if (speed > 4.2 && mood !== 'hold') {
        setMood('dizzy')
        setQuip('MY BRAIN!!')
        clearTimeout(fastTimer.current)
        fastTimer.current = setTimeout(() => {
          setMood((m) => (m === 'dizzy' ? 'normal' : m))
          setQuip('')
          setTilt(0)
        }, 480)
      } else if (
        speed > 2.2 &&
        mood !== 'hover' &&
        mood !== 'text' &&
        mood !== 'angry' &&
        mood !== 'dizzy' &&
        mood !== 'flip' &&
        mood !== 'photo' &&
        mood !== 'hold'
      ) {
        setMood('fast')
        setQuip('NYOOOOM!')
        clearTimeout(fastTimer.current)
        fastTimer.current = setTimeout(() => {
          setMood((m) => (m === 'fast' ? 'normal' : m))
          setQuip('')
          setTilt(0)
        }, 280)
      } else if (mood === 'sleepy') {
        setMood('normal')
        setQuip('')
      }

      resetIdle()
    }

    const onOver = (e) => {
      const target = e.target
      if (!target || !target.closest) return

      const inputEl = target.closest('input, textarea')
      if (inputEl) {
        setMood('text')
        setQuip('typey typey')
        setTongue(false)
        return
      }

      const customEl = target.closest('[data-cursor-text]')
      if (customEl) {
        setMood('hover')
        setQuip(customEl.getAttribute('data-cursor-text') || '')
        setTongue(Math.random() < 0.3)
        return
      }

      const interactive = target.closest('a, button, [role="button"]')
      if (interactive) {
        setMood('hover')
        setQuip(HOVER_QUIPS[Math.floor(Math.random() * HOVER_QUIPS.length)])
        setTongue(Math.random() < 0.35)
        return
      }

      if (target.tagName === 'IMG') {
        setMood('photo')
        setQuip('caught in 4k')
        setTongue(false)
        return
      }

      setTongue(false)
      setMood((m) =>
        m === 'angry' || m === 'dizzy' || m === 'flip' || m === 'panic' || m === 'hold' ? m : 'normal'
      )
      setQuip((q) =>
        mood === 'angry' || mood === 'dizzy' || mood === 'flip' || mood === 'panic' || mood === 'hold'
          ? q
          : ''
      )
    }

    const onDown = (e) => {
      const inInput = e.target?.closest?.('input, textarea')
      if (inInput) {
        setMood('text')
        setQuip('typing!')
        setTypingPulse(true)
        setTimeout(() => setTypingPulse(false), 140)
        const id = ++burstId.current
        setClickBurst({ id, x: e.clientX, y: e.clientY, word: '*tap*', extra: false })
        setTimeout(() => {
          setClickBurst((prev) => (prev?.id === id ? null : prev))
        }, 420)
        return
      }

      const now = Date.now()
      clickTimestamps.current = [...clickTimestamps.current.filter((t) => now - t < 1200), now]

      const isRapid = clickTimestamps.current.length >= 3
      const word = isRapid
        ? ANGRY_QUIPS[Math.floor(Math.random() * ANGRY_QUIPS.length)]
        : CLICK_WORDS[Math.floor(Math.random() * CLICK_WORDS.length)]

      if (isRapid) {
        setMood('angry')
        setQuip(word)
        clearTimeout(tempTimer.current)
        tempTimer.current = setTimeout(() => {
          setMood('normal')
          setQuip('')
        }, 950)
      } else {
        setMood('click')
        clearTimeout(holdTimer.current)
        holdTimer.current = setTimeout(() => {
          setMood('hold')
          setQuip(HOLD_QUIPS[Math.floor(Math.random() * HOLD_QUIPS.length)])
        }, 320)
      }

      const id = ++burstId.current
      setClickBurst({ id, x: e.clientX, y: e.clientY, word, extra: false })
      setTimeout(() => {
        setClickBurst((prev) => (prev?.id === id ? null : prev))
      }, 520)
    }

    const onUp = () => {
      clearTimeout(holdTimer.current)
      setMood((m) => {
        if (m === 'hold') {
          setQuip('')
          return 'normal'
        }
        return m === 'click' ? 'normal' : m
      })
    }

    const onDblClick = (e) => {
      setMood('flip')
      setQuip('PARKOUR!')
      const id = ++burstId.current
      setClickBurst({ id, x: e.clientX, y: e.clientY, word: 'WOO!', extra: true })
      setTimeout(() => {
        setClickBurst((prev) => (prev?.id === id ? null : prev))
      }, 600)
      clearTimeout(tempTimer.current)
      tempTimer.current = setTimeout(() => {
        setMood('normal')
        setQuip('')
      }, 700)
    }

    const onContext = () => {
      setMood('panic')
      setQuip('NO SNOOPING!')
      clearTimeout(tempTimer.current)
      tempTimer.current = setTimeout(() => {
        setMood('normal')
        setQuip('')
      }, 950)
    }

    const onCopy = () => {
      setMood('panic')
      setQuip('YOINKED!')
      clearTimeout(tempTimer.current)
      tempTimer.current = setTimeout(() => {
        setMood('normal')
        setQuip('')
      }, 850)
    }

    const onScroll = () => {
      const now = Date.now()
      if (now - scrollCooldown.current < 2200) return
      if (Math.random() > 0.4) return
      scrollCooldown.current = now
      if (mood === 'normal' || mood === 'sleepy') {
        setQuip(SCROLL_QUIPS[Math.floor(Math.random() * SCROLL_QUIPS.length)])
        setTimeout(() => {
          setQuip((q) => (SCROLL_QUIPS.includes(q) ? '' : q))
        }, 700)
      }
    }

    const onKeyDown = (e) => {
      const active = document.activeElement
      if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
        setMood('text')
        setHandToggle((h) => (h === 0 ? 1 : 0))
        setTypingPulse(true)
        setTimeout(() => setTypingPulse(false), 110)
        if (Math.random() < 0.35 || !TYPE_QUIPS.includes(quip)) {
          setQuip(TYPE_QUIPS[Math.floor(Math.random() * TYPE_QUIPS.length)])
        }
      }
    }

    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('dblclick', onDblClick)
    window.addEventListener('contextmenu', onContext)
    document.addEventListener('copy', onCopy)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('dblclick', onDblClick)
      window.removeEventListener('contextmenu', onContext)
      document.removeEventListener('copy', onCopy)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      clearTimeout(idleTimer.current)
      clearTimeout(fastTimer.current)
      clearTimeout(tempTimer.current)
      clearTimeout(holdTimer.current)
    }
  }, [enabled, visible, mood, rawX, rawY])

  if (!enabled || !visible) return null

  if (mode === 'minimal') {
    return (
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ x: rawX, y: rawY }}
      >
        <motion.div
          animate={{ scale: mood === 'click' ? 0.65 : mood === 'hover' ? 2 : 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 28 }}
          className="w-3.5 h-3.5 rounded-full bg-white"
        />
      </motion.div>
    )
  }

  const isHover = mood === 'hover'
  const isClick = mood === 'click'
  const isHold = mood === 'hold'
  const isFast = mood === 'fast'
  const isDizzy = mood === 'dizzy'
  const isSleepy = mood === 'sleepy'
  const isAngry = mood === 'angry'
  const isText = mood === 'text'
  const isFlip = mood === 'flip'
  const isPanic = mood === 'panic'
  const isPhoto = mood === 'photo'

  const getBodyShape = () => {
    if (isAngry) return '12% 12% 12% 12%'
    if (isHover) return '22% 78% 22% 78% / 78% 22% 78% 22%'
    if (isPhoto) return '16% 16% 16% 16%'
    if (isFast) return '70% 30% 70% 30% / 40% 60% 40% 60%'
    if (isSleepy) return '50% 50% 30% 30% / 65% 65% 35% 35%'
    if (isClick || isHold) return '38% 62% 40% 60% / 55% 45% 55% 45%'
    if (isDizzy) return '30% 70% 42% 58% / 58% 32% 68% 42%'
    return '44% 56% 52% 48% / 48% 44% 56% 52%'
  }

  const sparks = clickBurst?.extra
    ? [
        { dx: -28, dy: -24 },
        { dx: 28, dy: -22 },
        { dx: -24, dy: 26 },
        { dx: 26, dy: 24 },
        { dx: 0, dy: -32 },
        { dx: 0, dy: 30 },
      ]
    : [
        { dx: -20, dy: -16 },
        { dx: 20, dy: -14 },
        { dx: -16, dy: 20 },
        { dx: 18, dy: 18 },
      ]

  return (
    <>
      <AnimatePresence>
        {clickBurst && (
          <div key={clickBurst.id} className="fixed inset-0 pointer-events-none z-[9998]">
            <motion.span
              initial={{ opacity: 1, y: clickBurst.y - 16, x: clickBurst.x + 14, scale: 0.65, rotate: -10 }}
              animate={{ opacity: 0, y: clickBurst.y - 48, scale: 1.08, rotate: 8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.48, ease: 'easeOut' }}
              className="fixed top-0 left-0 font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] border border-[var(--border-strong)] shadow-md"
            >
              {clickBurst.word}
            </motion.span>
            {sparks.map((s, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 1, x: clickBurst.x, y: clickBurst.y, scale: 1, rotate: 0 }}
                animate={{
                  opacity: 0,
                  x: clickBurst.x + s.dx,
                  y: clickBurst.y + s.dy,
                  scale: 0.2,
                  rotate: 90,
                }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="fixed top-0 left-0 w-2 h-2 bg-[var(--fg)]"
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Zero-lag precision pointer dot */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        className="fixed top-0 left-0 pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      >
        <div
          className={`rounded-full bg-white transition-transform duration-150 ${
            isHover ? 'w-2.5 h-2.5 scale-125' : 'w-2 h-2'
          }`}
        />
      </motion.div>

      {/* Shape-shifting spring-physics funny companion */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{ x: buddyX, y: buddyY }}
      >
        <div className="relative translate-x-3.5 translate-y-3.5">
          <motion.div
            animate={{
              borderRadius: getBodyShape(),
              scaleX: isClick
                ? 1.54
                : isHold
                ? [1.32, 1.38, 1.32]
                : isFast
                ? 1.35
                : isHover
                ? 1.14
                : isSleepy
                ? 1.24
                : isPanic
                ? 1.2
                : 1,
              scaleY: isClick
                ? 0.48
                : isHold
                ? [0.68, 0.62, 0.68]
                : isFast
                ? 0.72
                : isHover
                ? 1.14
                : isSleepy
                ? [0.76, 0.84, 0.76]
                : 1,
              y: 0,
              rotate: isFlip
                ? 360
                : isDizzy
                ? [0, -24, 24, -16, 0]
                : isAngry
                ? [-10, 10, -10, 0]
                : isHold
                ? [-4, 4, -4, 4]
                : tilt,
            }}
            transition={
              isFlip
                ? { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
                : isHold
                ? { duration: 0.25, repeat: Infinity }
                : isSleepy
                ? { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                : { type: 'spring', stiffness: 460, damping: 20 }
            }
            className="w-10 h-10 bg-[var(--inv-bg)] border border-[var(--border-strong)] shadow-[0_8px_24px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center relative"
          >
            {(isAngry || isDizzy || isHold) && (
              <span className="absolute -top-1 -right-1 w-2 h-2.5 rounded-full bg-[var(--inv-bg)] border border-[var(--inv-fg)] animate-bounce" />
            )}

            {isAngry && (
              <div className="flex items-center gap-2 -mb-0.5">
                <span className="w-2.5 h-[1.5px] bg-[var(--inv-fg)] rotate-[28deg]" />
                <span className="w-2.5 h-[1.5px] bg-[var(--inv-fg)] -rotate-[28deg]" />
              </div>
            )}

            {/* Eyes */}
            <div className="flex items-center gap-1.5 mt-0.5">
              {[0, 1].map((eye) => (
                <div
                  key={eye}
                  className="w-2.5 h-2.5 rounded-full bg-[var(--inv-fg)] flex items-center justify-center overflow-hidden"
                >
                  {isSleepy || blink ? (
                    <div className="w-2 h-[1.5px] bg-[var(--inv-bg)] rounded-full" />
                  ) : isDizzy ? (
                    <span className="text-[7px] font-mono font-bold text-[var(--inv-bg)] leading-none">@</span>
                  ) : isClick || isHold ? (
                    <span className="text-[7px] font-mono font-bold text-[var(--inv-bg)] leading-none">
                      {eye === 0 ? '>' : '<'}
                    </span>
                  ) : (
                    <motion.div
                      animate={{
                        x: isText ? 0 : pupilOffset.x,
                        y: isText ? 2 : pupilOffset.y,
                        scale: isPanic ? 0.5 : isFast ? 0.65 : isHover ? 1.25 : 1,
                      }}
                      transition={{ duration: 0.06 }}
                      className="w-1.5 h-1.5 rounded-full bg-[var(--inv-bg)]"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Mouth + :P tongue */}
            <div className="mt-1 relative flex items-center justify-center">
              {isSleepy ? (
                <div className="w-1.5 h-1.5 rounded-full border border-[var(--inv-fg)]" />
              ) : isPanic ? (
                <div className="w-2.5 h-2.5 rounded-full border border-[var(--inv-fg)]" />
              ) : isDizzy ? (
                <div className="w-3 h-1 border-b border-[var(--inv-fg)] rounded-full" />
              ) : isAngry || isHold ? (
                <div className="w-3 h-1.5 rounded-t-full border-t border-[var(--inv-fg)]" />
              ) : isFast ? (
                <div className="w-2 h-2 rounded-full bg-[var(--inv-fg)]" />
              ) : isHover ? (
                <div className="relative">
                  <div className="w-3.5 h-1.5 rounded-b-full bg-[var(--inv-fg)]" />
                  {tongue && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-1 w-1.5 h-1.5 rounded-b-full bg-[var(--inv-fg)] opacity-85" />
                  )}
                </div>
              ) : (
                <div className="w-2.5 h-[1.5px] rounded-full bg-[var(--inv-fg)]" />
              )}
            </div>
          </motion.div>

          {/* Animated typing hands + mini keyboard when in a typing box */}
          <AnimatePresence>
            {isText && (
              <motion.div
                initial={{ opacity: 0, y: -2, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -2, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="relative flex flex-col items-center -mt-1.5 pointer-events-none"
              >
                {/* Left & Right little hands */}
                <div className="flex items-center justify-between w-9 px-0.5 z-10">
                  <motion.div
                    animate={{
                      y: typingPulse && handToggle === 0 ? 3.5 : 0,
                      rotate: typingPulse && handToggle === 0 ? -18 : -6,
                    }}
                    transition={{ duration: 0.07 }}
                    className="w-2.5 h-2.5 rounded-full bg-[var(--inv-bg)] border border-[var(--inv-fg)] shadow-sm"
                  />
                  <motion.div
                    animate={{
                      y: typingPulse && handToggle === 1 ? 3.5 : 0,
                      rotate: typingPulse && handToggle === 1 ? 18 : 6,
                    }}
                    transition={{ duration: 0.07 }}
                    className="w-2.5 h-2.5 rounded-full bg-[var(--inv-bg)] border border-[var(--inv-fg)] shadow-sm"
                  />
                </div>
                {/* Tiny monochrome keyboard */}
                <div className="w-11 h-2.5 -mt-1 rounded-sm bg-[var(--inv-bg)] border border-[var(--border-strong)] flex items-center justify-around px-1 shadow-sm">
                  {[0, 1, 2, 3].map((k) => (
                    <span
                      key={k}
                      className="w-1.5 h-[2px] rounded-full bg-[var(--inv-fg)] opacity-80"
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Speech bubble */}
          <AnimatePresence>
            {quip && (
              <motion.div
                key={quip}
                initial={{ opacity: 0, scale: 0.75, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.75, y: 4 }}
                transition={{ duration: 0.14 }}
                className="absolute left-11 -top-1 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] border border-[var(--border-strong)] font-mono text-[9px] font-semibold tracking-wide shadow-md"
              >
                {quip}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  )
}
