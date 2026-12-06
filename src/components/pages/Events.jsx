import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import {
  ArrowRight, BookMarked, ChevronLeft, ChevronRight, Compass,
  ScrollText, Sparkles,
} from 'lucide-react'
import events from '../../data/events.json'
import {
  BackLink, Badge, EmptyState, Filters, PageHeader, SearchField, SectionTitle,
} from '../UI'
import Markdown from '../Markdown'

const plain = (text) =>
  String(text || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&(amp|quot|nbsp|apos);/g, (_, key) => ({ amp: '&', quot: '"', nbsp: ' ', apos: "'" }[key]))
    .replace(/\s+/g, ' ')
    .trim()

function Medallion({ children, large = false }) {
  return (
    <div className={`relative flex shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gradient-to-br from-[#3b3520] via-[#19271b] to-[var(--c-bg-elevated)] font-display font-semibold text-gold shadow-[0_0_28px_-8px_rgba(227,189,114,0.75)] ${large ? 'h-20 w-20 text-2xl sm:h-24 sm:w-24 sm:text-3xl' : 'h-12 w-12 text-sm'}`}>
      <span className="absolute inset-1 rounded-full border border-dashed border-gold/20" />
      <span className="relative">{children}</span>
    </div>
  )
}

function EventList() {
  const location = useLocation()
  const [query, setQuery] = useState('')
  const [arc, setArc] = useState(() => location.state?.arc || 'all')

  useEffect(() => {
    if (location.state?.arc) setArc(location.state.arc)
  }, [location.state])

  const arcs = useMemo(() => {
    const counts = new Map()
    events.forEach((event) => {
      if (event.arc) counts.set(event.arc, (counts.get(event.arc) || 0) + 1)
    })
    return [...counts.entries()].map(([value, count]) => ({ value, label: value, count }))
  }, [])

  const options = [{ value: 'all', label: 'All events', count: events.length }, ...arcs]

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return events.filter((event) => {
      const matchesArc = arc === 'all' || event.arc === arc
      const haystack = `${event.name} ${event.arc} ${plain(event.description)}`.toLowerCase()
      return matchesArc && (!q || haystack.includes(q))
    })
  }, [query, arc])

  const clear = () => {
    setQuery('')
    setArc('all')
  }

  return (
    <>
      <PageHeader
        kicker="Walkthrough"
        title="Event Walkthrough"
        subtitle="Every story beat in the order it unfolds. Follow the chronicle of Fa’Diel, one event at a time."
        icon={ScrollText}
      >
        <div className="hidden flex-col items-end gap-2 sm:flex">
          <span className="chip border-gold/30 text-gold"><Sparkles size={12} /> {events.length} chronicles</span>
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-mist/40">Arc by arc</span>
        </div>
      </PageHeader>

      <div className="panel mb-8 space-y-4 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder="Search events, arcs, descriptions…"
            className="sm:max-w-md"
          />
          <span className="shrink-0 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-mist/50">
            Showing {results.length} of {events.length}
          </span>
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-emerald-300/12 to-transparent" />
        <Filters options={options} value={arc} onChange={setArc} />
      </div>

      <SectionTitle note={`${results.length} walkthroughs`}>The Chronicle</SectionTitle>

      {results.length > 0 ? (
        <div className="stagger grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((event) => (
            <Link
              key={event.slug}
              to={`/events/${event.slug}`}
              className="panel panel-hover group relative flex gap-4 overflow-hidden p-5"
            >
              <span className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-leaf/5 blur-2xl transition duration-500 group-hover:bg-gold/10" />
              <Medallion>{String(event.order).padStart(2, '0')}</Medallion>
              <div className="relative min-w-0 flex-1">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-[0.6rem] font-bold uppercase tracking-[0.22em] text-gold/70">
                    Event {String(event.order).padStart(2, '0')}
                  </span>
                  <ArrowRight size={15} className="shrink-0 text-mist/30 transition duration-300 group-hover:translate-x-1 group-hover:text-gold" />
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-[var(--c-heading)] transition group-hover:text-gold">
                  {event.name}
                </h3>
                {event.arc && (
                  <div className="mt-2"><Badge color="var(--c-leaf)">{event.arc}</Badge></div>
                )}
                <p className="mt-3 line-clamp-2 text-[0.78rem] leading-relaxed text-mist/60">
                  {plain(event.description)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState query={query} onClear={clear} />
      )}
    </>
  )
}

function UnknownEvent() {
  return (
    <div className="panel mx-auto max-w-xl px-8 py-16 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/25 bg-gold/5 text-gold">
        <Compass size={30} strokeWidth={1.5} />
      </div>
      <p className="heading-kicker mt-5">Uncharted territory</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--c-heading)]">This event is not in the chronicle</h1>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mist/65">
        The trail you followed fades into the forest. Try the full walkthrough index and pick up the story from there.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link to="/events" className="btn btn-primary">Browse all events</Link>
        <Link to="/" className="btn btn-ghost">Return home</Link>
      </div>
    </div>
  )
}

