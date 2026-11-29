import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowUpRight, HiXMark, HiArrowLeft, HiArrowRight } from 'react-icons/hi2'
import { FaGithub } from 'react-icons/fa'
import { CrumpleReveal } from '../components/PaperCrumpleSection'

const projectsData = [
  {
    id: 'wazabi',
    num: '01',
    title: 'Wazabi',
    category: 'Production E-Commerce',
    year: '2026',
    mockup: '/projects/wazabi.png',
    problem:
      'Needed a production-grade e-commerce platform with real payment processing, user auth, and admin controls — not just a mock storefront.',
    architecture:
      'React + TypeScript frontend with Framer Motion animations, Express.js backend with JWT auth, SQLite database, and Razorpay payment gateway integration.',
    decisions:
      'Chose SQLite over Postgres for zero-config deployment. Used JWT over sessions for stateless auth. Built a custom admin dashboard instead of using a CMS.',
    outcome:
      'Live at wazabi.in — handles real INR transactions, 6 product categories, full cart-to-checkout flow, and admin analytics.',
    link: 'https://wazabi.in',
    tech: ['React', 'TypeScript', 'Express', 'Razorpay'],
  },
  {
    id: 'dmpkart',
    num: '02',
    title: 'DMPKart',
    category: 'Live E-Commerce Storefront',
    year: '2026',
    mockup: '/projects/dmpkart.jpg',
    problem:
      'Needed a fast, conversion-focused D2C storefront for maternity wear, pregnancy gowns, and women’s comfort apparel with effortless mobile browsing.',
    architecture:
      'Production Shopify storefront at dmpkart.com with custom theme styling, structured product collections, SEO metadata, and mobile-first checkout.',
    decisions:
      'Optimized product imagery, collection filtering, and search-engine metadata for high-intent maternity & women’s wear discovery across India.',
    outcome:
      'Live in production at dmpkart.com — serving real customers with a clean catalog, cart, and end-to-end online ordering.',
    link: 'https://dmpkart.com',
    tech: ['Shopify', 'E-Commerce', 'Liquid', 'SEO'],
  },
  {
    id: 'ctf-toolkit',
    num: '03',
    title: 'CTF Toolkit',
    category: 'Offensive Security CLI',
    year: '2026',
    mockup: null,
    problem:
      'CTF competitions require running 10+ tools manually. Needed an automation pipeline that chains recon -> exploitation -> crypto -> reporting in one CLI.',
    architecture:
      'Modular Python CLI with separate modules for recon (Nmap, subdomain enum), web (SQLi, XSS, LFI), crypto (encodings, hashes), and auto-solve pipelines.',
    decisions:
      'Wrapped Nmap and SQLMap instead of reimplementing. Added auto_solve.bat/sh for one-click execution. Config-driven so tools can be swapped without code changes.',
    outcome:
      'Complete CTF automation suite — port scan, directory bust, SQL inject, XSS detect, hash crack, and generate reports, all from a single command.',
    link: 'https://github.com/kavinprasanth2306-a11y',
    tech: ['Python', 'Nmap', 'SQLMap', 'Cyber Sec'],
  },
  {
    id: 'memsee',
    num: '04',
    title: 'MemSee',
    category: 'CPU Architecture + AI',
    year: '2026',
    mockup: null,
    problem:
      'Students struggle to understand CPU addressing modes from textbooks. Needed an interactive tool that visualizes data flow in real-time.',
    architecture:
      'React 19 + TypeScript SPA with Tailwind CSS. Simulates IR, ALU, MAR, and Memory components. Integrated Google Gemini AI for contextual explanations.',
    decisions:
      'Used React 19 for concurrent rendering. Chose Gemini AI over OpenAI for free tier. Built custom SVG animations instead of Canvas for accessibility.',
    outcome:
      'Interactive learning tool with real-time CPU simulation, AI-powered insights, and support for 6 addressing modes. Used in coursework.',
    link: 'https://github.com/kavinprasanth2306-a11y',
    tech: ['React', 'TypeScript', 'Gemini AI', 'Vite'],
  },
]

