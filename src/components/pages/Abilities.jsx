import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Zap, ChevronDown, Sparkles, Swords, Link2 } from 'lucide-react'
import { PageHeader, SectionTitle, SearchField, Badge, Sprite, EmptyState } from '../UI'
import abilities from '../../data/abilities.json'
import techniques from '../../data/techniques.json'

const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

export default function Abilities() {
  const location = useLocation()
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [open, setOpen] = useState(() => new Set([techniques[0]?.slug].filter(Boolean)))
  useEffect(() => {
    if (location.state?.focus) setQuery(location.state.focus)
  }, [location.state])
  const q = norm(query.trim())

  const shownAbilities = useMemo(
    () => abilities.filter((a) => !q || norm(`${a.name} ${a.reqs.join(' ')}`).includes(q)),
    [q],
  )
  const shownTechs = useMemo(
    () => techniques
      .map((group) => ({
        ...group,
        matches: group.techniques.filter((t) => !q || norm(`${t.name} ${t.prerequisites.join(' ')} ${group.name}`).includes(q)),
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

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Abilities & Special Techniques"
        subtitle="Combine abilities to unlock Special Techniques. Every weapon has its own tree of finishers — learn the requirements, then chain your way to Flip-Kick."
        icon={Zap}
      />

      <div className="panel mb-8 flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <SearchField value={query} onChange={setQuery} placeholder="Search an ability or technique…" className="lg:max-w-md" />
        <div className="flex flex-wrap gap-2 text-[0.68rem] font-bold uppercase tracking-wider text-mist/50">
          <span className="chip"><Zap size={11} className="text-leaf" /> {abilities.length} abilities</span>
          <span className="chip"><Swords size={11} className="text-gold" /> {techniques.reduce((n, g) => n + g.techniques.length, 0)} techniques</span>
        </div>
      </div>

      {!shownAbilities.length && !shownTechs.length && <EmptyState query={query} onClear={() => setQuery('')} />}

      {shownAbilities.length > 0 && (
        <section>
          <SectionTitle icon={Zap} note={`${shownAbilities.length} learnable`}>Abilities</SectionTitle>
          <div className="stagger mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {shownAbilities.map((ability) => (
              <div key={ability.slug} className="panel panel-hover flex items-center gap-3 p-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/15 bg-black/30">
                  <Sprite src={ability.letterImage} alt="" className="h-10 w-10 object-contain [image-rendering:pixelated]" fallback="✦" />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[var(--c-heading)]">{ability.name}</p>
                  <p className="mt-0.5 truncate text-[0.63rem] text-mist/50">{ability.reqs.length ? `Needs: ${ability.reqs.join(', ')}` : 'Base ability'}</p>
                </div>
              </div>
            ))}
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
                  <button
                    type="button"
                    onClick={() => toggle(group.slug)}
                    className="flex w-full items-center gap-4 p-4 text-left transition hover:bg-white/[0.03] sm:p-5"
                  >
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
                        {group.matches.map((tech) => (
                          <div key={tech.name} className="rounded-xl border border-emerald-300/8 bg-black/25 p-3">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display text-sm font-semibold text-[var(--c-heading)]">{tech.name}</h4>
                              <span className="chip shrink-0 border-gold/25 text-gold">{tech.cost} ST</span>
                            </div>
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              <Link2 size={11} className="text-leaf/70" />
                              {tech.prerequisites.length ? tech.prerequisites.map((req) => (
                                <span key={req} className="chip py-0.5 text-[0.6rem]">{req}</span>
                              )) : <span className="text-[0.65rem] text-mist/45">No prerequisites</span>}
                            </div>
                          </div>
                        ))}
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
          Abilities are learned by using weapons in combination. Once both required abilities are known, the related Special Technique becomes available for that weapon — spend ST points to unleash it in battle.
        </p>
      </div>
    </div>
  )
}
