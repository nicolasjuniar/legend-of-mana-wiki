import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Store, MapPin, X, Sparkles, Package } from 'lucide-react'
import { PageHeader, SectionTitle, SearchField, Filters, Badge, EmptyState } from '../UI'
import Markdown from '../Markdown'
import shops from '../../data/shops.json'

const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

export default function Shops() {
  const location = useLocation()
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [type, setType] = useState('all')
  const [selected, setSelected] = useState(null)
  useEffect(() => {
    if (location.state?.focus) setQuery(location.state.focus)
  }, [location.state])

  const options = useMemo(() => {
    const counts = {}
    shops.forEach((s) => { if (s.type) counts[s.type] = (counts[s.type] || 0) + 1 })
    return [{ value: 'all', label: 'All shops', count: shops.length },
      ...Object.keys(counts).sort().map((t) => ({ value: t, label: t, count: counts[t] }))]
  }, [])

  const results = shops.filter((shop) => {
    if (type !== 'all' && shop.type !== type) return false
    const q = norm(query.trim())
    return !q || norm(`${shop.name} ${shop.type} ${shop.shopTypes.join(' ')} ${shop.description}`).includes(q)
  })

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Shops & Stores"
        subtitle="Where to buy every sword, seed, jewel and ingredient. Shop inventories grow with their level — and location is everything."
        icon={Store}
      />

      <div className="panel mb-6 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder="Search a shop or item type…" />
        <div className="mt-4"><Filters options={options} value={type} onChange={(v) => { setType(v); setSelected(null) }} /></div>
      </div>

      <div className="glass mb-8 flex items-start gap-3 rounded-2xl p-4 text-sm leading-relaxed text-mist/70">
        <Sparkles size={18} className="mt-0.5 shrink-0 text-gold" strokeWidth={1.5} />
        Shop levels and stock follow the map placement and event order in the walkthrough. Select a shop to read its full inventory notes.
      </div>

      <SectionTitle note={`${results.length} locations`} icon={Package}>Merchants of Fa’Diel</SectionTitle>
      {results.length ? (
        <div className="stagger mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((shop) => {
            const active = selected === shop.slug
            return (
              <div key={shop.slug} className={`panel panel-hover flex flex-col overflow-hidden transition ${active ? 'ring-1 ring-gold/40' : ''}`}>
                <button
                  type="button"
                  onClick={() => setSelected(active ? null : shop.slug)}
                  className="block w-full p-5 text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <MapPin size={15} className="shrink-0 text-gold" />
                        <h3 className="truncate font-display text-lg font-semibold text-[var(--c-heading)]">{shop.name}</h3>
                      </div>
                      {shop.type && <div className="mt-2"><Badge color="var(--c-leaf)">{shop.type}</Badge></div>}
                    </div>
                    <span className="font-display text-2xl text-gold/25">{active ? '−' : '+'}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {shop.shopTypes.map((t) => <span key={t} className="chip py-0.5 text-[0.6rem]">{t}</span>)}
                  </div>
                  {shop.description && <p className="mt-3 line-clamp-2 text-[0.76rem] leading-relaxed text-mist/60">{shop.description}</p>}
                </button>
                {active && (
                  <div className="animate-rise relative border-t border-emerald-300/10 bg-black/25 px-5 py-4">
                    <button onClick={() => setSelected(null)} className="absolute right-3 top-3 rounded-md p-1 text-mist/50 hover:bg-white/5 hover:text-white" aria-label="Close shop details"><X size={15} /></button>
                    {shop.html ? <Markdown html={shop.html} /> : <p className="text-sm text-mist/60">No additional inventory notes recorded.</p>}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <EmptyState query={query} onClear={() => { setQuery(''); setType('all') }} />
      )}
    </div>
  )
}
