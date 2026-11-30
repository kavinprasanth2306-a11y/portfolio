import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiAcademicCap, HiBadgeCheck, HiShieldCheck, HiChevronDown } from 'react-icons/hi'
import { SiGooglecloud, SiPython, SiGit, SiGithub } from 'react-icons/si'
import { FaCode } from 'react-icons/fa'
import { HiArrowUpRight } from 'react-icons/hi2'

const timelineData = [
  {
    type: 'WORK EXPERIENCE',
    title: 'Penetration Tester — Intern',
    org: 'HackersDaddy Cyber Security Solutions · London, UK (Remote)',
    period: 'Jun 2026 — Jul 2026',
    points: [
      'Audited 5+ lab web applications & REST API endpoints against OWASP Top 10 vulnerabilities (SQLi, XSS, Broken Auth, IDOR)',
      'Executed reconnaissance, automated scanning, and manual exploitation using Burp Suite, Nmap, and OWASP ZAP',
      'Authored structured VAPT remediation reports with CVSS-aligned severity ratings and reproducible PoC steps',
      'Cleared the Junior WebApp Penetration Tester (JWPT) exam; selected via the competitive "Hashes Over Roses 3.0" event',
    ],
    icon: HiShieldCheck,
  },
  {
    type: 'EDUCATION',
    title: 'B.Tech — Computer Science & Engineering',
    org: 'Karunya Institute of Technology and Sciences · Coimbatore',
    period: '2025 — 2029',
    points: [
      'Focus areas: Full-Stack Systems, Application Security, and Cloud Architecture',
      'Built and shipped 2 live production e-commerce storefronts (Wazabi & DMPKart) alongside security tooling',
    ],
    icon: HiAcademicCap,
  },
  {
    type: 'FLAGSHIP CREDENTIAL',
    title: 'Google Cloud Digital Leader',
    org: 'Google Cloud · Credential ID: 5a0ef374',
    period: 'May 2026 — May 2029',
    points: [
      'Validated in cloud infrastructure, security governance, and Google Cloud architecture strategies',
    ],
    icon: SiGooglecloud,
  },
]

const flagshipCerts = [
  {
    title: 'Google Cloud Digital Leader',
    issuer: 'Google Cloud · ID: 5a0ef374',
    date: 'Valid thru May 2029',
    icon: SiGooglecloud,
    verifyUrl: 'https://www.credential.net/',
  },
  {
    title: 'Junior WebApp Penetration Tester (JWPT)',
    issuer: 'HackersDaddy Cyber Security Solutions',
    date: 'Issued Jul 2026',
    icon: HiShieldCheck,
    verifyUrl: null,
  },
  {
    title: 'MATLAB Onramp (100% Score)',
    issuer: 'MathWorks',
    date: 'Issued Jan 2026',
    icon: FaCode,
    verifyUrl: null,
  },
]

const courseCompletions = [
  { title: 'Python Programming Fundamentals', issuer: 'DataCamp', icon: SiPython },
  { title: 'Intro to Python for Developers', issuer: 'DataCamp', icon: SiPython },
  { title: 'Intermediate Python for Developers', issuer: 'DataCamp', icon: SiPython },
  { title: 'Data Types in Python', issuer: 'DataCamp', icon: SiPython },
  { title: 'Python Toolbox', issuer: 'DataCamp', icon: SiPython },
  { title: 'GitHub Foundations', issuer: 'DataCamp', icon: SiGithub },
  { title: 'Git Fundamentals', issuer: 'DataCamp', icon: SiGit },
  { title: 'Introduction to Git', issuer: 'DataCamp', icon: SiGit },
  { title: 'Intermediate Git', issuer: 'DataCamp', icon: SiGit },
  { title: 'Advanced Git', issuer: 'DataCamp', icon: SiGit },
  { title: 'Intro to GitHub Concepts', issuer: 'DataCamp', icon: SiGithub },
  { title: 'Intermediate GitHub Concepts', issuer: 'DataCamp', icon: SiGithub },
]

