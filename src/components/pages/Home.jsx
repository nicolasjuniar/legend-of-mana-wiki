import { Link } from 'react-router-dom'
import {
  ArrowRight, Bug, Sprout, Sword, Zap, Users, Store, FlaskConical,
  ScrollText, Map, BookOpen, History, Search, Sparkles, Compass, Play,
  Skull, WandSparkles, TrendingUp, ListChecks,
} from 'lucide-react'
import { db } from '../../lib/data'
import { SectionTitle, Badge, Stat } from '../UI'

const gateways = [
  { to: '/monsters', label: 'Monsters & Pets', sub: '65 creatures & companions', icon: Bug, tint: 'var(--c-coral)', image: '/img/encyclopedias/monsters-pets/beholder.png' },
  { to: '/produce', label: 'Produce', sub: 'Grow perfect crops', icon: Sprout, tint: 'var(--c-leaf)', image: '/img/encyclopedias/produce/apricat.png' },
  { to: '/equipment', label: 'Equipment', sub: 'Weapons & armor', icon: Sword, tint: 'var(--c-gold)', image: '/img/encyclopedias/weapons/1h-sword.png' },
  { to: '/abilities', label: 'Abilities & Techs', sub: 'Build your skill tree', icon: Zap, tint: 'var(--c-blue)', image: '/img/ltr/f.png' },
  { to: '/characters', label: 'Characters', sub: 'The cast of Fa’Diel', icon: Users, tint: 'var(--c-purple)', image: '/img/encyclopedias/npc/larc.png' },
  { to: '/shops', label: 'Shops & Stores', sub: 'Items, seeds & prices', icon: Store, tint: 'var(--c-gold)', image: '/img/ltr/s.png' },
  { to: '/recipes', label: 'Tempering', sub: 'Forging recipes', icon: FlaskConical, tint: 'var(--c-leaf)', image: '/img/ltr/t.png' },
  { to: '/history', label: 'World History', sub: '72 chapters of lore', icon: History, tint: 'var(--c-muted)', image: '/img/ltr/h.png' },
]

const floaters = [
  { src: '/img/encyclopedias/monsters-pets/beholder.png', className: 'right-[6%] top-[16%] w-24 sm:w-32', delay: '0s' },
  { src: '/img/encyclopedias/monsters-pets/chocobo.png', className: 'right-[30%] top-[8%] w-16 sm:w-24', delay: '1.2s' },
  { src: '/img/encyclopedias/produce/apricat.png', className: 'right-[40%] bottom-[18%] w-16 sm:w-24', delay: '0.6s' },
  { src: '/img/encyclopedias/monsters-pets/tomato-man.png', className: 'right-[10%] bottom-[12%] w-20 sm:w-28', delay: '1.8s' },
]

function GatewayCard({ item, index }) {
  const Icon = item.icon
  return (
    <Link
      to={item.to}
      className="panel panel-hover group flex items-center gap-4 p-4 animate-rise"
      style={{ animationDelay: `${index * 45}ms` }}
    >
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/5 bg-black/25">
        <div className="absolute inset-2 rounded-full opacity-20 blur-xl" style={{ background: item.tint }} />
        <img src={item.image} alt="" className="relative h-14 w-14 object-contain [image-rendering:pixelated] transition duration-300 group-hover:scale-110" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <Icon size={14} className="shrink-0" style={{ color: item.tint }} />
          <h3 className="truncate font-display text-base font-semibold text-[var(--c-heading)]">{item.label}</h3>
        </div>
        <p className="mt-0.5 truncate text-[0.72rem] text-mist/55">{item.sub}</p>
      </div>
      <ArrowRight size={16} className="shrink-0 text-mist/30 transition group-hover:translate-x-1 group-hover:text-gold" />
    </Link>
  )
}

