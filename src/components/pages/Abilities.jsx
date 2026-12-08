import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Zap, ChevronDown, Sparkles, Swords, BookOpen, Eye, EyeOff, Check, RotateCcw, ExternalLink,
} from 'lucide-react'
import { PageHeader, SectionTitle, SearchField, Badge, Sprite, EmptyState } from '../UI'
import abilities from '../../data/abilities.json'
import techniques from '../../data/techniques.json'
import universal from '../../data/universal-guide.json'

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '')

const guideAbilities = Object.fromEntries(universal.abilities.map((a) => [norm(a.name), a]))
const guideWeapons = Object.fromEntries(universal.weapons.map((w) => [w.slug, w]))
const guideTech = (slug, name) => guideWeapons[slug]?.techniques.find((t) => norm(t.name) === norm(name))
const decodeCode = (code) => [...code].map((char, i) => {
  if (i === 0) return `${char} · ${universal.stKey.damage[char]} damage`
  if (i === 1) return `${char} · ${universal.stKey.distance[char]}`
  if (i === 2) return `${char} · ${universal.stKey.target[char]}`
  return `${char} · ${universal.stKey.modifiers[char]}`
})

const dimStyle = (locked) => locked
  ? { opacity: 0.45, filter: 'grayscale(0.85)', transition: 'opacity 200ms ease, filter 200ms ease' }
  : { transition: 'opacity 200ms ease, filter 200ms ease' }