export default function Experience() {
  const [tab, setTab] = useState('journey') // 'journey' | 'certs'
  const [coursesOpen, setCoursesOpen] = useState(false)

  return (
    <section
      id="experience"
      className="py-14 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 border-b border-[var(--border)]"
    >
      {/* Header + Tab Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-16">
        <div>
          <p className="section-index mb-3">04 / JOURNEY &amp; CREDENTIALS</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tight text-[var(--fg)] leading-[0.95]">
            Experience &amp;
            <br />
            <span className="text-[var(--fg-muted)] font-medium">Credentials.</span>
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] w-fit">
          {[
            { id: 'journey', label: 'Timeline (03)' },
            { id: 'certs', label: `Certifications (${flagshipCerts.length})` },
          ].map((t) => {
            const active = tab === t.id
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                data-cursor-text={t.id}
                className={`relative px-4 py-2 rounded-full font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active ? 'text-[var(--inv-fg)]' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="journey-tab-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--inv-bg)]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {tab === 'journey' ? (
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
            {timelineData.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                >
                  <div className="lg:col-span-4 flex flex-col gap-2">
                    <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                      <Icon size={13} className="text-[var(--fg)]" />
                      <span>{item.type}</span>
                    </div>
                    <p className="font-mono text-xs text-[var(--fg)]">{item.period}</p>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[var(--fg)]">
                      {item.title}
                    </h3>
                    <p className="font-mono text-xs text-[var(--fg-muted)] mt-1 mb-4">
                      {item.org}
                    </p>
                    <ul className="space-y-2">
                      {item.points.map((pt, j) => (
                        <li
                          key={j}
                          className="flex items-start gap-3 text-sm text-[var(--fg-muted)] leading-relaxed"
                        >
                          <span className="mt-2 w-1 h-1 rounded-full bg-[var(--fg)] flex-shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Flagship Industry Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {flagshipCerts.map((cert) => {
              const Icon = cert.icon
              return (
                <div
                  key={cert.title}
                  data-cursor-text="verified"
                  className="group rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] p-6 flex flex-col justify-between gap-6 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-10 h-10 rounded-xl border border-[var(--border)] group-hover:border-[var(--inv-fg)]/25 flex items-center justify-center flex-shrink-0">
                      <Icon size={19} />
                    </div>
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-[var(--border)] group-hover:border-[var(--inv-fg)]/35 hover:underline"
                      >
                        Verify <HiArrowUpRight size={11} />
                      </a>
                    ) : (
                      <span className="font-mono text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full border border-[var(--border)] group-hover:border-[var(--inv-fg)]/30">
                        CERTIFIED
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug">{cert.title}</h3>
                    <p className="font-mono text-[11px] text-[var(--fg-muted)] group-hover:text-[var(--inv-fg)]/70 mt-1">
                      {cert.issuer}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-faint)] group-hover:text-[var(--inv-fg)]/55 mt-2">
                      {cert.date}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Collapsible Course Completions Drawer */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
            <button
              onClick={() => setCoursesOpen((o) => !o)}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[var(--bg-subtle)] transition-colors"
              aria-expanded={coursesOpen}
            >
              <div className="flex items-center gap-3">
                <HiBadgeCheck size={16} className="text-[var(--fg-muted)]" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg)]">
                  Course Completions ({courseCompletions.length} · DataCamp Python &amp; Git Tracks)
                </span>
              </div>
              <HiChevronDown
                size={16}
                className={`text-[var(--fg-muted)] transition-transform duration-300 ${
                  coursesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {coursesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border-t border-[var(--border)]"
                >
                  <div className="p-4 md:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {courseCompletions.map((course) => {
                      const Icon = course.icon
                      return (
                        <div
                          key={course.title}
                          className="flex items-center gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg)]"
                        >
                          <Icon size={15} className="text-[var(--fg-muted)] flex-shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-[var(--fg)] truncate">
                              {course.title}
                            </p>
                            <p className="font-mono text-[9px] uppercase tracking-wider text-[var(--fg-muted)]">
                              {course.issuer}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </section>
  )
}
