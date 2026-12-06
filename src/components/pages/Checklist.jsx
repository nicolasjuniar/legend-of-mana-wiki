import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ListChecks, Target, Coins, ArrowUpDown } from 'lucide-react'
import {
  PageHeader, SectionTitle, SearchField, Filters, Badge, EmptyState,
} from '../UI'
import SourceNote from '../SourceNote'
import { checklist } from '../../data/gamefaqs'

const maxPower = Math.max(...checklist.map((r) => r[3]))
const categories = [...new Set(checklist.map((r) => r[0]))]
const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

const dropLevel = (source) => {
  const m = String(source).match(/\((\d+(?:-\d+)?)\)/)
  return m ? m[1] : null
}

export default function Checklist() {
  const location = useLocation()
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('category')
  useEffect(() => {
    if (location.state?.focus) setQuery(location.state.focus)
  }, [location.state])

  const options = useMemo(() => [
    { value: 'all', label: 'All gear', count: checklist.length },
    ...categories.map((c) => ({ value: c, label: c, count: checklist.filter((r) => r[0] === c).length })),
  ], [])

  const results = useMemo(() => {
    const q = norm(query.trim())
    return checklist
      .filter((r) => {
        if (category !== 'all' && r[0] !== category) return false
        return !q || norm(`${r[0]} ${r[1]} ${r[2]} ${r[4]}`).includes(q)
      })
      .sort((a, b) => sort === 'power'
        ? b[3] - a[3]
        : a[0].localeCompare(b[0]) || a[1].localeCompare(b[1]))
  }, [query, category, sort])

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="GameFAQs Compendium"
        title="Collector's Checklist"
        subtitle="Every obtainable piece of gear with its base material, attack or defense value, source and the enemy level needed for the drop."
        icon={ListChecks}
      >
        <div className="hidden flex-col items-end gap-2 sm:flex">
          <span className="chip border-gold/30 text-gold"><Target size={12} /> {checklist.length} pieces</span>
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-mist/40">Hunt them all</span>
        </div>
      </PageHeader>

      <div className="glass mb-8 flex flex-col gap-3 rounded-2xl p-4 text-sm leading-relaxed text-mist/70 sm:flex-row sm:items-center">
        <Coins size={20} className="shrink-0 text-gold" strokeWidth={1.5} />
        <p>
          A drop level in parentheses is the minimum enemy level for that item. Collect in <b className="text-gold">No Future Mode</b> against level 99 monsters to make every drop possible.
        </p>
      </div>

      <div className="panel mb-8 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchField value={query} onChange={setQuery} placeholder="Search an item, material or monster…" className="flex-1" />
          <button className="btn btn-ghost shrink-0" onClick={() => setSort((s) => (s === 'category' ? 'power' : 'category'))}>
            <ArrowUpDown size={14} /> Sort: {sort === 'category' ? 'Category' : 'Power'}
          </button>
        </div>
        <div className="mt-4"><Filters options={options} value={category} onChange={setCategory} /></div>
      </div>

      <SectionTitle note={`${results.length} entries`} icon={ListChecks}>The Checklist</SectionTitle>
      {results.length ? (
        <div className="mt-5 overflow-hidden rounded-2xl border border-emerald-300/10">
          <div className="hidden grid-cols-[1.5fr_1fr_0.8fr_1.7fr] gap-4 border-b border-emerald-300/10 bg-[var(--c-surface)] px-5 py-3 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold/70 sm:grid">
            <span>Item</span><span>Material</span><span>Power</span><span>Source</span>
          </div>
          {results.map((row, i) => {
            const [cat, name, material, power, source] = row
            const level = dropLevel(source)
            return (
              <div key={`${name}-${i}`} className={`grid gap-2 px-5 py-3.5 transition hover:bg-emerald-300/[0.04] sm:grid-cols-[1.5fr_1fr_0.8fr_1.7fr] sm:items-center sm:gap-4 ${i % 2 ? 'bg-black/15' : ''}`}>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[var(--c-heading)]">{name}</p>
                  <p className="text-[0.62rem] uppercase tracking-wider text-mist/40 sm:hidden">{cat}</p>
                </div>
                <div className="truncate text-xs text-mist/70"><span className="text-gold/70">{material}</span></div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-base text-gold">{power}</span>
                  <div className="hidden h-1 w-12 overflow-hidden rounded-full bg-emerald-950 sm:block">
                    <div className="h-full rounded-full bg-gold/70" style={{ width: `${(power / maxPower) * 100}%` }} />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-mist/60">
                  {level && <Badge color="var(--c-leaf)">Lv {level}</Badge>}
                  <span className="leading-relaxed">{source.replace(/\s*\(\d+(?:-\d+)?\)\s*/, '')}</span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <EmptyState query={query} onClear={() => { setQuery(''); setCategory('all') }} />
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/equipment" className="btn btn-ghost">Browse equipment by type</Link>
        <Link to="/smithing" className="btn btn-ghost">Tempering workshop</Link>
      </div>
      <SourceNote ids={['equipment']} />
    </div>
  )
}