function EventDetail({ slug }) {
  const index = events.findIndex((event) => event.slug === slug)
  if (index < 0) return <UnknownEvent />

  const event = events[index]
  const prev = events[index - 1]
  const next = events[index + 1]
  const sameArc = event.arc
    ? events.filter((item) => item.arc === event.arc && item.slug !== slug)
    : []
  const neighbours = [...events.slice(Math.max(0, index - 4), index), ...events.slice(index + 1, index + 5)]
  const related = (sameArc.length ? sameArc : neighbours).slice(0, 7)

  return (
    <>
      <BackLink to="/events">All events</BackLink>

      <div className="panel relative mb-6 overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold/8 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-20 w-20 animate-glow rounded-full bg-leaf/10 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-5 sm:gap-7">
          <Medallion large>{String(event.order).padStart(2, '0')}</Medallion>
          <div className="min-w-0 flex-1">
            <p className="heading-kicker mb-2">Chapter {String(event.order).padStart(2, '0')} · {events.length} total</p>
            <h1 className="font-display text-3xl font-semibold leading-tight text-[var(--c-heading)] sm:text-[2.5rem]">
              {event.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {event.arc ? <Badge color="var(--c-gold)">Arc · {event.arc}</Badge> : <Badge color="var(--c-leaf)">Standalone event</Badge>}
              <span className="text-[0.7rem] uppercase tracking-[0.18em] text-mist/45">Walkthrough guide</span>
            </div>
          </div>
        </div>
      </div>

      <div className="panel mb-7 flex flex-wrap items-center gap-4 p-4">
        <span className="heading-kicker">Story progress</span>
        <div className="h-1.5 min-w-[120px] flex-1 overflow-hidden rounded-full bg-emerald-950">
          <div
            className="h-full rounded-full bg-gradient-to-r from-leaf to-gold transition-all duration-500"
            style={{ width: `${(event.order / events.length) * 100}%` }}
          />
        </div>
        <span className="font-display text-sm text-gold">{event.order} / {events.length}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">
        <article className="panel min-w-0 p-6 sm:p-8">
          <p className="heading-kicker mb-5">Walkthrough</p>
          <Markdown html={event.html} />
          <div className="rune-divider mt-10 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold/55">
            Event complete
          </div>
        </article>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="panel p-5">
            <div className="mb-4 flex items-center gap-2">
              <BookMarked size={16} className="text-gold" />
              <h2 className="font-display text-lg text-[var(--c-heading)]">Story arc</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/events" className="chip chip-active">All arcs</Link>
              {event.arc ? (
                <Link to="/events" state={{ arc: event.arc }} className="chip">{event.arc}</Link>
              ) : (
                <span className="chip">Standalone</span>
              )}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-mist/55">
              {sameArc.length
                ? `This chapter belongs to the ${event.arc} arc. Follow the threads below to continue it.`
                : 'This moment stands alone in the chronicle, but nearby events keep the story moving.'}
            </p>
          </div>

          <div className="panel p-5">
            <h2 className="mb-4 font-display text-lg text-[var(--c-heading)]">
              {sameArc.length ? 'Same arc' : 'Nearby events'}
            </h2>
            <ul className="space-y-1.5">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/events/${item.slug}`}
                    className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-emerald-300/8 ${item.slug === slug ? 'bg-gold/10' : ''}`}
                  >
                    <span className="font-display text-xs text-gold/75">{String(item.order).padStart(2, '0')}</span>
                    <span className="min-w-0 flex-1 truncate text-[0.78rem] text-mist/70 transition group-hover:text-[var(--c-heading)]">
                      {item.name}
                    </span>
                    <ArrowRight size={12} className="shrink-0 text-transparent transition group-hover:translate-x-0.5 group-hover:text-gold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link to={`/events/${prev.slug}`} className="panel panel-hover group flex items-center gap-4 p-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold transition group-hover:bg-gold/15">
              <ChevronLeft size={18} />
            </span>
            <span className="min-w-0">
              <span className="block text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold/70">Previous event</span>
              <span className="block truncate font-display text-sm text-[var(--c-heading)]">{prev.name}</span>
            </span>
          </Link>
        ) : (
          <div className="panel flex items-center gap-3 p-4 opacity-45">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-300/15 text-mist/40">
              <ChevronLeft size={18} />
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-mist/50">Beginning of the chronicle</span>
          </div>
        )}

        {next ? (
          <Link to={`/events/${next.slug}`} className="panel panel-hover group flex items-center gap-4 p-4 sm:flex-row-reverse sm:text-right">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/5 text-gold transition group-hover:bg-gold/15">
              <ChevronRight size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold/70">Next event</span>
              <span className="block truncate font-display text-sm text-[var(--c-heading)]">{next.name}</span>
            </span>
          </Link>
        ) : (
          <div className="panel flex items-center gap-3 p-4 opacity-45">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-300/15 text-mist/40">
              <ChevronRight size={18} />
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-mist/50">End of the chronicle</span>
          </div>
        )}
      </div>
    </>
  )
}

export default function Events() {
  const { slug } = useParams()
  return slug ? <EventDetail slug={slug} /> : <EventList />
}
