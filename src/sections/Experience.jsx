import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiAcademicCap, HiBadgeCheck, HiShieldCheck } from 'react-icons/hi'
import { SiGooglecloud, SiPython, SiGit, SiGithub } from 'react-icons/si'
import { FaCode } from 'react-icons/fa'
import { CrumpleReveal } from '../components/PaperCrumpleSection'

const timelineData = [
  {
    type: 'WORK EXPERIENCE',
    title: 'Penetration Tester — Intern',
    org: 'HackersDaddy Cyber Security Solutions · London, UK (Remote)',
    period: 'Jun 2026 — Jul 2026',
    points: [
      'Performed OWASP Top 10 vulnerability assessments and full VAPT audits on real-world web application lab environments',
      'Used Burp Suite, Nmap, and OWASP ZAP for reconnaissance, scanning, and manual exploitation of security flaws',
      'Conducted API security testing and documented findings with severity ratings and remediation reports',
      'Cleared the Junior WebApp Penetration Tester (JWPT) certification exam',
      'Selected through the competitive "Hashes Over Roses 3.0" cybersecurity event',
    ],
    icon: HiShieldCheck,
  },
  {
    type: 'EDUCATION',
    title: 'B.Tech — Computer Science & Engineering',
    org: 'Karunya Institute of Technology and Sciences · Coimbatore',
    period: '2025 — 2029',
    points: [
      'Specializing in Artificial Intelligence, Deep Learning, and Full-Stack Development',
      'Building production-grade projects across web, mobile, and AI domains',
      'Active in cybersecurity communities and competitive programming',
    ],
    icon: HiAcademicCap,
  },
  {
    type: 'CERTIFICATION',
    title: 'Google Cloud Digital Leader',
    org: 'Google Cloud · Credential ID: 5a0ef374',
    period: 'May 2026 — May 2029',
    points: [
      'Certified in cloud computing concepts, Google Cloud products & services, and digital transformation strategies',
    ],
    icon: SiGooglecloud,
  },
  {
    type: 'CERTIFICATION',
    title: 'Python & Git Engineering Tracks (13 Courses)',
    org: 'DataCamp · 35+ hours completed',
    period: 'Jan 2026',
    points: [
      'Python Programming Track (6 courses) & Git/GitHub Mastery Track (7 courses)',
      'MATLAB Onramp — MathWorks (100% score)',
    ],
    icon: HiBadgeCheck,
  },
]

const certsData = [
  { title: 'Cloud Digital Leader', issuer: 'Google Cloud', icon: SiGooglecloud, featured: true },
  { title: 'JWPT Certification', issuer: 'HackersDaddy', icon: HiShieldCheck, featured: true },
  { title: 'Python Programming Fundamentals', issuer: 'DataCamp', icon: SiPython, featured: true },
  { title: 'Intro to Python for Developers', issuer: 'DataCamp', icon: SiPython },
  { title: 'Intermediate Python for Developers', issuer: 'DataCamp', icon: SiPython },
  { title: 'Data Types in Python', issuer: 'DataCamp', icon: SiPython },
  { title: 'Python Toolbox', issuer: 'DataCamp', icon: SiPython },
  { title: 'GitHub Foundations', issuer: 'DataCamp', icon: SiGithub, featured: true },
  { title: 'Git Fundamentals', issuer: 'DataCamp', icon: SiGit },
  { title: 'Introduction to Git', issuer: 'DataCamp', icon: SiGit },
  { title: 'Intermediate Git', issuer: 'DataCamp', icon: SiGit },
  { title: 'Advanced Git', issuer: 'DataCamp', icon: SiGit },
  { title: 'Intro to GitHub Concepts', issuer: 'DataCamp', icon: SiGithub },
  { title: 'Intermediate GitHub Concepts', issuer: 'DataCamp', icon: SiGithub },
  { title: 'MATLAB Onramp', issuer: 'MathWorks', icon: FaCode, featured: true },
]

export default function Experience() {
  const [tab, setTab] = useState('journey') // 'journey' | 'certs'

  return (
    <section
      id="experience"
      className="py-20 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 border-b border-[var(--border)]"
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
            { id: 'journey', label: 'Timeline (04)' },
            { id: 'certs', label: `Certifications (${certsData.length})` },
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
        <CrumpleReveal>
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
        </CrumpleReveal>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {certsData.map((cert) => {
            const Icon = cert.icon
            return (
              <div
                key={cert.title}
                data-cursor-text="verified"
                className={`group rounded-2xl border p-5 flex items-start justify-between gap-4 transition-colors duration-300 ${
                  cert.featured
                    ? 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                    : 'border-[var(--border)] bg-[var(--bg-elevated)]'
                } hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] hover:border-[var(--inv-bg)]`}
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl border border-[var(--border)] group-hover:border-[var(--inv-fg)]/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold leading-snug">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] group-hover:text-[var(--inv-fg)]/65 mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
                {cert.featured && (
                  <span className="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border border-[var(--border)] group-hover:border-[var(--inv-fg)]/30">
                    KEY
                  </span>
                )}
              </div>
            )
          })}
        </motion.div>
      )}
    </section>
  )
}
