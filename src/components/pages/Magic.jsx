import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sparkles, WandSparkles, Music2, Search as SearchIcon } from 'lucide-react'
import {
  PageHeader, SectionTitle, SearchField, Filters, Badge, EmptyState,
} from '../UI'
import SourceNote from '../SourceNote'
import { spells, instruments, magicRanges } from '../../data/gamefaqs'

const ELEMENT_COLORS = {
  Aura: 'var(--c-gold)', Dryad: 'var(--c-leaf)', Gnome: 'var(--c-orange)', Jinn: '#8fd3e8',
  Salamander: 'var(--c-coral)', Shade: 'var(--c-purple)', Undine: 'var(--c-blue)', Wisp: 'var(--c-heading)',
}
const elements = Object.keys(ELEMENT_COLORS)
const kinds = ['Drum', 'Flute', 'Harp', 'Marimba']
const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

export default function Magic() {
  const location = useLocation()
  const [tab, setTab] = useState('spells')
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [element, setElement] = useState('all')
  const [range, setRange] = useState('all')
  useEffect(() => {
    if (location.state?.focus) {
      setQuery(location.state.focus)
      setTab(location.state.type === 'Instrument' ? 'instruments' : 'spells')
    }
  }, [location.state])

  const elementOptions = [{ value: 'all', label: 'All spirits', count: spells.length },
    ...elements.map((e) => ({ value: e, label: e, count: spells.filter((s) => s[1] === e).length }))]

  const shownSpells = useMemo(() => {
    const q = norm(query.trim())
    return spells.filter((s) => {
      if (element !== 'all' && s[1] !== element) return false
      if (range !== 'all' && s[2] !== range) return false
      return !q || norm(`${s[0]} ${s[1]} ${s[2]}`).includes(q)
    })
  }, [query, element, range])

  const shownInstruments = useMemo(() => {
    const q = norm(query.trim())
    return instruments.filter((i) => {
      if (element !== 'all' && i[2] !== element) return false
      return !q || norm(`${i[0]} ${i[1]} ${i[2]}`).includes(q)
    })
  }, [query, element])

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="GameFAQs Compendium"
        title="Magic & Instruments"
        subtitle="Eight elemental spirits, nearly a hundred spells and four instrument families. Combine an instrument with a spirit to cast."
        icon={WandSparkles}
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <button className={`chip ${tab === 'spells' ? 'chip-active' : ''}`} onClick={() => { setTab('spells'); setQuery('') }}>
          <Sparkles size={12} /> Spells <span className="opacity-60">{spells.length}</span>
        </button>
        <button className={`chip ${tab === 'instruments' ? 'chip-active' : ''}`} onClick={() => { setTab('instruments'); setQuery('') }}>
          <Music2 size={12} /> Instruments <span className="opacity-60">{instruments.length}</span>
        </button>
      </div>

      <div className="panel mb-8 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder={tab === 'spells' ? 'Search spells, spirits or ranges…' : 'Search instruments and their spells…'} />
        <div className="mt-4 space-y-3">
          <Filters options={elementOptions} value={element} onChange={setElement} />
          {tab === 'spells' && (
            <Filters
              options={[{ value: 'all', label: 'Any range' }, ...magicRanges.map((r) => ({ value: r[0], label: r[0] }))]}
              value={range}
              onChange={setRange}
            />
          )}
        </div>
      </div>

      {tab === 'spells' ? (
        <>
          <SectionTitle note={`${shownSpells.length} spells`} icon={Sparkles}>Spell Archive</SectionTitle>
          {shownSpells.length ? (
            <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {shownSpells.map(([name, el, rng, mode], i) => {
                const color = ELEMENT_COLORS[el]
                return (
                  <div key={`${name}-${i}`} className="panel panel-hover relative overflow-hidden p-4">
                    <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl" style={{ background: color }} />
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold leading-snug text-[var(--c-heading)]">{name}</h3>
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} title={el} />
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      <Badge color={color}>{el}</Badge>
                      <span className="chip py-0.5 text-[0.6rem]">{rng}</span>
                      <span className="chip py-0.5 text-[0.6rem]" style={{ color: mode === 'Fire' ? 'var(--c-coral)' : 'var(--c-blue)' }}>{mode}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : <EmptyState query={query} onClear={() => { setQuery(''); setElement('all'); setRange('all') }} />}
        </>
      ) : (
        <>
          <SectionTitle note={`${shownInstruments.length} instruments`} icon={Music2}>Spell Instruments</SectionTitle>
          {shownInstruments.length ? (
            <div className="mt-5 overflow-hidden rounded-2xl border border-emerald-300/10">
              {kinds.map((kind) => {
                const rows = shownInstruments.filter((i) => i[3] === kind)
                if (!rows.length) return null
                return (
                  <div key={kind}>
                    <div className="border-b border-emerald-300/10 bg-[var(--c-surface)] px-5 py-2.5 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-gold/75">{kind}</div>
                    {rows.map(([instrument, spell, el], i) => (
                      <div key={`${instrument}-${i}`} className={`grid gap-2 px-5 py-3 text-sm sm:grid-cols-[1fr_1fr_auto] sm:items-center ${i % 2 ? 'bg-black/15' : ''}`}>
                        <span className="font-semibold text-[var(--c-heading)]">{instrument}</span>
                        <span className="text-mist/70"><span className="mx-2 text-gold/40">→</span>{spell}</span>
                        <Badge color={ELEMENT_COLORS[el]}>{el}</Badge>
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          ) : <EmptyState query={query} onClear={() => { setQuery(''); setElement('all') }} />}
        </>
      )}

      <section className="mt-12">
        <SectionTitle icon={SearchIcon} note="How targeting works">Spell Ranges</SectionTitle>
        <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {magicRanges.map(([name, desc]) => (
            <div key={name} className="panel p-4">
              <p className="font-display text-base font-semibold text-gold">{name}</p>
              <p className="mt-1.5 text-[0.76rem] leading-relaxed text-mist/60">{desc}</p>
            </div>
          ))}
        </div>
        <div className="glass mt-4 rounded-xl p-4 text-sm leading-relaxed text-mist/65">
          <b className="text-[var(--c-heading)]">Fire</b> hits enemies in the impact area when released. <b className="text-[var(--c-heading)]">Lock</b> freezes enemies inside the targeting sphere and strikes them on release. Holding the spell button longer enlarges the area.
        </div>
      </section>

      <SourceNote ids={['magic']} />
    </div>
  )
}
