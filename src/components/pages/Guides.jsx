import { Link, useParams } from 'react-router-dom'
import {
  BookOpen, Compass, ArrowRight, Sparkles, Search, Keyboard, ScrollText, Map,
} from 'lucide-react'
import { PageHeader, Badge, BackLink, SectionTitle } from '../UI'
import Markdown from '../Markdown'
import guides from '../../data/guides.json'

const fallbackBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]))

export default function Guides({ slug: propSlug }) {
  const params = useParams()
  const slug = propSlug || params.slug
  const guide = fallbackBySlug[slug]

  if (!guide) {
    return (
      <div className="panel mx-auto max-w-xl px-6 py-16 text-center animate-rise">
        <BookOpen size={30} className="mx-auto mb-4 text-gold" strokeWidth={1.4} />
        <p className="heading-kicker mb-2">Missing page</p>
        <h1 className="font-display text-3xl text-[var(--c-heading)]">That guide is not in the archive</h1>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {guides.map((g) => <Link key={g.slug} to={`/guides/${g.slug}`} className="btn btn-primary">{g.name}</Link>)}
        </div>
      </div>
    )
  }

  const others = guides.filter((g) => g.slug !== slug)
  const isSpeed = slug === 'speed-run'

  return (
    <div className="animate-rise">
      <BackLink to="/">Overview</BackLink>
      <PageHeader
        kicker="Walkthrough"
        title={guide.name}
        subtitle={isSpeed
          ? 'A condensed route through the main story — use it once you know the world.'
          : 'Everything you need before your first step: character, weapon, play area, Home and the path to Flip-Kick.'}
        icon={isSpeed ? Compass : BookOpen}
      >
        <Badge color="var(--c-gold)"><Sparkles size={12} /> {guide.subtitle}</Badge>
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="panel p-5 sm:p-8">
          <Markdown html={guide.html} />
        </article>

        <aside className="space-y-5">
          <div className="panel p-5">
            <p className="heading-kicker mb-4">Other guides</p>
            <div className="space-y-2">
              {others.map((other) => (
                <Link key={other.slug} to={`/guides/${other.slug}`} className="group flex items-center gap-3 rounded-xl border border-emerald-300/8 bg-black/20 p-3 transition hover:border-gold/30 hover:bg-gold/5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/15 bg-black/30">
                    {other.slug === 'speed-run' ? <Compass size={16} className="text-gold" /> : <BookOpen size={16} className="text-gold" />}
                  </div>
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--c-heading)] group-hover:text-gold">{other.name}</span>
                  <ArrowRight size={14} className="shrink-0 text-mist/35 group-hover:text-gold" />
                </Link>
              ))}
            </div>
          </div>

          <div className="panel p-5">
            <SectionTitle icon={ScrollText}>Useful paths</SectionTitle>
            <div className="space-y-1.5 text-sm">
              <Link to="/events" className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-mist/70 hover:bg-white/5 hover:text-gold"><ScrollText size={14} className="text-gold/70" /> Event order</Link>
              <Link to="/maps" className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-mist/70 hover:bg-white/5 hover:text-gold"><Map size={14} className="text-gold/70" /> Artifact placements</Link>
              <Link to="/abilities" className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-mist/70 hover:bg-white/5 hover:text-gold"><Sparkles size={14} className="text-gold/70" /> Ability list</Link>
            </div>
          </div>

          <div className="glass rounded-2xl p-5 text-[0.78rem] leading-relaxed text-mist/65">
            <Keyboard size={18} className="mb-3 text-gold" strokeWidth={1.5} />
            <p>Press <b className="text-gold">⌘K</b> anywhere to search the entire codex — including events, weapons and lore.</p>
            <p className="mt-2 flex items-center gap-1.5"><Search size={12} className="text-leaf" /> Try searching for an Artifact name.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
