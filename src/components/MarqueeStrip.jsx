const PROOF_ITEMS = [
  { value: '02', label: 'Live Storefronts (Wazabi · DMPKart)' },
  { value: 'JWPT', label: 'Certified WebApp Pentester' },
  { value: 'GCP', label: 'Cloud Digital Leader (5a0ef374)' },
  { value: '2029', label: 'B.Tech CSE · Karunya Institute' },
]

export default function MarqueeStrip() {
  return (
    <div className="w-full border-y border-[var(--border)] bg-[var(--bg-elevated)] py-3.5 px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {PROOF_ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-2.5 min-w-0">
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--fg)] flex-shrink-0">
              {item.value}
            </span>
            <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-[var(--fg-muted)] sm:truncate">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
