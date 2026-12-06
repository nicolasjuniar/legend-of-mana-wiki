import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { History as HistoryIcon, Search, ChevronDown, Sparkles, BookOpen } from 'lucide-react'
import { PageHeader, SectionTitle, SearchField, EmptyState, Stat } from '../UI'
import Markdown from '../Markdown'
import history from '../../data/history.json'

const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

export default function History() {
  const location = useLocation()
  const [query, setQuery] = useState(() => location.state?.focus || '')
  const [expanded, setExpanded] = useState(() => new Set())
  useEffect(() => {
    if (location.state?.focus) setQuery(location.state.focus)
  }, [location.state])

  const results = useMemo(() => {
    const q = norm(query.trim())
    return history.filter((h) => !q || norm(`${h.name} ${h.description}`).includes(q))
  }, [query])

  const toggle = (slug) => setExpanded((current) => {
    const next = new Set(current)
    if (next.has(slug)) next.delete(slug)
    else next.add(slug)
    return next
  })

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="The World"
        title="World History"
        subtitle="Before the Mana Tree, there were six Moon Gods. Seventy-two fragments tell how Fa’Diel was shaped, loved and broken."
        icon={HistoryIcon}
      />

      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={BookOpen} label="Chapters" value={history.length} />
        <Stat icon={Sparkles} label="First chapter" value="I" accent="var(--c-gold)" />
        <Stat icon={HistoryIcon} label="Age of lore" value="Ancient" accent="var(--c-purple)" />
        <Stat icon={Search} label="Shown now" value={results.length} accent="var(--c-blue)" />
      </div>

      <div className="panel mb-10 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder="Search the chronicles…" />
        <p className="mt-3 text-[0.7rem] text-mist/50">Select a chapter to unfold its full text.</p>
      </div>

      <SectionTitle note={`${results.length} of ${history.length} chapters`} icon={HistoryIcon}>Chronicle of Fa’Diel</SectionTitle>

      {results.length ? (
        <div className="relative mt-8">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/30 to-transparent md:left-1/2" />
          <div className="space-y-5">
            {results.map((chapter, i) => {
              const isOpen = expanded.has(chapter.slug) || Boolean(query.trim())
              return (
                <div key={chapter.slug} className={`relative pl-12 md:w-[calc(50%-2rem)] md:pl-0 ${i % 2 ? 'md:ml-auto' : ''}`}>
                  <span className="absolute left-[0.6rem] top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-gold/40 bg-[var(--c-bg-elevated)] font-display text-[0.55rem] text-gold shadow-[0_0_16px_-4px_rgba(227,189,114,0.7)] md:left-auto md:-right-[3.05rem] md:top-6" style={i % 2 ? { left: '-3.05rem', right: 'auto' } : {}}>
                    {chapter.order}
                  </span>
                  <div className="panel panel-hover overflow-hidden">
                    <button type="button" onClick={() => toggle(chapter.slug)} className="flex w-full items-start gap-4 p-5 text-left transition hover:bg-white/[0.025]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 font-display text-sm text-gold">
                        {String(chapter.order).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-lg font-semibold text-[var(--c-heading)]">{chapter.name}</span>
                        <span className="mt-1 block line-clamp-2 text-[0.78rem] leading-relaxed text-mist/60">{chapter.description}</span>
                      </span>
                      <ChevronDown size={17} className={`mt-1 shrink-0 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="animate-rise border-t border-emerald-300/8 bg-black/20 px-5 py-4">
                        {chapter.html ? <Markdown html={chapter.html} /> : <p className="text-sm text-mist/60">No further text recorded.</p>}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <EmptyState query={query} onClear={() => setQuery('')} />
      )}
    </div>
  )
}
