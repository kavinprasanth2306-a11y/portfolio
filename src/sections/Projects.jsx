import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowUpRight, HiXMark, HiArrowLeft, HiArrowRight, HiLink, HiCheck } from 'react-icons/hi2'
import { FaGithub } from 'react-icons/fa'

const projectsData = [
  {
    id: 'wazabi',
    num: '01',
    title: 'Wazabi',
    category: 'Production E-Commerce',
    year: '2026',
    mockup: '/projects/wazabi.png',
    metrics: ['6 Categories', 'HMAC-SHA256 Webhooks', 'JWT Stateless Auth', 'Live @ wazabi.in'],
    problem:
      'Needed a production e-commerce platform with verified Razorpay payment processing, stateless JWT authentication, and custom admin analytics — not a mock storefront.',
    architecture:
      'React + TypeScript SPA with Framer Motion UI, Express.js REST API, SQLite (WAL mode) persistence, and Razorpay server-side order + HMAC-SHA256 signature verification.',
    decisions:
      'Selected SQLite with WAL mode for zero-config single-node deployment (with a clean schema ready for PostgreSQL migration under higher write concurrency) and stateless JWT auth over server sessions.',
    outcome:
      'Live in production at wazabi.in — processes verified INR transactions across 6 product categories with full cart, wishlist, order tracking, and admin inventory controls.',
    link: 'https://wazabi.in',
    tech: ['React', 'TypeScript', 'Express', 'SQLite', 'Razorpay'],
  },
  {
    id: 'dmpkart',
    num: '02',
    title: 'DMPKart',
    category: 'Live E-Commerce Storefront',
    year: '2026',
    mockup: '/projects/dmpkart.jpg',
    metrics: ['Live Storefront', 'Mobile-First Checkout', 'Structured SEO', 'D2C Apparel'],
    problem:
      'Needed a fast, conversion-focused D2C storefront for maternity wear, pregnancy gowns, and women’s comfort apparel with effortless mobile discovery.',
    architecture:
      'Production Shopify storefront at dmpkart.com with customized Liquid templates, structured product collections, OpenGraph/SEO metadata, and mobile-optimized checkout.',
    decisions:
      'Optimized hero/product image payloads, streamlined collection navigation, and tuned meta tags for high-intent maternity & women’s wear search discovery.',
    outcome:
      'Live in production at dmpkart.com — serving real customers with structured catalog browsing, cart state, and end-to-end online ordering.',
    link: 'https://dmpkart.com',
    tech: ['Shopify', 'Liquid', 'E-Commerce', 'SEO'],
  },
  {
    id: 'ctf-toolkit',
    num: '03',
    title: 'CTF Toolkit',
    category: 'Offensive Security CLI',
    year: '2026',
    mockup: null,
    metrics: ['4-Stage Pipeline', 'Nmap + SQLMap', 'XSS / LFI Checks', 'Auto Markdown Report'],
    problem:
      'CTF competitions and initial VAPT recon require chaining 10+ CLI tools manually. Needed a unified pipeline from reconnaissance to structured reporting.',
    architecture:
      'Modular Python CLI chaining 4 stages: Recon (Nmap port/service scan, subdomain enum), Web (SQLMap, XSS/LFI probes), Crypto (hash/encoding cracking), and Markdown report export.',
    decisions:
      'Wrapped battle-tested Nmap and SQLMap binaries behind a config-driven Python orchestrator with one-click auto_solve scripts instead of reimplementing scanners.',
    outcome:
      'Automates end-to-end recon, web vulnerability probing, hash cracking, and audit report generation from a single command.',
    link: 'https://github.com/kavinprasanth2306-a11y',
    tech: ['Python', 'Nmap', 'SQLMap', 'Kali Linux', 'VAPT'],
  },
  {
    id: 'memsee',
    num: '04',
    title: 'MemSee',
    category: 'CPU Architecture + Gemini AI',
    year: '2026',
    mockup: null,
    metrics: ['6 Addressing Modes', 'Real-Time Datapath', 'Gemini AI Explainer', 'React + TS'],
    problem:
      'Computer architecture students struggle to trace effective address calculations and CPU register transfers from static textbook diagrams.',
    architecture:
      'React + TypeScript SPA with Tailwind CSS simulating IR, ALU, MAR, and Memory buses step-by-step, paired with Google Gemini AI for contextual explanations.',
    decisions:
      'Built custom SVG datapath animations instead of Canvas for crisp scaling and accessibility, and integrated Gemini AI for step-level instruction breakdowns.',
    outcome:
      'Interactive CPU learning tool supporting 6 addressing modes with live register/memory visualization and AI-assisted explanations.',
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

  if (project.id === 'ctf-toolkit') {
    return (
      <div className="w-full h-full bg-[#0a0a0a] text-[#f5f5f3] p-5 flex flex-col justify-between font-mono text-[10px]">
        <div className="flex items-center justify-between opacity-60">
          <span>CTF_AUTOSOLVE.PY</span>
          <span>[4-STAGE CLI]</span>
        </div>
        <div className="space-y-1.5 my-auto leading-relaxed">
          <p className="opacity-90">$ ctf-cli --target 10.10.14.2 --auto</p>
          <p className="opacity-60">[+] STAGE 1 NMAP: 22/ssh, 80/http, 443/https</p>
          <p className="opacity-60">[+] STAGE 2 SQLMAP: boolean-blind verified</p>
          <p className="opacity-60">[+] STAGE 3 CRYPTO: hash cracked in 0.42s</p>
          <p className="text-white font-semibold">[✓] STAGE 4 REPORT: ./out/audit.md</p>
        </div>
        <div className="border-t border-white/15 pt-2 flex justify-between opacity-60">
          <span>RECON → WEB → CRYPTO → REPORT</span>
          <span>CLI</span>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full bg-[#0a0a0a] text-[#f5f5f3] p-5 flex flex-col justify-between font-mono text-[10px]">
      <div className="flex items-center justify-between opacity-60">
        <span>MEMSEE // CPU DATAPATH</span>
        <span>6 ADDRESSING MODES</span>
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
        <span>INTERACTIVE SIM</span>
      </div>
    </div>
  )
}

export default function Projects() {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [selectedIdx, setSelectedIdx] = useState(() => {
    if (typeof window === 'undefined') return null
    const match = window.location.pathname.match(/^\/work\/([a-z0-9-]+)\/?$/i)
    if (match) {
      const idx = projectsData.findIndex((p) => p.id === match[1].toLowerCase())
      return idx !== -1 ? idx : null
    }
    return null
  })
  const [copiedLink, setCopiedLink] = useState(false)
  const closeBtnRef = useRef(null)

  const selectedProject = selectedIdx !== null ? projectsData[selectedIdx] : null

  // Sync URL with /work/:slug for shareable case-study routes
  useEffect(() => {
    if (selectedProject) {
      const targetPath = `/work/${selectedProject.id}`
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ projectId: selectedProject.id }, '', targetPath)
      }
      document.title = `${selectedProject.title} — Case Study | Kavinprasanth KM`
    } else if (window.location.pathname.startsWith('/work/')) {
      window.history.pushState({}, '', '/#projects')
      document.title = 'Kavinprasanth KM | Full-Stack & Security Engineer'
    }
  }, [selectedProject])

  useEffect(() => {
    const onPopState = () => {
      const match = window.location.pathname.match(/^\/work\/([a-z0-9-]+)\/?$/i)
      if (match) {
        const idx = projectsData.findIndex((p) => p.id === match[1].toLowerCase())
        setSelectedIdx(idx !== -1 ? idx : null)
      } else {
        setSelectedIdx(null)
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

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

  const copyCaseStudyUrl = () => {
    if (!selectedProject) return
    const url = `${window.location.origin}/work/${selectedProject.id}`
    navigator.clipboard?.writeText(url)
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 1800)
  }

  return (
    <section
      id="projects"
      className="py-14 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 border-b border-[var(--border)] relative"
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
          Click any project to inspect architecture, verifiable metrics, and shareable /work/ route.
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

                <p className="text-sm text-[var(--fg-muted)] leading-relaxed pl-0 sm:pl-8 md:pl-10 max-w-xl">
                  {project.problem}
                </p>

                {project.mockup && (
                  <div className="lg:hidden aspect-[16/9] rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-subtle)] my-1">
                    <img
                      src={project.mockup}
                      alt={`${project.title} preview`}
                      className="w-full h-full object-cover grayscale contrast-110"
                      loading="lazy"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pl-0 sm:pl-8 md:pl-10 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-full border border-[var(--border)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--fg)] transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-wider text-[var(--fg)] group-hover:border-[var(--fg)] transition-colors">
                      View Details
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor-text={project.link.includes('github') ? 'repo!' : 'live!'}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-mono text-[10px] uppercase tracking-wider font-semibold hover:opacity-85 transition-opacity"
                    >
                      {project.link.includes('github') ? (
                        <>
                          <FaGithub size={11} /> GitHub ↗
                        </>
                      ) : (
                        <>Live Site ↗</>
                      )}
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Sticky Live Preview Stage (Desktop — only shows hovered project) */}
        <div className="hidden lg:block lg:col-span-5 sticky top-24">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 overflow-hidden">
            <div className="aspect-[16/11] rounded-xl overflow-hidden border border-[var(--border)] relative bg-[var(--bg-subtle)]">
              <AnimatePresence mode="wait">
                {hoveredIdx !== null ? (
                  <motion.div
                    key={projectsData[hoveredIdx].id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full h-full"
                  >
                    <ProjectPreviewVisual project={projectsData[hoveredIdx]} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle-preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-2"
                  >
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                      ← Hover any project
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-faint)]">
                      Live preview appears here
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-3 px-1 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              <span>
                {hoveredIdx !== null
                  ? `PREVIEW · ${projectsData[hoveredIdx].title}`
                  : 'PREVIEW · IDLE'}
              </span>
              <span>CLICK ROW FOR CASE STUDY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Modal (/work/:slug) */}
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
                  <span>/work/{selectedProject.id}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={copyCaseStudyUrl}
                    className="px-3 h-8 rounded-full border border-[var(--border)] flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] transition-colors"
                    aria-label="Copy shareable case study URL"
                  >
                    {copiedLink ? <HiCheck size={13} /> : <HiLink size={13} />}
                    <span>{copiedLink ? 'Copied' : 'Share'}</span>
                  </button>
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

                {/* Quantified Metrics Strip */}
                <div className="flex flex-wrap gap-2">
                  {selectedProject.metrics.map((m) => (
                    <span
                      key={m}
                      className="px-3 py-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--fg)]"
                    >
                      {m}
                    </span>
                  ))}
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