function ProjectPreviewVisual({ project }) {
  if (project.mockup) {
    return (
      <img
        src={project.mockup}
        alt={`Kavinprasanth KM project — ${project.title}`}
        className="w-full h-full object-cover grayscale contrast-110"
        loading="lazy"
      />
    )
  }

  if (project.id === 'dmpkart') {
    return (
      <div className="w-full h-full bg-[#0a0a0a] text-[#f5f5f3] p-5 flex flex-col justify-between font-mono">
        <div className="flex items-center justify-between text-[10px] opacity-60">
          <span>HTTPS://DMPKART.COM</span>
          <span>LIVE STORE</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto py-3">
          {['CATALOG', 'CART · 03', 'CHECKOUT'].map((item, i) => (
            <div
              key={item}
              className={`rounded-lg border p-3 flex flex-col justify-between min-h-[72px] ${
                i === 1 ? 'border-white/50 bg-white/10' : 'border-white/20 bg-white/5'
              }`}
            >
              <span className="text-[9px] opacity-50">0{i + 1}</span>
              <span className="text-[10px] font-semibold tracking-wider">{item}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] border-t border-white/15 pt-2 opacity-70">
          <span>DMPKART.COM</span>
          <span>PRODUCTION ↗</span>
        </div>
      </div>
    )
  }

  if (project.id === 'ctf-toolkit') {
    return (
      <div className="w-full h-full bg-[#0a0a0a] text-[#f5f5f3] p-5 flex flex-col justify-between font-mono text-[10px]">
        <div className="flex items-center justify-between opacity-60">
          <span>CTF_AUTOSOLVE.PY</span>
          <span>[ROOT]</span>
        </div>
        <div className="space-y-1.5 my-auto leading-relaxed">
          <p className="opacity-90">$ ctf-cli --target 10.10.14.2 --auto</p>
          <p className="opacity-60">[+] NMAP: 22/ssh, 80/http, 443/https</p>
          <p className="opacity-60">[+] SQLMAP: payload verified (boolean)</p>
          <p className="opacity-60">[+] HASH: cracked in 0.42s</p>
          <p className="text-white font-semibold">[✓] REPORT GENERATED: ./out/audit.md</p>
        </div>
        <div className="border-t border-white/15 pt-2 flex justify-between opacity-60">
          <span>RECON → EXPLOIT → REPORT</span>
          <span>CLI v2</span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full bg-[#0a0a0a] text-[#f5f5f3] p-5 flex flex-col justify-between font-mono text-[10px]">
      <div className="flex items-center justify-between opacity-60">
        <span>MEMSEE // CPU DATAPATH</span>
        <span>6 MODES</span>
      </div>
      <div className="grid grid-cols-3 gap-2 my-auto">
        {['IR [0x4A]', 'ALU [ADD]', 'MAR [0xFF]'].map((node) => (
          <div
            key={node}
            className="border border-white/25 rounded-lg p-2.5 text-center bg-white/5"
          >
            {node}
          </div>
        ))}
      </div>
      <div className="border-t border-white/15 pt-2 flex justify-between opacity-60">
        <span>GEMINI AI EXPLAINER</span>
        <span>LIVE SIM</span>
      </div>
    </div>
  )
}

export default function Projects() {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [selectedIdx, setSelectedIdx] = useState(null)
  const closeBtnRef = useRef(null)

  const selectedProject = selectedIdx !== null ? projectsData[selectedIdx] : null

  useEffect(() => {
    if (selectedIdx === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null)
      if (e.key === 'ArrowRight') setSelectedIdx((i) => (i + 1) % projectsData.length)
      if (e.key === 'ArrowLeft') setSelectedIdx((i) => (i - 1 + projectsData.length) % projectsData.length)
    }
    window.addEventListener('keydown', onKey)
    setTimeout(() => closeBtnRef.current?.focus(), 80)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx])

  return (
    <section
      id="projects"
      className="py-20 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 border-b border-[var(--border)] relative"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16">
        <div>
          <p className="section-index mb-3">02 / SELECTED WORK</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tight text-[var(--fg)] leading-[0.95]">
            Shipped
            <br />
            <span className="text-[var(--fg-muted)] font-medium">Artifacts.</span>
          </h2>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)] max-w-xs">
          Click any project to inspect architecture, engineering trade-offs, and outcomes.
        </p>
      </div>

      {/* Interactive Split Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Project Rows */}
        <div className="lg:col-span-7 border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {projectsData.map((project, idx) => {
            const isHovered = hoveredIdx === idx
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setSelectedIdx(idx)}
                data-cursor-text="inspect!"
                className="group py-6 md:py-8 cursor-pointer flex flex-col gap-3 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-baseline gap-4 md:gap-6">
                    <span className="font-mono text-xs text-[var(--fg-muted)]">
                      {project.num}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[var(--fg)] group-hover:translate-x-2 transition-transform duration-300 ease-expo">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)] mt-1">
                        {project.category} · {project.year}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isHovered
                        ? 'bg-[var(--inv-bg)] text-[var(--inv-fg)] border-[var(--inv-bg)] rotate-45'
                        : 'text-[var(--fg)]'
                    }`}
                  >
                    <HiArrowUpRight size={16} />
                  </span>
                </div>

                <p className="text-sm text-[var(--fg-muted)] leading-relaxed pl-8 md:pl-10 max-w-xl">
                  {project.problem}
                </p>

                <div className="flex flex-wrap gap-2 pl-8 md:pl-10 pt-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full border border-[var(--border)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--fg)] transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Sticky Live Preview Stage (Desktop) */}
        <div className="hidden lg:block lg:col-span-5 sticky top-24">
          <CrumpleReveal dir={-1}>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 overflow-hidden">
            <div className="aspect-[16/11] rounded-xl overflow-hidden border border-[var(--border)] relative bg-[var(--bg-subtle)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredIdx !== null ? projectsData[hoveredIdx].id : projectsData[0].id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <ProjectPreviewVisual
                    project={hoveredIdx !== null ? projectsData[hoveredIdx] : projectsData[0]}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pt-3 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              <span>
                PREVIEW · {(hoveredIdx !== null ? projectsData[hoveredIdx] : projectsData[0]).title}
              </span>
              <span>CLICK ROW FOR CASE STUDY</span>
            </div>
            </div>
          </CrumpleReveal>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10"
            onClick={() => setSelectedIdx(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-5 md:px-8 py-4 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md">
                <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  <span>{selectedProject.num}</span>
                  <span>/</span>
                  <span className="text-[var(--fg)]">{selectedProject.title}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setSelectedIdx((i) => (i - 1 + projectsData.length) % projectsData.length)
                    }
                    className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] transition-colors"
                    aria-label="Previous project"
                  >
                    <HiArrowLeft size={14} />
                  </button>
                  <button
                    onClick={() => setSelectedIdx((i) => (i + 1) % projectsData.length)}
                    className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] transition-colors"
                    aria-label="Next project"
                  >
                    <HiArrowRight size={14} />
                  </button>
                  <button
                    ref={closeBtnRef}
                    onClick={() => setSelectedIdx(null)}
                    className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] transition-colors ml-1"
                    aria-label="Close modal"
                  >
                    <HiXMark size={16} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-5 md:p-8 space-y-6">
                <div className="aspect-[16/8] w-full rounded-xl overflow-hidden border border-[var(--border)]">
                  <ProjectPreviewVisual project={selectedProject} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight">
                      {selectedProject.title}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)] mt-1">
                      {selectedProject.category} · {selectedProject.year}
                    </p>
                  </div>

                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-text="open!"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-mono text-xs uppercase tracking-[0.16em] font-semibold hover:opacity-90 transition-opacity"
                  >
                    {selectedProject.link.includes('github') ? (
                      <>
                        <FaGithub size={14} /> View Source
                      </>
                    ) : (
                      <>
                        Visit Live <HiArrowUpRight size={14} />
                      </>
                    )}
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { label: '01 · Problem', text: selectedProject.problem },
                    { label: '02 · Architecture', text: selectedProject.architecture },
                    { label: '03 · Key Decisions', text: selectedProject.decisions },
                    { label: '04 · Outcome', text: selectedProject.outcome },
                  ].map((block) => (
                    <div
                      key={block.label}
                      className="p-5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] mb-2">
                        {block.label}
                      </p>
                      <p className="text-sm text-[var(--fg)] leading-relaxed">{block.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
