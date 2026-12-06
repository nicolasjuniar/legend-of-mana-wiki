import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Sword, Shield, Search as SearchIcon, Sparkles, ArrowRight, ChevronLeft,
  Hammer, Skull, ScrollText,
} from 'lucide-react'
import {
  PageHeader, SectionTitle, SearchField, Badge, BackLink, Sprite, EmptyState,
} from '../UI'
import monsters from '../../data/monsters.json'
import equipment from '../../data/equipment.json'
import { titleCase } from '../../lib/data'

const groups = { weapons: equipment.filter((e) => e.group === 'weapons'), armor: equipment.filter((e) => e.group === 'armor') }
const monsterSlugs = new Set(monsters.map((m) => m.slug))
const slugify = (s) => String(s || '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const maxPower = Math.max(...equipment.flatMap((g) => g.items.map((i) => Number(i.power) || 0)), 1)

function CategoryCard({ group }) {
  const max = Math.max(...group.items.map((i) => Number(i.power) || 0), 0)
  return (
    <Link to={`/equipment/${group.slug}`} className="panel panel-hover group flex flex-col p-5">
      <div className="relative mb-4 flex h-32 items-center justify-center rounded-xl border border-emerald-300/10 bg-black/25">
        <div className="absolute h-24 w-24 rounded-full bg-gold/10 blur-2xl transition group-hover:bg-gold/20" />
        <Sprite src={group.image} alt={group.name} className="relative h-24 w-24 object-contain [image-rendering:pixelated] transition duration-300 group-hover:scale-110" />
      </div>
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-[var(--c-heading)] group-hover:text-gold">{group.name}</h3>
        <Badge color="var(--c-gold)">{group.items.length} items</Badge>
      </div>
      <p className="mt-2 line-clamp-2 text-[0.76rem] leading-relaxed text-mist/60">
        {group.items.slice(0, 3).map((i) => i.name).join(' · ')}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-emerald-300/8 pt-3 text-[0.68rem] uppercase tracking-wider text-mist/50">
        <span>Peak power <b className="text-gold">{max}</b></span>
        <ArrowRight size={14} className="transition group-hover:translate-x-1 group-hover:text-gold" />
      </div>
    </Link>
  )
}

function Acquire({ data }) {
  if (!data || !Object.keys(data).length) return <span className="text-mist/45">Acquisition unknown</span>
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {data.monster?.map((name) => {
        const slug = slugify(name)
        return monsterSlugs.has(slug) ? (
          <Link key={name} to={`/monsters/${slug}`} className="chip border-gold/20 text-gold/85 hover:border-gold/50 hover:text-gold">
            <Skull size={11} /> {name}
          </Link>
        ) : (
          <span key={name} className="chip"><Skull size={11} /> {name}</span>
        )
      })}
      {data.info && <span className="text-xs text-mist/70"><ScrollText size={11} className="mr-1 inline text-gold/70" />{data.info}</span>}
      {Object.keys(data).filter((k) => !['monster', 'info'].includes(k)).map((k) => (
        <span key={k} className="chip" title={String(data[k])}>{titleCase(k)}</span>
      ))}
    </span>
  )
}

function EquipmentOverview() {
  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Equipment"
        subtitle="Every blade, staff, ring and robe ever forged in Fa’Diel — trace each weapon to the monster that drops it."
        icon={Sword}
      />
      <SectionTitle icon={Sword} note={`${groups.weapons.length} weapon types`}>Weapons</SectionTitle>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {groups.weapons.map((g) => <CategoryCard key={g.slug} group={g} />)}
      </div>
      <div className="rune-divider my-12 text-[0.62rem] font-bold uppercase tracking-[0.3em] text-gold/60">Armor & Accessories</div>
      <SectionTitle icon={Shield} note={`${groups.armor.length} armor types`}>Protection</SectionTitle>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {groups.armor.map((g) => <CategoryCard key={g.slug} group={g} />)}
      </div>
    </div>
  )
}

function EquipmentDetail({ slug }) {
  const [query, setQuery] = useState('')
  const group = equipment.find((e) => e.slug === slug)
  const all = useMemo(() => (group?.items || []).map((item) => ({ ...item, power: Number(item.power) || 0 })), [group])

  if (!group) {
    return (
      <div className="panel mx-auto max-w-xl px-6 py-16 text-center animate-rise">
        <Sword size={30} className="mx-auto mb-4 text-gold" strokeWidth={1.4} />
        <p className="heading-kicker mb-2">Unknown category</p>
        <h1 className="font-display text-3xl text-[var(--c-heading)]">No such equipment</h1>
        <Link to="/equipment" className="btn btn-primary mt-7">Browse equipment</Link>
      </div>
    )
  }

  const results = all.filter((item) => {
    const q = query.trim().toLowerCase().replace(/['’]/g, '')
    if (!q) return true
    const hay = `${item.name} ${item.base} ${JSON.stringify(item.acquire)}`.toLowerCase().replace(/['’]/g, '')
    return hay.includes(q)
  })

  return (
    <div className="animate-rise">
      <BackLink to="/equipment">All equipment</BackLink>
      <section className="panel relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
        <div className="relative flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-8">
          <div className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl border border-gold/20 bg-black/30">
            <Sprite src={group.image} alt={group.name} className="h-24 w-24 object-contain [image-rendering:pixelated]" />
          </div>
          <div>
            <p className="heading-kicker mb-2">{group.group === 'weapons' ? 'Weapon' : 'Armor'} · Equipment</p>
            <h1 className="font-display text-4xl font-semibold text-[var(--c-heading)] sm:text-5xl">{group.name}</h1>
            <p className="mt-3 max-w-xl text-sm text-mist/70">
              {all.length} known pieces · Peak power {Math.max(...all.map((i) => i.power), 0)}. Hover over an acquisition to trace its source.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge color="var(--c-gold)"><Hammer size={12} /> {group.group}</Badge>
              <Badge color="var(--c-leaf)"><Sparkles size={12} /> {all.length} entries</Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="panel mt-6 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder="Search pieces, materials or monsters…" />
      </div>

      <SectionTitle note={`${results.length} pieces`} icon={SearchIcon}>Pieces</SectionTitle>
      {results.length ? (
        <div className="mt-5 space-y-3">
          {results.map((item) => (
            <div key={item.name} className="panel panel-hover grid gap-4 p-4 sm:grid-cols-[1fr_1fr] sm:items-center sm:p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 font-display text-lg text-gold">✦</div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold text-[var(--c-heading)]">{item.name}</h3>
                  <p className="mt-0.5 text-[0.72rem] text-mist/55">Base: <span className="text-gold/85">{item.base || '—'}</span></p>
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-[0.66rem] font-bold uppercase tracking-wider text-mist/55">
                  <span>Power</span><span className="font-display text-base text-gold">{item.power || '—'}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-emerald-950/80">
                  <div className="h-full rounded-full" style={{ width: `${(item.power / maxPower) * 100}%`, background: 'linear-gradient(90deg, var(--c-gold)55, var(--c-gold))' }} />
                </div>
                <div className="mt-3 text-[0.7rem]"><Acquire data={item.acquire} /></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState query={query} onClear={() => setQuery('')} />
      )}

      <Link to="/equipment" className="btn btn-ghost mt-8"><ChevronLeft size={14} /> Other categories</Link>
    </div>
  )
}

export default function Equipment() {
  const { slug } = useParams()
  return slug ? <EquipmentDetail slug={slug} /> : <EquipmentOverview />
}
