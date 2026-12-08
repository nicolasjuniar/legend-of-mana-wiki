import { Link } from 'react-router-dom'
import {
  Info, ExternalLink, Sparkles, Keyboard, Search, ArrowRight, Heart,
  Database, BookOpen, Bug, ScrollText, Map, History,
} from 'lucide-react'
import { PageHeader, SectionTitle, Stat, Badge } from '../UI'
import { db } from '../../lib/data'
import { navGroups } from '../../data/nav'
import { sources } from '../../data/gamefaqs'
import { communitySources } from '../../data/community'
import universal from '../../data/universal-guide.json'

const universalSource = {
  id: 'universal',
  title: 'Legend of Mana Universal Guide v2.00',
  author: 'Sky Render',
  url: 'https://www.gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs',
  use: 'Ability requirements, battle counts, ST codes and ST Keys',
}

const sectionIcons = { '/monsters': Bug, '/events': ScrollText, '/maps': Map, '/history': History, '/guides/get-started': BookOpen }

export default function Extras() {
  const counts = db.meta.counts
  const total = Object.values(counts).reduce((a, b) => a + b, 0)

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="The World"
        title="Extras & Credits"
        subtitle="A little about this offline codex, where the information comes from, and how to make the most of it."
        icon={Info}
      />

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="panel p-6 sm:p-8">
          <p className="heading-kicker mb-3">About this project</p>
          <h2 className="font-display text-2xl font-semibold text-[var(--c-heading)]">An archive that travels with you</h2>
          <p className="mt-4 text-sm leading-[1.9] text-mist/75">
            This wiki is a completely offline React build. The core pages, sprites, maps and lore come from the public
            source of <span className="text-gold">legendofmana.info</span>, while the GameFAQs Compendium adds structured facts from community guides on <span className="text-gold">GameFAQs</span>. Everything is bundled into the app — no network connection is needed after installation.
          </p>
          <p className="mt-4 text-sm leading-[1.9] text-mist/75">
            Data is organized into searchable encyclopedias and walkthroughs, so you can plan a run, identify a drop, or read the world's history while the console is switched off.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge color="var(--c-leaf)">React + Tailwind</Badge>
            <Badge color="var(--c-gold)">Fully offline</Badge>
            <Badge color="var(--c-purple)">Scraped dataset</Badge>
          </div>
        </div>

        <div className="panel relative overflow-hidden p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/10 blur-3xl" />
          <p className="heading-kicker mb-4">Attribution</p>
          <a href="https://legendofmana.info/" target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 font-display text-xl text-[var(--c-heading)] hover:text-gold">
            legendofmana.info <ExternalLink size={15} className="text-gold/70 transition group-hover:translate-x-0.5" />
          </a>
          <p className="mt-3 text-sm leading-relaxed text-mist/70">
            Original fan site designed and hand-coded by <span className="text-gold">Craig Erskine</span>. All the walkthrough knowledge and encyclopedias originate from his work.
          </p>
          <div className="rune-divider my-6 text-xs">✦</div>
          <p className="text-[0.78rem] leading-relaxed text-mist/55">
            Legend of Mana game media and intellectual property © Square Enix. This is a non-commercial fan project; no ownership of the original game is claimed.
          </p>
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle icon={Database} note="Bundled in this build">By the numbers</SectionTitle>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat icon={Bug} label="Monsters & pets" value={counts.monsters} />
          <Stat icon={ScrollText} label="Events" value={counts.events} accent="var(--c-gold)" />
          <Stat icon={Map} label="Locations" value={counts.maps} accent="var(--c-blue)" />
          <Stat icon={History} label="Lore chapters" value={counts.history} accent="var(--c-purple)" />
        </div>
        <p className="mt-3 text-center text-[0.7rem] uppercase tracking-[0.2em] text-mist/45">{total} records in the offline archive</p>
      </section>

      <section className="mt-12">
        <SectionTitle icon={Sparkles}>Shortcuts & tips</SectionTitle>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="glass flex items-start gap-4 rounded-2xl p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 text-gold"><Keyboard size={20} strokeWidth={1.5} /></div>
            <div>
              <p className="font-display text-lg text-[var(--c-heading)]">Find anything, instantly</p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist/65">Press <b className="text-gold">⌘K</b> (or <b className="text-gold">Ctrl+K</b>) to search monsters, events, items, techniques and lore from anywhere in the wiki.</p>
            </div>
          </div>
          <div className="glass flex items-start gap-4 rounded-2xl p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 text-gold"><Search size={20} strokeWidth={1.5} /></div>
            <div>
              <p className="font-display text-lg text-[var(--c-heading)]">Every list is filterable</p>
              <p className="mt-1.5 text-sm leading-relaxed text-mist/65">Bestiary by creature type, produce by colour, events by story arc. Use the arrows in search results to move quickly.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle icon={BookOpen}>Explore the codex</SectionTitle>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {navGroups.flatMap((group) => group.items).map((item) => {
            const Icon = sectionIcons[item.to] || item.icon
            return (
              <Link key={item.to} to={item.to} className="panel panel-hover group flex items-center gap-3 p-4">
                <Icon size={18} className="shrink-0 text-gold" strokeWidth={1.5} />
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--c-heading)] group-hover:text-gold">{item.label}</span>
                <ArrowRight size={14} className="text-mist/30 transition group-hover:translate-x-1 group-hover:text-gold" />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="mt-12">
        <SectionTitle icon={Database} note="Additional facts & mechanics">Further Reading</SectionTitle>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist/65">
          The GameFAQs Compendium pages are built from structured facts drawn from these community guides. Each entry links back to its original author.
        </p>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {[...sources, ...communitySources, universalSource].map((source) => (
            <a key={source.id} href={source.url} target="_blank" rel="noreferrer" className="panel panel-hover group flex items-start gap-3 p-4">
              <ExternalLink size={14} className="mt-0.5 shrink-0 text-gold/60" />
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-[var(--c-heading)] group-hover:text-gold">{source.title}</span>
                <span className="block text-[0.7rem] text-mist/50">{source.author} · {source.use}</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <p className="mt-12 flex items-center justify-center gap-2 text-center text-xs text-mist/45">
        Made with <Heart size={12} className="text-gold/70" /> for the world of Fa’Diel
      </p>
    </div>
  )
}
