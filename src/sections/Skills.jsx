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
      { name: 'Python', icon: FaPython, note: 'CLI & Sec' },
      { name: 'TypeScript', icon: SiTypescript, note: 'Primary' },
      { name: 'JavaScript', icon: FaJs, note: 'Primary' },
      { name: 'C / C++', icon: HiCode, note: 'Systems' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Storefronts',
    skills: [
      { name: 'React', icon: FaReact, note: 'SPA / UI' },
      { name: 'Vite', icon: SiVite, note: 'Build' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, note: 'Design' },
      { name: 'Shopify / Liquid', icon: SiShopify, note: 'DMPKart' },
      { name: 'HTML & CSS', icon: FaHtml5, note: 'Core' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    skills: [
      { name: 'Node.js', icon: FaNodeJs, note: 'Runtime' },
      { name: 'Express.js', icon: SiExpress, note: 'REST API' },
      { name: 'SQLite', icon: SiSqlite, note: 'WAL DB' },
    ],
  },
  {
    id: 'sec-cloud',
    label: 'Security & Cloud',
    skills: [
      { name: 'Cyber Security', icon: HiShieldCheck, note: 'VAPT / JWPT' },
      { name: 'Kali Linux', icon: FaLinux, note: 'Pentesting' },
      { name: 'Google Cloud', icon: SiGooglecloud, note: 'Certified' },
      { name: 'Git', icon: FaGitAlt, note: 'VCS' },
    ],
  },
]

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-14 md:py-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 border-b border-[var(--border)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
        <div>
          <p className="section-index mb-2">03 / TECHNICAL ARSENAL</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-[var(--fg)] leading-[0.95]">
            Tools of <span className="text-[var(--fg-muted)] font-medium">Execution.</span>
          </h2>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
          4 CATEGORIES · BACKED BY PRODUCTION WORK
        </span>
      </div>

      {/* Compact 4-Column Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--border)]">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--fg)]">
                {group.label}
              </span>
              <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                0{group.skills.length}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              {group.skills.map((skill) => {
                const Icon = skill.icon
                return (
                  <div
                    key={skill.name}
                    data-cursor-text={skill.name.toLowerCase()}
                    className="group flex items-center justify-between px-3 py-2 rounded-xl border border-transparent hover:border-[var(--border)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] transition-colors duration-200"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="text-base opacity-80 group-hover:opacity-100 flex-shrink-0" />
                      <span className="font-display text-xs md:text-sm font-semibold truncate">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--fg-muted)] group-hover:text-[var(--inv-fg)]/65 flex-shrink-0 ml-2">
                      {skill.note}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
