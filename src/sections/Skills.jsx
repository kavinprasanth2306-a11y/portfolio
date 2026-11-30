import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaHtml5, FaJs, FaPython, FaLinux, FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa'
import {
  SiTypescript,
  SiTailwindcss,
  SiGooglecloud,
  SiVite,
  SiSqlite,
  SiShopify,
  SiExpress,
} from 'react-icons/si'
import { HiShieldCheck, HiCode } from 'react-icons/hi'

const skillGroups = [
  {
    id: 'languages',
    label: 'Languages',
    skills: [
      { name: 'Python', icon: FaPython, level: 'CLI & Sec' },
      { name: 'TypeScript', icon: SiTypescript, level: 'Primary' },
      { name: 'JavaScript', icon: FaJs, level: 'Primary' },
      { name: 'C / C++', icon: HiCode, level: 'Systems' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Storefronts',
    skills: [
      { name: 'React', icon: FaReact, level: 'SPA / UI' },
      { name: 'Vite', icon: SiVite, level: 'Build' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 'Design' },
      { name: 'Shopify / Liquid', icon: SiShopify, level: 'DMPKart' },
      { name: 'HTML & CSS', icon: FaHtml5, level: 'Core' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, level: 'Runtime' },
      { name: 'Express.js', icon: SiExpress, level: 'REST API' },
      { name: 'SQLite', icon: SiSqlite, level: 'WAL DB' },
    ],
  },
  {
    id: 'sec-cloud',
    label: 'Security & Cloud',
    skills: [
      { name: 'Cyber Security', icon: HiShieldCheck, level: 'VAPT / JWPT' },
      { name: 'Kali Linux', icon: FaLinux, level: 'Pentesting' },
      { name: 'Google Cloud', icon: SiGooglecloud, level: 'Certified' },
      { name: 'Git', icon: FaGitAlt, level: 'VCS' },
    ],
  },
]

const totalCount = skillGroups.reduce((acc, g) => acc + g.skills.length, 0)

const FILTERS = [
  { id: 'all', label: `All (${totalCount})` },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'sec-cloud', label: 'Security & Cloud' },
]

export default function Skills() {
  const [filter, setFilter] = useState('all')

  const visibleSkills =
    filter === 'all'
      ? skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.label })))
      : skillGroups
          .filter((g) => g.id === filter)
          .flatMap((g) => g.skills.map((s) => ({ ...s, group: g.label })))

  return (
    <section
      id="skills"
      className="py-20 md:py-32 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 border-b border-[var(--border)]"
    >
      {/* Header + Filter Pills */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16">
        <div>
          <p className="section-index mb-3">03 / TECHNICAL ARSENAL</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold uppercase tracking-tight text-[var(--fg)] leading-[0.95]">
            Tools of
            <br />
            <span className="text-[var(--fg-muted)] font-medium">Execution.</span>
          </h2>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] w-fit">
          {FILTERS.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                data-cursor-text="filter"
                className={`relative px-3.5 py-1.5 rounded-full font-mono text-[10px] md:text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active ? 'text-[var(--inv-fg)]' : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--inv-bg)] -z-0"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Monochrome Matrix Grid */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3"
      >
          {visibleSkills.map((skill) => {
            const Icon = skill.icon
            return (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                data-cursor-text={skill.name.toLowerCase()}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] hover:border-[var(--inv-bg)] p-5 flex flex-col justify-between min-h-[126px] transition-colors duration-300"
              >
                <div className="flex items-start justify-between">
                  <Icon className="text-2xl md:text-3xl opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-muted)] group-hover:text-[var(--inv-fg)]/60">
                    {skill.level}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="font-display text-sm md:text-base font-bold uppercase tracking-tight">
                    {skill.name}
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--fg-muted)] group-hover:text-[var(--inv-fg)]/60 mt-0.5">
                    {skill.group}
                  </p>
                </div>
              </motion.div>
            )
          })}
      </motion.div>
    </section>
  )
}
