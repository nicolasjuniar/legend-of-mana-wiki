import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ExternalLink, Sparkles, Layers, BookOpen, ShieldCheck } from 'lucide-react'
import { PageHeader, SectionTitle, SearchField, Filters, Badge, EmptyState } from '../UI'
import {
  communitySources, temperingMaterials, temperingCards, elementColor,
} from '../../data/community'

const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

const familyOf = (name) => {
  if (name.includes('World Card')) return 'World Card'
  if (/god|Devil|Chaos|Fallen|Destruction/i.test(name)) return 'Evil God'
  if (/Nymph|Spirit/i.test(name)) return 'Nymph / Spirit'
  if (/Sorcerer|Witch|Wizard|Cleric|Clown/i.test(name)) return 'Wizard / Pixie'
  return 'Other'
}

const families = ['World Card', 'Evil God', 'Nymph / Spirit', 'Wizard / Pixie', 'Other']
const energies = [8, 16, 24, 32, 48, 64, 96]

function SourceFooter() {
  return (
    <div className="glass mt-10 rounded-2xl p-5">
      <p className="heading-kicker mb-3 flex items-center gap-2"><BookOpen size={13} /> Sources & verification</p>
      <div className="space-y-2 text-[0.76rem] leading-relaxed text-mist/65">
        {communitySources.map((source) => (
          <p key={source.id}>
            <a href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-gold/85 underline decoration-gold/25 underline-offset-4 hover:text-gold">
              {source.title} <ExternalLink size={10} />
            </a>
            {' — '}{source.author}. {source.use}.
          </p>
        ))}
      </div>
      <p className="mt-4 border-t border-emerald-300/10 pt-3 text-[0.7rem] text-mist/50">
        Factual tables only. Values were checked against GameFAQs FAQ #10806 (Marcus Majarra) and the Mana Forge simulator.
      </p>
    </div>
  )
}

export default function TemperingChart() {
  const location = useLocation()
  const [tab, setTab] = useState('materials')
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [energy, setEnergy] = useState('all')
  const [family, setFamily] = useState('all')
  useEffect(() => {
    if (location.state?.focus) setQuery(location.state.focus)
  }, [location.state])

  const shownMaterials = useMemo(() => {
    const q = norm(query.trim())
    return temperingMaterials.filter((m) => {
      if (energy !== 'all' && m.energy !== Number(energy)) return false
      return !q || norm(`${m.name} ${m.effect}`).includes(q)
    })
  }, [query, energy])

  const shownCards = useMemo(() => {
    const q = norm(query.trim())
    return temperingCards.filter((c) => {
      if (family !== 'all' && familyOf(c.name) !== family) return false
      return !q || norm(`${c.name} ${c.item} ${c.essence} ${c.bonus} ${c.growth} ${c.effect}`).includes(q)
    })
  }, [query, family])

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Community Resources"
        title="Tempering Chart & Mystic Cards"
        subtitle="Energy costs for every tempering material, plus the requirements and effects of all mystic cards — the missing half of the forging system."
        icon={Sparkles}
      />

      <div className="glass mb-8 flex flex-col gap-3 rounded-2xl p-5 text-sm leading-relaxed text-mist/70 sm:flex-row sm:items-center">
        <ShieldCheck size={20} className="shrink-0 text-gold" strokeWidth={1.5} />
        <p>
          {temperingMaterials.length} materials and {temperingCards.length} cards. Every energy value was cross-checked against the GameFAQs tempering FAQ and the Mana Forge simulator before being stored here.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <button className={`chip ${tab === 'materials' ? 'chip-active' : ''}`} onClick={() => { setTab('materials'); setQuery('') }}>
          <Layers size={12} /> Materials <span className="opacity-60">{temperingMaterials.length}</span>
        </button>
        <button className={`chip ${tab === 'cards' ? 'chip-active' : ''}`} onClick={() => { setTab('cards'); setQuery('') }}>
          <Sparkles size={12} /> Mystic Cards <span className="opacity-60">{temperingCards.length}</span>
        </button>
      </div>

      <div className="panel mb-8 p-4 sm:p-5">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder={tab === 'materials' ? 'Search a material or effect…' : 'Search a card, requirement or effect…'}
        />
        <div className="mt-4">
          {tab === 'materials' ? (
            <Filters
              options={[
                { value: 'all', label: 'All energies', count: temperingMaterials.length },
                ...energies.map((n) => ({ value: String(n), label: `${n} EP`, count: temperingMaterials.filter((m) => m.energy === n).length })),
              ]}
              value={energy}
              onChange={setEnergy}
            />
          ) : (
            <Filters
              options={[
                { value: 'all', label: 'All cards', count: temperingCards.length },
                ...families.map((f) => ({ value: f, label: f, count: temperingCards.filter((c) => familyOf(c.name) === f).length })),
              ]}
              value={family}
              onChange={setFamily}
            />
          )}
        </div>
      </div>

      {tab === 'materials' ? (
        <>
          <SectionTitle note={`${shownMaterials.length} materials`} icon={Layers}>Material Energies</SectionTitle>
          {shownMaterials.length ? (
            <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {shownMaterials.map((m) => {
                const color = elementColor(m.effect)
                return (
                  <div key={m.name} className="panel panel-hover overflow-hidden p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold leading-snug text-[var(--c-heading)]">{m.name}</h3>
                      {color && <Badge color={color}>element</Badge>}
                    </div>
                    <div className="mt-3 flex items-center justify-between text-[0.66rem] font-bold uppercase tracking-wider text-mist/55">
                      <span>Energy</span><span className="font-display text-base text-gold">{m.energy} EP</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--c-inset)]">
                      <div className="h-full rounded-full bg-gradient-to-r from-gold/40 to-gold" style={{ width: `${(m.energy / 96) * 100}%` }} />
                    </div>
                    <p className="mt-3 min-h-[2.4rem] text-[0.74rem] leading-relaxed text-mist/70">{m.effect || 'No additional effect — elemental essence only.'}</p>
                  </div>
                )
              })}
            </div>
          ) : <EmptyState query={query} onClear={() => { setQuery(''); setEnergy('all') }} />}
        </>
      ) : (
        <>
          <SectionTitle note={`${shownCards.length} cards`} icon={Sparkles}>Mystic Cards</SectionTitle>
          {shownCards.length ? (
            <div className="stagger mt-5 grid gap-3 lg:grid-cols-2">
              {shownCards.map((c) => (
                <div key={c.name} className="panel panel-hover p-5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--c-heading)]">{c.name}</h3>
                    <Badge color="#e3bd72">{familyOf(c.name)}</Badge>
                  </div>
                  <div className="mt-3 space-y-1.5 text-[0.76rem] leading-relaxed">
                    {c.item && <p><span className="font-bold text-gold/80">Item: </span><span className="text-mist/75">{c.item}</span></p>}
                    {c.essence && <p><span className="font-bold text-gold/80">Essence: </span><span className="text-mist/75">{c.essence}</span></p>}
                    {c.bonus && <p><span className="font-bold text-gold/80">Bonus: </span><span className="text-mist/75">{c.bonus}</span></p>}
                    {c.growth && <p><span className="font-bold text-gold/80">Growth: </span><span className="text-mist/75">{c.growth}</span></p>}
                    {c.effect && <p className="pt-1 text-[var(--c-text)]">{c.effect}</p>}
                  </div>
                </div>
              ))}
            </div>
          ) : <EmptyState query={query} onClear={() => { setQuery(''); setFamily('all') }} />}
        </>
      )}

      <SourceFooter />
    </div>
  )
}