export default function Home() {
  const { meta, monsters, events, history, maps } = db
  const featured = ['beholder', 'chocobo', 'tomato-man', 'sky-dragon']
    .map((slug) => monsters.find((m) => m.slug === slug))
    .filter(Boolean)
  const firstLore = history[0]

  return (
    <div className="space-y-16">
      {/* --------------------------------------------------------------- hero */}
      <section className="relative overflow-hidden rounded-[2rem] border border-gold/20 bg-[var(--c-bg-elevated)] shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)]">
        <div className="absolute inset-0 bg-cover bg-center opacity-45" style={{ backgroundImage: 'url(/img/lom-hd.jpg)' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--c-bg)] via-[var(--c-bg)]/90 to-[var(--c-bg)]/25" />
        <div className="absolute inset-x-0 top-0 h-32 bg-repeat-x bg-top opacity-30" style={{ backgroundImage: 'url(/img/clouds.png)' }} />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-repeat-x bg-bottom opacity-35" style={{ backgroundImage: 'url(/img/mountains.png)' }} />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-repeat-x bg-bottom opacity-45" style={{ backgroundImage: 'url(/img/tree-line.png)' }} />
        <div className="absolute -right-8 top-0 hidden h-[115%] opacity-60 lg:block">
          <img src="/img/tree.png" alt="" className="h-full w-auto object-contain" />
        </div>
        <div className="pointer-events-none absolute -left-32 -top-40 h-96 w-96 rounded-full bg-leaf/10 blur-[100px]" />

        <div className="relative grid min-h-[540px] items-center gap-8 px-6 py-14 sm:px-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-16">
          <div className="max-w-2xl animate-rise">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-black/40 px-3 py-1.5 backdrop-blur">
              <Sparkles size={13} className="text-gold" />
              <span className="text-[0.64rem] font-bold uppercase tracking-[0.24em] text-gold/90">The complete offline codex</span>
            </div>
            <h1 className="font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--c-heading)]">
              The World of
              <span className="block text-gradient">Fa’Diel</span>
            </h1>
            <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-mist/80 sm:text-lg">
              Every monster, seed, sword, skill and story — gathered from the depths of Legend of Mana and preserved for wandering players.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/monsters" className="btn btn-primary">
                Explore the bestiary <ArrowRight size={15} />
              </Link>
              <Link to="/guides/get-started" className="btn btn-ghost">
                <Play size={14} /> Begin the journey
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-mist/45">
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-leaf shadow-[0_0_8px_var(--c-leaf)]" /> No connection needed</span>
              <span className="flex items-center gap-1.5"><Search size={12} className="text-gold/70" /> Press ⌘K to search</span>
            </div>
          </div>

          <div className="relative hidden h-[380px] lg:block">
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15" />
            <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 animate-spin-slow rounded-full border border-dashed border-emerald-300/15" />
            <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-emerald-400/5 blur-2xl" />
            <img src="/img/game.png" alt="Legend of Mana game art" className="absolute left-1/2 top-1/2 w-52 -translate-x-1/2 -translate-y-1/2 rotate-[-6deg] rounded-xl border border-gold/25 shadow-2xl animate-float-slow" />
            {floaters.map((f, i) => (
              <div key={f.src} className={`absolute ${f.className} animate-float`} style={{ animationDelay: f.delay }}>
                <div className="rounded-2xl bg-black/30 p-2 shadow-xl backdrop-blur-sm">
                  <img src={f.src} alt="" className="w-full object-contain [image-rendering:pixelated]" />
                </div>
              </div>
            ))}
            <span className="absolute left-[12%] top-[24%] font-display text-2xl text-gold/40">✦</span>
            <span className="absolute bottom-[22%] left-[8%] font-display text-xl text-leaf/40">❖</span>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- stats */}
      <section className="stagger grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={Bug} label="Monsters catalogued" value={meta.counts.monsters} />
        <Stat icon={ScrollText} label="Events documented" value={meta.counts.events} accent="var(--c-gold)" />
        <Stat icon={Map} label="Locations mapped" value={meta.counts.maps} accent="var(--c-blue)" />
        <Stat icon={History} label="Lore chapters" value={meta.counts.history} accent="var(--c-purple)" />
      </section>

      {/* ----------------------------------------------------------- gateways */}
      <section>
        <SectionTitle note="Pick a path" icon={Compass}>Gateways to the codex</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {gateways.map((item, i) => <GatewayCard key={item.to} item={item} index={i} />)}
        </div>
      </section>

      {/* ---------------------------------------------------------- featured */}
      <section>
        <SectionTitle note="A few familiar faces" icon={Bug}>Featured creatures</SectionTitle>
        <div className="stagger grid grid-cols-2 gap-3 md:grid-cols-4">
          {featured.map((m) => (
            <Link key={m.slug} to={`/monsters/${m.slug}`} className="panel panel-hover group flex flex-col items-center p-5 text-center">
              <div className="relative mb-3 flex h-28 w-full items-center justify-center rounded-xl bg-gradient-to-b from-emerald-300/5 to-transparent">
                <div className="absolute h-20 w-20 rounded-full bg-emerald-300/10 blur-2xl transition group-hover:bg-gold/15" />
                <img src={m.image} alt={m.name} className="relative h-24 w-24 object-contain [image-rendering:pixelated] transition duration-300 group-hover:scale-110" />
              </div>
              <p className="font-display text-sm font-semibold text-[var(--c-heading)]">{m.name}</p>
              <Badge color="var(--c-leaf)" className="mt-2">{m.type}</Badge>
            </Link>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------- gamefaqs set */}
      <section>
        <SectionTitle note="Extra guides from the community" icon={BookOpen}>More from the compendium</SectionTitle>
        <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: '/bosses', label: 'Boss Compendium', sub: '46 encounters ranked', icon: Skull, tint: 'var(--c-coral)' },
            { to: '/leveling', label: 'Level-Up Guide', sub: 'Stat growth by weapon', icon: TrendingUp, tint: 'var(--c-leaf)' },
            { to: '/magic', label: 'Magic & Instruments', sub: '96 spells catalogued', icon: WandSparkles, tint: 'var(--c-purple)' },
            { to: '/checklist', label: 'Collector’s List', sub: '88 pieces & drop levels', icon: ListChecks, tint: 'var(--c-gold)' },
          ].map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.to} to={item.to} className="panel panel-hover group flex items-center gap-3 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-black/25" style={{ borderColor: `${item.tint}44`, color: item.tint }}>
                  <Icon size={19} strokeWidth={1.5} />
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-display text-sm font-semibold text-[var(--c-heading)] group-hover:text-gold">{item.label}</span>
                  <span className="block truncate text-[0.68rem] text-mist/50">{item.sub}</span>
                </span>
                <ArrowRight size={14} className="shrink-0 text-mist/30 transition group-hover:translate-x-1 group-hover:text-gold" />
              </Link>
            )
          })}
        </div>
      </section>

      {/* --------------------------------------------------------------- lore */}
      <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="panel relative overflow-hidden p-7 sm:p-9">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
          <p className="heading-kicker mb-4">From the first chapter</p>
          <h2 className="font-display text-3xl font-semibold text-[var(--c-heading)]">{firstLore?.name}</h2>
          <p className="mt-4 max-w-xl text-sm leading-[1.9] text-mist/75">{firstLore?.description}</p>
          <Link to="/history" className="btn btn-ghost mt-7">
            Read all {meta.counts.history} chapters <ArrowRight size={15} />
          </Link>
          <span className="pointer-events-none absolute bottom-4 right-6 font-display text-7xl text-gold/10">❖</span>
        </div>

        <div className="panel p-7 sm:p-9">
          <div className="mb-5 flex items-center justify-between">
            <p className="heading-kicker">The road ahead</p>
            <Link to="/events" className="flex items-center gap-1 text-[0.7rem] font-bold uppercase tracking-wider text-gold/80 hover:text-gold">
              All events <ArrowRight size={12} />
            </Link>
          </div>
          <ol className="relative space-y-4 border-l border-emerald-300/15 pl-6">
            {events.slice(0, 5).map((event) => (
              <li key={event.slug} className="relative">
                <span className="absolute -left-[1.95rem] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-gold/30 bg-[var(--c-bg-elevated)] font-display text-[0.6rem] text-gold">
                  {event.order}
                </span>
                <Link to={`/events/${event.slug}`} className="group block">
                  <p className="font-display text-sm font-semibold text-[var(--c-heading)] transition group-hover:text-gold">{event.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-[0.72rem] text-mist/50">{event.description}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* --------------------------------------------------------- final CTA */}
      <section className="glass relative overflow-hidden rounded-3xl px-7 py-10 text-center sm:px-12">
        <div className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-48 w-96 rounded-full bg-leaf/10 blur-3xl" />
        <BookOpen size={26} className="mx-auto mb-4 text-gold" strokeWidth={1.3} />
        <h2 className="font-display text-2xl font-semibold text-[var(--c-heading)] sm:text-3xl">Your adventure begins with a single land placement.</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-mist/70">
          Follow the setup guide, place your Artifacts, and walk the complete event order exactly as the original guide intended.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/guides/get-started" className="btn btn-primary">Get started <ArrowRight size={15} /></Link>
          <Link to="/maps" className="btn btn-ghost">Maps & Artifacts</Link>
        </div>
      </section>
    </div>
  )
}
