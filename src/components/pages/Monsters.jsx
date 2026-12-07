import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Bug, MapPin, Coins, Sparkles, ArrowUpDown, ChevronLeft, ChevronRight, Egg,
} from 'lucide-react'
import {
  PageHeader, SectionTitle, SearchField, Filters, EmptyState,
  Sprite, Badge, Meter, InfoRow, BackLink,
} from '../UI'
import { monsterBySlug, titleCase, TYPE_COLORS } from '../../lib/data'
import monsters from '../../data/monsters.json'
import eggs from '../../data/eggs.json'

const STAT_KEYS = ['Pow', 'Skl', 'Def', 'Mgc', 'HP', 'Spr', 'Chm', 'Lck']
const DISPLAY_STATS = ['HP', 'Pow', 'Def', 'Mgc']

const norm = (value) => String(value ?? '').toLowerCase().replace(/['’]/g, '')
const typeColor = (type) => TYPE_COLORS[type] || 'var(--c-leaf)'
const halo = (color, strength = '2e') => {
  const alpha = Math.round((parseInt(strength, 16) / 255) * 100)
  return `radial-gradient(circle at 50% 55%, color-mix(in srgb, ${color} ${alpha}%, transparent) 0%, color-mix(in srgb, ${color} 7%, transparent) 42%, transparent 72%)`
}

const sortedMonsters = [...monsters].sort((a, b) => a.name.localeCompare(b.name))

function SpriteFrame({ monster, hero = false }) {
  const color = typeColor(monster.type)
  return (
    <div
      className={`group relative flex items-center justify-center overflow-hidden rounded-2xl border border-emerald-300/10 bg-[#050f0a] ${
        hero ? 'h-64 sm:h-80' : 'h-40'
      }`}
    >
      <div className="absolute inset-0" style={{ background: halo(color, hero ? '38' : '2e') }} />
      <div className="absolute inset-3 rounded-xl border border-dashed sm:inset-4" style={{ borderColor: `color-mix(in srgb, ${color} 13%, transparent)` }} />
      <span
        className="absolute left-3 top-3 h-2 w-2 rounded-full"
        style={{ background: color, boxShadow: `0 0 12px ${color}` }}
      />
      <span className="absolute bottom-3 right-3 h-1.5 w-1.5 rounded-full opacity-70" style={{ background: color }} />
      <Sprite
        src={monster.image}
        alt={monster.name}
        fallback="✦"
        className={`relative object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-110 ${
          hero ? 'h-[86%] w-[86%]' : 'h-4/5 w-4/5'
        }`}
      />
      <span
        className="pointer-events-none absolute bottom-2 left-3 font-display text-[0.58rem] uppercase tracking-[0.22em] opacity-70"
        style={{ color }}
      >
        {monster.type}
      </span>
    </div>
  )
}

function StatPips({ stats, color }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {DISPLAY_STATS.map((key) => (
        <span
          key={key}
          className="rounded-full border px-2 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.12em]"
          style={{ color, borderColor: `color-mix(in srgb, ${color} 20%, transparent)`, background: `color-mix(in srgb, ${color} 5%, transparent)` }}
        >
          {key} <span className="opacity-70">{stats?.[key] ?? '—'}</span>
        </span>
      ))}
    </div>
  )
}

function MonsterNavLink({ monster, direction }) {
  if (!monster) return <div className="hidden flex-1 sm:block" />
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight
  return (
    <Link
      to={`/monsters/${monster.slug}`}
      className={`panel panel-hover group flex flex-1 items-center gap-3 rounded-2xl p-4 ${
        direction === 'next' ? 'sm:flex-row-reverse sm:text-right' : ''
      }`}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/5 text-gold transition group-hover:border-gold/50">
        <Icon size={17} />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-mist/50">
          {direction === 'prev' ? 'Previous entry' : 'Next entry'}
        </span>
        <span className="block truncate font-display text-base text-[var(--c-heading)] transition group-hover:text-gold">
          {monster.name}
        </span>
      </span>
    </Link>
  )
}

function MonsterList() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('all')
  const [sort, setSort] = useState('name')

  const typeOptions = useMemo(() => {
    const counts = {}
    monsters.forEach((m) => {
      counts[m.type] = (counts[m.type] || 0) + 1
    })
    return [
      { value: 'all', label: 'All', count: monsters.length },
      ...Object.keys(counts).sort().map((t) => ({ value: t, label: titleCase(t), count: counts[t] })),
    ]
  }, [])

  const results = useMemo(() => {
    const words = norm(query.trim()).split(/\s+/).filter(Boolean)
    return monsters
      .filter((m) => {
        if (type !== 'all' && m.type !== type) return false
        const hay = norm(
          `${m.name} ${m.type} ${(m.locations || []).join(' ')} ${(m.drops || []).join(' ')}`,
        )
        return words.every((word) => hay.includes(word))
      })
      .sort((a, b) =>
        sort === 'type'
          ? a.type.localeCompare(b.type) || a.name.localeCompare(b.name)
          : a.name.localeCompare(b.name),
      )
  }, [query, type, sort])

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Monsters & Pets"
        subtitle="A living bestiary of Fa’Diel — every creature, haunt and companion, with the places they roam and the treasures they leave behind."
        icon={Bug}
      />

      <div className="panel mb-9 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder="Search name, type, location or drop…"
            className="flex-1"
          />
          <button
            type="button"
            onClick={() => setSort((current) => (current === 'name' ? 'type' : 'name'))}
            className="btn btn-ghost shrink-0"
            title="Toggle sort order"
          >
            <ArrowUpDown size={14} /> Sort: {sort === 'name' ? 'Name' : 'Type'}
          </button>
        </div>
        <div className="mt-4">
          <Filters
            options={typeOptions}
            value={type}
            onChange={setType}
          />
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <SectionTitle icon={Bug} note="Choose a creature to read its field notes">
          Bestiary
        </SectionTitle>
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold/70">
          {results.length} of {monsters.length} entries
        </span>
      </div>
      <div className="rune-divider mb-6 text-[0.62rem] font-bold uppercase tracking-[0.3em]">
        Fa’Diel · Field Guide
      </div>

      {results.length > 0 ? (
        <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((monster) => {
            const color = typeColor(monster.type)
            const places = (monster.locations || []).slice(0, 2).join(' · ') || 'Unknown habitat'
            const extra = (monster.locations || []).length - 2
            return (
              <Link
                key={monster.slug}
                to={`/monsters/${monster.slug}`}
                className="panel panel-hover group flex flex-col gap-3 rounded-2xl p-3"
              >
                <SpriteFrame monster={monster} />
                <div className="px-1 pb-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold leading-tight text-[var(--c-heading)] transition-colors group-hover:text-gold">
                      {monster.name}
                    </h3>
                    <Badge color={color}>{monster.type}</Badge>
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 truncate text-[0.72rem] text-mist/60">
                    <MapPin size={12} className="shrink-0 text-gold/60" />
                    <span className="truncate">{places}</span>
                    {extra > 0 && <span className="shrink-0 text-mist/40">+{extra}</span>}
                  </p>
                  <div className="mt-3">
                    <StatPips stats={monster.stats} color={color} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <EmptyState
          query={query}
          onClear={() => {
            setQuery('')
            setType('all')
          }}
        />
      )}
    </div>
  )
}

function MonsterDetail({ slug }) {
  const monster = monsterBySlug[slug]
  const index = sortedMonsters.findIndex((m) => m.slug === slug)
  const prev = sortedMonsters[(index - 1 + sortedMonsters.length) % sortedMonsters.length]
  const next = sortedMonsters[(index + 1) % sortedMonsters.length]

  if (!monster) {
    return (
      <div className="panel animate-rise mx-auto max-w-xl px-6 py-16 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/20 bg-gold/5 text-gold">
          <Bug size={28} strokeWidth={1.4} />
        </div>
        <p className="heading-kicker mb-2">Unknown entry</p>
        <h1 className="font-display text-3xl text-[var(--c-heading)]">No such creature</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-mist/65">
          The bestiary holds no record of “{slug}”. It may have wandered off the map.
        </p>
        <Link to="/monsters" className="btn btn-primary mt-7">
          Browse the bestiary
        </Link>
      </div>
    )
  }

  const color = typeColor(monster.type)
  const egg = monster.eggImage
    ? eggs.find((e) => e.slug === monster.type || norm(e.name) === norm(monster.type))
    : null
  const dropCounts = (monster.drops || []).reduce((acc, drop) => {
    acc[drop] = (acc[drop] || 0) + 1
    return acc
  }, {})
  const monsterLocations = (monster.locations || []).join(' · ') || '—'
  const eggLocations = (monster.eggLocations || []).join(' · ') || '—'

  return (
    <div className="animate-rise">
      <BackLink to="/monsters">All monsters</BackLink>

      <section className="panel relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full opacity-30 blur-3xl"
          style={{ background: color }}
        />
        <div className="relative grid gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
          <div>
            <SpriteFrame monster={monster} hero />
          </div>
          <div className="flex flex-col justify-center">
            <p className="heading-kicker mb-2">
              Bestiary · Entry {String(index + 1).padStart(2, '0')}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-[var(--c-heading)] sm:text-5xl">
              {monster.name}
            </h1>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge color={color}><Bug size={12} /> {titleCase(monster.type)}</Badge>
              <Badge color="var(--c-gold)"><Sparkles size={12} /> {monster.syncro || 'Unknown synchro'}</Badge>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-mist/70">
              A {titleCase(monster.type).toLowerCase()} of Fa’Diel, recorded here with its habitat,
              egg sites, synchro effect and spoils. Use the notes below to plan your next hunt.
            </p>
            <div className="mt-6 grid gap-x-8 sm:grid-cols-2">
              <InfoRow label="Arc">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
                  {titleCase(monster.type)} lineage
                </span>
              </InfoRow>
              <InfoRow label="Class">{titleCase(monster.type)}</InfoRow>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="panel p-5 sm:p-6">
          <SectionTitle icon={Sparkles} note="0 — 10 scale">Core Stats</SectionTitle>
          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {STAT_KEYS.map((key) => (
              <Meter key={key} label={key} value={monster.stats?.[key]} max={10} color={color} />
            ))}
          </div>
          <div className="rune-divider mt-7 text-[0.6rem] font-bold uppercase tracking-[0.26em] text-gold/60">
            Growth Profile
          </div>
        </div>

        <div className="panel p-5 sm:p-6">
          <SectionTitle icon={MapPin} note="Field notes">Habitat & Spoils</SectionTitle>
          <InfoRow label="Monster">{monsterLocations}</InfoRow>
          <InfoRow label="Egg sites">{eggLocations}</InfoRow>
          <InfoRow label="Synchro">{monster.syncro || '—'}</InfoRow>
          <InfoRow label="Sell price">
            <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
              <Coins size={13} /> {monster.sellPrice ?? '—'}
            </span>
          </InfoRow>
          <div className="mt-4">
            <p className="mb-2 text-[0.66rem] font-bold uppercase tracking-[0.15em] text-mist/50">Drops</p>
            <div className="flex flex-wrap gap-2">
              {Object.keys(dropCounts).length > 0 ? (
                Object.entries(dropCounts).map(([drop, count]) => (
                  <span
                    key={drop}
                    className="chip"
                    style={{ color: 'var(--c-text)', borderColor: `color-mix(in srgb, ${color} 20%, transparent)`, background: `color-mix(in srgb, ${color} 5%, transparent)` }}
                  >
                    {drop}
                    {count > 1 && (
                      <span
                        className="rounded-full px-1.5 text-[0.6rem]"
                        style={{ background: `color-mix(in srgb, ${color} 13%, transparent)`, color }}
                      >
                        ×{count}
                      </span>
                    )}
                  </span>
                ))
              ) : (
                <span className="text-sm text-mist/50">No recorded drops.</span>
              )}
            </div>
          </div>
        </div>
      </section>

      {monster.eggImage && (
        <section id="egg-info" className="panel mt-6 flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
          <div
            className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-emerald-300/10 bg-[#050f0a]"
            style={{ backgroundImage: halo('var(--c-gold)', '30') }}
          >
            <Sprite
              src={monster.eggImage}
              alt={`${monster.name} egg`}
              className="relative h-full w-full object-contain p-2"
            />
          </div>
          <div className="flex-1">
            <p className="heading-kicker mb-1">Egg info</p>
            <h2 className="font-display text-2xl text-[var(--c-heading)]">
              {egg?.name || `${titleCase(monster.type)} Egg`}
            </h2>
            <p className="mt-1 text-sm text-mist/70">
              Found at: {eggLocations}. Hatchlings of this egg grow into the {monster.name} lineage.
            </p>
          </div>
          <a href={monster.eggImage} target="_blank" rel="noopener noreferrer" className="btn btn-ghost shrink-0">
            <Egg size={14} /> View egg art
          </a>
        </section>
      )}

      <nav className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch">
        <MonsterNavLink monster={prev} direction="prev" />
        <MonsterNavLink monster={next} direction="next" />
      </nav>
    </div>
  )
}

export default function Monsters() {
  const { slug } = useParams()
  return slug ? <MonsterDetail slug={slug} /> : <MonsterList />
}