export default function Abilities() {
  const location = useLocation()
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [open, setOpen] = useState(() => new Set([techniques[0]?.slug].filter(Boolean)))
  const [tracking, setTracking] = useState(false)
  const [learned, setLearned] = useState(() => new Set())
  const [showKeys, setShowKeys] = useState(true)

  useEffect(() => {
    if (location.state?.focus) setQuery(location.state.focus)
  }, [location.state])
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('lom-learned') || '[]')
      if (Array.isArray(saved) && saved.length) setLearned(new Set(saved))
    } catch { /* ignore corrupt storage */ }
  }, [])
  useEffect(() => {
    localStorage.setItem('lom-learned', JSON.stringify([...learned]))
  }, [learned])

  const q = norm(query.trim())
  const shownAbilities = useMemo(
    () => abilities.filter((a) => !q || norm(`${a.name} ${a.reqs.join(' ')}`).includes(q)),
    [q],
  )
  const shownTechs = useMemo(
    () => techniques
      .map((group) => ({
        ...group,
        guide: guideWeapons[group.slug],
        matches: group.techniques.map((t) => ({ ...t, guide: guideTech(group.slug, t.name) })),
      }))
      .map((group) => ({
        ...group,
        matches: group.matches.filter((t) => !q || norm(`${t.name} ${t.prerequisites.join(' ')} ${guideAbilities[norm(t.name)]?.needs.map((n) => n.name).join(' ') || ''} ${group.name} ${t.guide?.effect || ''}`).includes(q)),
      }))
      .filter((group) => group.matches.length > 0),
    [q],
  )

  const toggle = (slug) => setOpen((current) => {
    const next = new Set(current)
    if (next.has(slug)) next.delete(slug)
    else next.add(slug)
    return next
  })
  const toggleLearned = (name) => setLearned((current) => {
    const next = new Set(current)
    if (next.has(name)) next.delete(name)
    else next.add(name)
    return next
  })
  const lockedTech = (tech) => tracking
    && (tech.guide?.needs || []).some((n) => n.kind === 'ability' && !learned.has(n.name))

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Abilities & Special Techniques"
        subtitle="Combine abilities to unlock Special Techniques. The number after each requirement is how many battles you must fight with that ability equipped — bosses count as four."
        icon={Zap}
      />

      <div className="panel mb-6 flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <SearchField value={query} onChange={setQuery} placeholder="Search an ability, technique or ST code…" className="lg:max-w-md" />
        <div className="flex flex-wrap gap-2 text-[0.68rem] font-bold uppercase tracking-wider text-mist/50">
          <span className="chip"><Zap size={11} className="text-leaf" /> {abilities.length} abilities</span>
          <span className="chip"><Swords size={11} className="text-gold" /> {techniques.reduce((n, g) => n + g.techniques.length, 0)} techniques</span>
        </div>
      </div>

      {/* learning tracker / grayout */}
      <div className="glass mb-8 flex flex-col gap-3 rounded-2xl p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          {tracking ? <Eye size={18} className="mt-0.5 shrink-0 text-gold" /> : <EyeOff size={18} className="mt-0.5 shrink-0 text-gold" />}
          <p className="leading-relaxed text-mist/70">
            <b className="text-[var(--c-heading)]">Learning tracker</b> — mark abilities you know; unknown abilities and techniques you cannot use yet are grayed out, like the in-game menu.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={`chip ${tracking ? 'chip-active' : ''}`} onClick={() => setTracking((t) => !t)}>
            {tracking ? <Check size={12} /> : <Eye size={12} />} {tracking ? 'Tracking on' : 'Track learning'}
          </button>
          {tracking && (
            <>
              <button className="chip" onClick={() => setLearned(new Set(abilities.map((a) => a.name)))}>Learn all</button>
              <button className="chip" onClick={() => setLearned(new Set())}><RotateCcw size={12} /> Clear</button>
              <span className="chip">{learned.size}/{abilities.length} known</span>
            </>
          )}
        </div>
      </div>

      {/* ST keys */}
      <div className="panel mb-10 overflow-hidden">
        <button type="button" onClick={() => setShowKeys((s) => !s)} className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-white/[0.03] sm:p-5">
          <BookOpen size={19} className="shrink-0 text-gold" />
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg font-semibold text-[var(--c-heading)]">ST Keys</span>
            <span className="block text-[0.7rem] uppercase tracking-wider text-mist/50">How to read an effect code like 4LAD</span>
          </span>
          <ChevronDown size={18} className={`shrink-0 text-gold transition-transform duration-300 ${showKeys ? 'rotate-180' : ''}`} />
        </button>
        {showKeys && (
          <div className="animate-rise grid gap-4 border-t border-emerald-300/10 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-4 rounded-xl border border-gold/15 bg-gold/[0.04] p-4">
              <p className="heading-kicker mb-3">Reading the code — position by position</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm">
                {[
                  ['4', 'Damage (1–4)'], ['L', 'Distance (S/M/L)'], ['A', 'Target (T/A)'], ['D', 'Modifier (F/R/D)'],
                ].map(([char, label], i) => (
                  <span key={i} className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold/30 bg-black/30 font-bold text-gold">{char}</span>
                    <span className="text-[0.72rem] text-mist/70">{label}</span>
                    {i < 3 && <span className="text-mist/25">→</span>}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[0.75rem] leading-relaxed text-mist/70">
                <b className="text-[var(--c-heading)]">4LAD</b> reads: damage 4 (Extreme), L distance (Long), A target (All monsters in range), D modifier (Direct / straight line).
                Codes stop early when there is no modifier — <b className="text-[var(--c-heading)]">1SA</b> has no modifier, and <b className="text-[var(--c-heading)]">2MT</b> is Medium damage, Medium distance, Targeted monster, with no modifier.
                Final modifier letters can stack: <b className="text-[var(--c-heading)]">3LAFD</b> uses both F (frontal) and D (direct).
              </p>
            </div>
            <div>
              <p className="heading-kicker mb-2">1st position · Damage</p>
              {Object.entries(universal.stKey.damage).map(([k, v]) => <p key={k} className="text-[0.76rem] text-mist/70"><b className="text-gold">{k}</b> = {v}</p>)}
            </div>
            <div>
              <p className="heading-kicker mb-2">2nd position · Distance</p>
              {Object.entries(universal.stKey.distance).map(([k, v]) => <p key={k} className="text-[0.76rem] text-mist/70"><b className="text-gold">{k}</b> = {v}</p>)}
            </div>
            <div>
              <p className="heading-kicker mb-2">3rd position · Target</p>
              {Object.entries(universal.stKey.target).map(([k, v]) => <p key={k} className="text-[0.76rem] text-mist/70"><b className="text-gold">{k}</b> = {v}</p>)}
            </div>
            <div>
              <p className="heading-kicker mb-2">4th+ · Range modifiers</p>
              {Object.entries(universal.stKey.modifiers).map(([k, v]) => <p key={k} className="text-[0.76rem] text-mist/70"><b className="text-gold">{k}</b> = {v}</p>)}
            </div>
            <div className="sm:col-span-2 lg:col-span-4">
              <p className="heading-kicker mb-2">Examples</p>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {universal.stKey.examples.map((ex) => (
                  <div key={ex.code} className="rounded-xl border border-emerald-300/8 bg-black/20 p-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-1"><span className="font-display text-sm font-bold text-gold">{ex.code}</span><span className="text-[0.68rem] leading-snug text-mist/70">{ex.name}</span></div>
                    <div className="mt-2 space-y-0.5">
                      {decodeCode(ex.code).map((part, i) => <p key={i} className="text-[0.64rem] text-mist/65">{part}</p>)}
                    </div>
                    <p className="mt-2 border-t border-emerald-300/8 pt-2 text-[0.68rem] leading-snug text-mist/55">{ex.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {!shownAbilities.length && !shownTechs.length && <EmptyState query={query} onClear={() => setQuery('')} />}

      {shownAbilities.length > 0 && (
        <section>
          <SectionTitle icon={Zap} note={`${shownAbilities.length} learnable`}>Abilities</SectionTitle>
          <div className="stagger mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {shownAbilities.map((ability) => {
              const guide = guideAbilities[norm(ability.name)]
              const needs = guide?.needs || []
              const plunge = guide?.plunge || []
              const isLocked = tracking && !learned.has(ability.name)
              return (
                <button
                  type="button"
                  key={ability.slug}
                  onClick={() => tracking && toggleLearned(ability.name)}
                  style={dimStyle(isLocked)}
                  className={`rounded-xl border border-emerald-300/8 bg-black/25 p-3 text-left transition hover:border-gold/30 ${tracking ? 'cursor-pointer' : ''}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="font-display text-sm font-semibold leading-snug text-[var(--c-heading)]">{ability.name}</h4>
                    {tracking && (learned.has(ability.name)
                      ? <Check size={13} className="shrink-0 text-leaf" />
                      : <span className="chip shrink-0 py-0.5 text-[0.55rem]">locked</span>)}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {needs.length ? needs.map((req) => (
                      <span key={`${req.name}-${req.battles}`} className="chip py-0.5 text-[0.58rem]">
                        {req.name} <b className="text-gold">×{req.battles}</b>
                      </span>
                    )) : <span className="text-[0.68rem] text-mist/60">No required ability</span>}
                  </div>
                  {plunge.length > 0 && (
                    <p className="mt-2 text-[0.62rem] leading-snug text-mist/55">Plunge: {plunge.join(', ')}</p>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {shownTechs.length > 0 && (
        <section className="mt-14">
          <SectionTitle icon={Swords} note={`${techniques.length} weapon trees`}>Special Techniques</SectionTitle>
          <div className="mt-5 space-y-3">
            {shownTechs.map((group) => {
              const isOpen = open.has(group.slug) || Boolean(q)
              return (
                <div key={group.slug} className="panel overflow-hidden">
                  <button type="button" onClick={() => toggle(group.slug)} className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-white/[0.03] sm:p-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-black/30">
                      <Sprite src={group.image} alt="" className="h-10 w-10 object-contain [image-rendering:pixelated]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold text-[var(--c-heading)]">{group.name}</h3>
                      <p className="text-[0.7rem] uppercase tracking-wider text-mist/50">{group.techniques.length} special techniques</p>
                    </div>
                    <Badge color="var(--c-gold)">{group.techniques.length}</Badge>
                    <ChevronDown size={18} className={`shrink-0 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="animate-rise border-t border-emerald-300/8 px-4 pb-5 pt-3 sm:px-5">
                      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                        {group.matches.map((tech) => {
                          const needs = tech.guide?.needs || []
                          const locked = lockedTech(tech)
                          return (
                            <div key={tech.name} style={dimStyle(locked)} className="rounded-xl border border-emerald-300/8 bg-black/25 p-3">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h4 className="font-display text-sm font-semibold text-[var(--c-heading)]">{tech.name}</h4>
                                  <span className="mt-0.5 block font-mono text-[0.62rem] tracking-wider text-gold/80">{tech.guide?.effect || '—'}</span>
                                </div>
                                <div className="flex shrink-0 flex-col items-end gap-1">
                                  <span className="chip border-gold/25 py-0.5 text-[0.6rem] text-gold">{tech.cost} ST</span>
                                  {locked && <span className="chip py-0.5 text-[0.55rem]">locked</span>}
                                </div>
                              </div>
                              <div className="mt-2 flex flex-wrap gap-1">
                                {needs.length ? needs.map((req) => (
                                  <span key={`${req.name}-${req.battles}`} className="chip py-0.5 text-[0.58rem]" style={{ borderColor: 'color-mix(in srgb, var(--c-leaf) 25%, transparent)' }}>
                                    {req.name} <b className="text-gold">×{req.battles}</b>
                                  </span>
                                )) : <span className="text-[0.68rem] text-mist/60">No required ability</span>}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )}

      <div className="glass mt-12 flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center">
        <Sparkles size={22} className="shrink-0 text-gold" strokeWidth={1.4} />
        <p className="text-sm leading-relaxed text-mist/75">
          Abilities are learned by how often they are assigned in battle — using them is not required. Bosses count as four battles. Fight in an early area such as Luon Highway or Mekiv Caverns to farm ability experience quickly.
        </p>
      </div>

      <div className="glass mt-4 flex flex-col gap-2 rounded-2xl p-4 text-[0.72rem] text-mist/60 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2"><BookOpen size={13} className="text-gold" /> Ability counts, plunge attacks, ST codes and ST Keys from <b className="text-gold/85">Legend of Mana Universal Guide v2.00</b> by Sky Render.</p>
        <a href="https://www.gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-gold/80 underline underline-offset-4 hover:text-gold">
          GameFAQs guides <ExternalLink size={10} />
        </a>
      </div>
    </div>
  )
}
