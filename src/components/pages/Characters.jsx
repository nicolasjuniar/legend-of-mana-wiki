import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Users, ChevronLeft, ChevronRight, ScrollText, Sparkles } from 'lucide-react'
import {
  PageHeader, SearchField, EmptyState, Sprite, Badge, BackLink, SectionTitle,
} from '../UI'
import Markdown from '../Markdown'
import characters from '../../data/characters.json'
import events from '../../data/events.json'

const byName = [...characters].sort((a, b) => a.name.localeCompare(b.name))
const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

function Portrait({ character, hero = false }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-gold/15 bg-[#050f0a] ${hero ? 'h-72 sm:h-96' : 'h-44'}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(227,189,114,0.14),transparent_70%)]" />
      <div className="absolute inset-3 rounded-xl border border-dashed border-gold/15 sm:inset-4" />
      <span className="absolute left-3 top-3 h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_var(--c-gold)]" />
      <span className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full bg-leaf/70" />
      <Sprite
        src={character.image}
        alt={character.name}
        className={`relative object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.8)] transition duration-500 hover:scale-105 ${hero ? 'h-[88%] w-[88%]' : 'h-4/5 w-4/5'}`}
      />
    </div>
  )
}

function CharNav({ item, dir }) {
  if (!item) return null
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <Link to={`/characters/${item.slug}`} className={`panel panel-hover group flex flex-1 items-center gap-3 p-4 ${dir === 'next' ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/5 text-gold transition group-hover:border-gold/50"><Icon size={17} /></span>
      <span className="min-w-0">
        <span className="block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-mist/50">{dir === 'prev' ? 'Previous' : 'Next'} character</span>
        <span className="block truncate font-display text-base text-[var(--c-heading)] group-hover:text-gold">{item.name}</span>
      </span>
    </Link>
  )
}

function CharacterList() {
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const q = norm(query.trim())
    return byName.filter((c) => !q || norm(`${c.name} ${c.description}`).includes(q))
  }, [query])

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Characters of Fa’Diel"
        subtitle="Heroes, guardians, Jumi, and wandering souls. Meet the companions whose stories intertwine with your own."
        icon={Users}
      />
      <div className="panel mb-8 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder="Search by name or description…" />
      </div>
      {results.length ? (
        <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((character) => (
            <Link key={character.slug} to={`/characters/${character.slug}`} className="panel panel-hover group flex flex-col p-3">
              <Portrait character={character} />
              <div className="px-1 pb-1 pt-4">
                <h3 className="font-display text-lg font-semibold text-[var(--c-heading)] group-hover:text-gold">{character.name}</h3>
                <p className="mt-1.5 line-clamp-3 text-[0.76rem] leading-relaxed text-mist/60">{character.description}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState query={query} onClear={() => setQuery('')} />
      )}
    </div>
  )
}

function CharacterDetail({ slug }) {
  const character = characters.find((c) => c.slug === slug)
  if (!character) {
    return (
      <div className="panel mx-auto max-w-xl px-6 py-16 text-center animate-rise">
        <Users size={30} className="mx-auto mb-4 text-gold" strokeWidth={1.4} />
        <p className="heading-kicker mb-2">Unknown face</p>
        <h1 className="font-display text-3xl text-[var(--c-heading)]">No record of that name</h1>
        <Link to="/characters" className="btn btn-primary mt-7">Back to characters</Link>
      </div>
    )
  }
  const index = byName.findIndex((c) => c.slug === slug)
  const name = norm(character.name)
  const related = events.filter((e) =>
    norm(`${e.name} ${e.description}`).includes(name),
  )

  return (
    <div className="animate-rise">
      <BackLink to="/characters">All characters</BackLink>
      <section className="panel relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative grid gap-7 p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Portrait character={character} hero />
          <div className="flex flex-col justify-center">
            <p className="heading-kicker mb-2">Cast · Portrait {String(index + 1).padStart(2, '0')}</p>
            <h1 className="font-display text-4xl font-semibold text-[var(--c-heading)] sm:text-5xl">{character.name}</h1>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge color="var(--c-gold)"><Sparkles size={12} /> Character</Badge>
              <Badge color="var(--c-leaf)"><ScrollText size={12} /> {related.length} linked events</Badge>
            </div>
            <div className="prose-lom mt-6"><Markdown html={character.html} /></div>
          </div>
        </div>
      </section>

      <section className="panel mt-6 p-5 sm:p-7">
        <SectionTitle icon={ScrollText} note="From the walkthrough">Appears in these events</SectionTitle>
        {related.length ? (
          <div className="grid gap-2 sm:grid-cols-2">
            {related.map((event) => (
              <Link key={event.slug} to={`/events/${event.slug}`} className="group flex items-center gap-3 rounded-xl border border-emerald-300/8 bg-black/20 p-3 transition hover:border-gold/30 hover:bg-gold/5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/25 font-display text-xs text-gold">
                  {event.order}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--c-heading)] group-hover:text-gold">{event.name}</span>
                {event.arc && <Badge color="var(--c-leaf)">{event.arc}</Badge>}
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-mist/55">No event descriptions mention {character.name} directly — their story unfolds across the wider chronicle.</p>
        )}
      </section>

      <nav className="mt-8 flex flex-col gap-3 sm:flex-row">
        <CharNav item={byName[index - 1]} dir="prev" />
        <CharNav item={byName[index + 1]} dir="next" />
      </nav>
    </div>
  )
}

export default function Characters() {
  const { slug } = useParams()
  return slug ? <CharacterDetail slug={slug} /> : <CharacterList />
}
