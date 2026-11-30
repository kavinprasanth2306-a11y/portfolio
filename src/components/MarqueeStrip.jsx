const PROOF_ITEMS = [
  'GOOGLE CLOUD DIGITAL LEADER (ID: 5A0EF374)',
  'JWPT CERTIFIED PENTESTER',
  '2 LIVE PRODUCTION STOREFRONTS (WAZABI · DMPKART)',
  'AVAILABLE FOR INTERNSHIPS · B.TECH CSE ’29',
]

export default function MarqueeStrip({ reverse = false }) {
  const items = reverse ? [...PROOF_ITEMS].reverse() : PROOF_ITEMS

  return (
    <div className="w-full border-y border-[var(--border)] bg-[var(--bg-elevated)] py-3.5 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        {items.map((text, idx) => (
          <div key={text} className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--fg)] flex-shrink-0" />
            <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
              {text}
            </span>
            {idx < items.length - 1 && (
              <span className="hidden xl:inline text-[var(--fg-faint)] font-mono text-[10px] ml-3">
                /
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
