import { Search, ArrowLeft, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export function PageHeader({ kicker, title, subtitle, icon: Icon, children }) {
  return (
    <header className="relative mb-10 overflow-hidden rounded-3xl border border-emerald-300/10 bg-gradient-to-br from-[#143325] via-[#0c1e15] to-[#09150f] px-6 py-8 sm:px-10 sm:py-10">
      <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-10 h-24 w-24 animate-glow rounded-full bg-gold/10 blur-3xl" />
      <div className="relative flex flex-wrap items-center gap-5">
        {Icon && (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-gold/25 bg-gold/5 text-gold shadow-inner">
            <Icon size={30} strokeWidth={1.5} />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="heading-kicker mb-2">{kicker}</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--c-heading)] sm:text-[2.6rem] sm:leading-tight">
            {title}
          </h1>
          {subtitle && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist/80 sm:text-base">{subtitle}</p>}
        </div>
        {children}
      </div>
    </header>
  )
}

export function SectionTitle({ children, note, icon: Icon }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <h2 className="section-title flex items-center gap-3">
        {Icon && <Icon size={22} className="text-gold" strokeWidth={1.6} />}
        {children}
      </h2>
      {note && <span className="text-xs uppercase tracking-[0.18em] text-mist/50">{note}</span>}
    </div>
  )
}

export function Badge({ children, color = 'var(--c-gold)', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] ${className}`}
      style={{
        color,
        borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
        background: `color-mix(in srgb, ${color} 8%, transparent)`,
      }}
    >
      {children}
    </span>
  )
}

export function Stat({ label, value, icon: Icon, accent = 'var(--c-leaf)' }) {
  return (
    <div className="panel panel-hover flex items-center gap-4 p-4">
      {Icon && (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl" style={{ color: accent, background: `${accent}14` }}>
          <Icon size={21} strokeWidth={1.7} />
        </div>
      )}
      <div>
        <div className="font-display text-2xl font-semibold leading-none text-[var(--c-heading)]">{value}</div>
        <div className="mt-1 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-mist/55">{label}</div>
      </div>
    </div>
  )
}

export function SearchField({ value, onChange, placeholder = 'Search…', className = '' }) {
  return (
    <label className={`relative block ${className}`}>
      <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-leaf/60" />
      <input className="field" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  )
}

export function Filters({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`chip ${active ? 'chip-active' : ''}`}
          >
            {option.label}
            {option.count !== undefined && <span className="opacity-60">{option.count}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function EmptyState({ query, onClear }) {
  return (
    <div className="panel flex flex-col items-center gap-3 px-6 py-16 text-center">
      <Sparkles size={30} className="text-gold/60" strokeWidth={1.3} />
      <p className="font-display text-xl text-[var(--c-heading)]">No entries found</p>
      <p className="max-w-sm text-sm text-mist/65">
        {query ? `Nothing matches “${query}” in this archive.` : 'Try a different filter.'}
      </p>
      {onClear && (
        <button className="btn btn-ghost mt-2" onClick={onClear}>Clear filters</button>
      )}
    </div>
  )
}

export function BackLink({ to, children = 'Back' }) {
  return (
    <Link to={to} className="group mb-6 inline-flex items-center gap-2 text-sm font-semibold text-mist/70 transition hover:text-gold">
      <ArrowLeft size={16} className="transition group-hover:-translate-x-1" />
      {children}
    </Link>
  )
}

export function Sprite({ src, alt, className = '', fallback }) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center rounded-xl border border-dashed border-emerald-300/15 bg-emerald-300/5 ${className}`}>
        <span className="font-display text-2xl text-emerald-200/30">{fallback || '✦'}</span>
      </div>
    )
  }
  return <img src={src} alt={alt || ''} className={className} loading="lazy" />
}

export function Meter({ label, value, max = 10, color = 'var(--c-leaf)' }) {
  const numeric = Number(value) || 0
  const pct = Math.min(100, Math.max(0, (numeric / max) * 100))
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-[0.68rem] font-bold uppercase tracking-wider text-mist/60">
        <span>{label}</span>
        <span style={{ color }}>{value || '—'}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-emerald-950/80">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: `linear-gradient(90deg, color-mix(in srgb, ${color} 40%, transparent), ${color})`, boxShadow: `0 0 12px color-mix(in srgb, ${color} 40%, transparent)` }} />
      </div>
    </div>
  )
}

export function InfoRow({ label, children }) {
  return (
    <div className="flex flex-wrap items-start gap-3 border-b border-emerald-300/8 py-2.5 last:border-0">
      <span className="w-28 shrink-0 text-[0.66rem] font-bold uppercase tracking-[0.15em] text-mist/50">{label}</span>
      <span className="flex-1 text-sm text-[var(--c-text)]">{children || '—'}</span>
    </div>
  )
}
