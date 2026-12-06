import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  Swords, Flame, Search, ArrowRight, Skull, Sparkles,
} from 'lucide-react'
import {
  PageHeader, SectionTitle, SearchField, Filters, Badge, EmptyState,
} from '../UI'
import SourceNote from '../SourceNote'
import { bosses } from '../../data/gamefaqs'
import events from '../../data/events.json'

const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ')
const difficultyOf = (d) => Number(String(d).split('/')[0].trim()) || 0
const tintOf = (d) => d >= 5 ? 'var(--c-coral)' : d >= 4 ? 'var(--c-orange)' : d >= 3 ? 'var(--c-gold)' : 'var(--c-leaf)'

const linkedEvent = (where) => {
  const part = String(where).split('·').pop() || ''
  const key = norm(part)
  if (key.length < 8) return null
  return events.find((e) => norm(e.name) === key)
    || events.find((e) => key.includes(norm(e.name)) && norm(e.name).length > 6)
    || null
}

export default function Bosses() {
  const location = useLocation()
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [level, setLevel] = useState('all')
  useEffect(() => {
    if (location.state?.focus) setQuery(location.state.focus)
  }, [location.state])

  const options = useMemo(() => [
    { value: 'all', label: 'All ranks', count: bosses.length },
    ...[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: `Rank ${n}`, count: bosses.filter((b) => difficultyOf(b[3]) === n).length })),
  ], [])

  const results = bosses
    .map((b, i) => ({ name: b[0], where: b[1], size: b[2], difficulty: b[3], rank: difficultyOf(b[3]), event: linkedEvent(b[1]), i }))
    .filter((b) => {
      if (level !== 'all' && b.rank !== Number(level)) return false
      const q = norm(query.trim())
      return !q || norm(`${b.name} ${b.where} ${b.size}`).includes(q)
    })

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="GameFAQs Compendium"
        title="Boss Compendium"
        subtitle="Forty-six encounters ranked by difficulty, with the land and event where each battle waits."
        icon={Swords}
      />

      <div className="glass mb-8 flex flex-col gap-3 rounded-2xl p-4 text-sm leading-relaxed text-mist/70 sm:flex-row sm:items-center">
        <Skull size={20} className="shrink-0 text-gold" strokeWidth={1.5} />
        <p>Rank 1 is an easy opening fight; rank 5 is among the toughest encounters in the game. Some bosses have two ranks depending on the strategy used.</p>
      </div>

      <div className="panel mb-8 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder="Search a boss, land or event…" />
        <div className="mt-4"><Filters options={options} value={level} onChange={setLevel} /></div>
      </div>

      <SectionTitle note={`${results.length} encounters`} icon={Flame}>Known Bosses</SectionTitle>
      {results.length ? (
        <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((boss) => {
            const tint = tintOf(boss.rank)
            return (
              <div key={`${boss.name}-${boss.i}`} className="panel panel-hover group flex gap-4 p-4">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border bg-black/30" style={{ borderColor: `${tint}55`, color: tint }}>
                  <span className="font-display text-xl font-semibold leading-none">{boss.rank || '—'}</span>
                  <span className="mt-0.5 text-[0.5rem] font-bold uppercase tracking-widest opacity-70">rank</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base font-semibold leading-snug text-[var(--c-heading)]">{boss.name}</h3>
                    <Badge color={tint}>{boss.size}</Badge>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-[0.74rem] leading-relaxed text-mist/60">{boss.where}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="flex items-center gap-0.5" title={`Difficulty ${boss.difficulty}`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Sparkles key={n} size={11} className={n <= boss.rank ? '' : 'opacity-20'} style={{ color: n <= boss.rank ? tint : '#5d7364' }} />
                      ))}
                    </span>
                    {boss.event && (
                      <Link to={`/events/${boss.event.slug}`} className="group/link inline-flex items-center gap-1 text-[0.68rem] font-bold uppercase tracking-wider text-gold/75 hover:text-gold">
                        Event guide <ArrowRight size={11} className="transition group-hover/link:translate-x-0.5" />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <EmptyState query={query} onClear={() => { setQuery(''); setLevel('all') }} />
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/events" className="btn btn-ghost">Full event walkthrough</Link>
        <Link to="/leveling" className="btn btn-ghost">Level-up guide</Link>
      </div>
      <SourceNote ids={['bosses']} />
    </div>
  )
}
