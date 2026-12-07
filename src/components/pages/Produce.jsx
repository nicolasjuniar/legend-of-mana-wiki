import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Sprout, Sparkles, ChevronLeft, ChevronRight, Flower2, Dna } from 'lucide-react'
import {
  PageHeader, SearchField, Filters, EmptyState, Sprite, Badge, BackLink, SectionTitle,
} from '../UI'
import Markdown from '../Markdown'
import { COLOR_HEX, titleCase } from '../../lib/data'
import produce from '../../data/produce.json'

const byName = [...produce].sort((a, b) => a.name.localeCompare(b.name))
const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')
const colorOf = (color) => COLOR_HEX[color] || 'var(--c-blue)'

function ProduceTile({ item, hero = false }) {
  const color = colorOf(item.color)
  return (
    <div className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-emerald-300/10 bg-[#050f0a] ${hero ? 'h-64 sm:h-80' : 'h-36'}`}>
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 50% 58%, color-mix(in srgb, ${color} 22%, transparent) 0%, color-mix(in srgb, ${color} 6%, transparent) 45%, transparent 72%)` }} />
      <div className="absolute inset-3 rounded-xl border border-dashed" style={{ borderColor: `color-mix(in srgb, ${color} 15%, transparent)` }} />
      <span className="absolute left-3 top-3 h-2 w-2 rounded-full" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />
      <Sprite
        src={item.image}
        alt={item.name}
        className={`relative object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.7)] transition duration-500 hover:scale-110 ${hero ? 'h-[84%] w-[84%]' : 'h-4/5 w-4/5'}`}
      />
      <span className="absolute bottom-2 right-3 font-display text-[0.58rem] uppercase tracking-[0.2em]" style={{ color }}>
        {item.color}
      </span>
    </div>
  )
}

function NavLink({ item, dir }) {
  if (!item) return null
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <Link to={`/produce/${item.slug}`} className={`panel panel-hover group flex flex-1 items-center gap-3 p-4 ${dir === 'next' ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/5 text-gold transition group-hover:border-gold/50"><Icon size={17} /></span>
      <span className="min-w-0">
        <span className="block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-mist/50">{dir === 'prev' ? 'Previous' : 'Next'} crop</span>
        <span className="block truncate font-display text-base text-[var(--c-heading)] group-hover:text-gold">{item.name}</span>
      </span>
    </Link>
  )
}

function ProduceList() {
  const [query, setQuery] = useState('')
  const [color, setColor] = useState('all')

  const options = useMemo(() => {
    const counts = {}
    produce.forEach((p) => { counts[p.color] = (counts[p.color] || 0) + 1 })
    return [
      { value: 'all', label: 'All', count: produce.length },
      ...Object.keys(counts).sort().map((c) => ({ value: c, label: titleCase(c), count: counts[c] })),
    ]
  }, [])

  const results = useMemo(() => {
    const q = norm(query.trim())
    return produce.filter((p) => {
      if (color !== 'all' && p.color !== color) return false
      if (!q) return true
      return norm(`${p.name} ${p.color} ${Object.keys(p.stats).join(' ')} ${Object.keys(p.personality).join(' ')} ${Object.keys(p.seeds).join(' ')}`).includes(q)
    }).sort((a, b) => a.name.localeCompare(b.name))
  }, [query, color])

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Produce & Gardening"
        subtitle="Thirty-seven strange and wonderful crops. Cross-pollinate them for the perfect stats, then serve them to the right personality to grow your companion."
        icon={Sprout}
      />

      <div className="panel mb-8 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder="Search a crop, stat or personality…" />
        <div className="mt-4"><Filters options={options} value={color} onChange={setColor} /></div>
      </div>

      <SectionTitle note={`${results.length} crops`} icon={Flower2}>The Garden</SectionTitle>
      {results.length ? (
        <div className="stagger mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((item) => (
            <Link key={item.slug} to={`/produce/${item.slug}`} className="panel panel-hover group p-3">
              <ProduceTile item={item} />
              <div className="px-1 pb-1 pt-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--c-heading)] group-hover:text-gold">{item.name}</h3>
                  <Badge color={colorOf(item.color)}>{item.color}</Badge>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {Object.entries(item.stats).slice(0, 3).map(([k, v]) => (
                    <span key={k} className="rounded-full bg-white/[0.04] px-2 py-0.5 text-[0.62rem] text-mist/70">{k} <span className="text-leaf">{v}</span></span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState query={query} onClear={() => { setQuery(''); setColor('all') }} />
      )}
    </div>
  )
}

function ProduceDetail({ slug }) {
  const item = produce.find((p) => p.slug === slug)
  if (!item) {
    return (
      <div className="panel mx-auto max-w-xl px-6 py-16 text-center animate-rise">
        <Sprout size={30} className="mx-auto mb-4 text-gold" strokeWidth={1.4} />
        <p className="heading-kicker mb-2">Unknown crop</p>
        <h1 className="font-display text-3xl text-[var(--c-heading)]">Nothing grows here</h1>
        <Link to="/produce" className="btn btn-primary mt-7">Back to the garden</Link>
      </div>
    )
  }
  const index = byName.findIndex((p) => p.slug === slug)
  const color = colorOf(item.color)

  return (
    <div className="animate-rise">
      <BackLink to="/produce">All produce</BackLink>
      <section className="panel relative overflow-hidden">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl" style={{ background: color }} />
        <div className="relative grid gap-7 p-5 sm:p-8 lg:grid-cols-[0.85fr_1.15fr]">
          <ProduceTile item={item} hero />
          <div className="flex flex-col justify-center">
            <p className="heading-kicker mb-2">Garden · Crop {String(index + 1).padStart(2, '0')}</p>
            <h1 className="font-display text-4xl font-semibold text-[var(--c-heading)] sm:text-5xl">{item.name}</h1>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge color={color}><Sprout size={12} /> {titleCase(item.color)} produce</Badge>
              <Badge color="var(--c-gold)"><Dna size={12} /> {Object.keys(item.seeds).length} seed crosses</Badge>
            </div>
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="heading-kicker mb-3">Growth stats</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(item.stats).map(([k, v]) => (
                    <span key={k} className="chip" style={{ borderColor: `color-mix(in srgb, ${color} 20%, transparent)`, background: `color-mix(in srgb, ${color} 6%, transparent)` }}>{k} <b className="text-leaf">{v}</b></span>
                  ))}
                  {!Object.keys(item.stats).length && <span className="text-sm text-mist/50">No stat bonuses.</span>}
                </div>
              </div>
              <div>
                <p className="heading-kicker mb-3">Personality</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(item.personality).map(([k, v]) => (
                    <span key={k} className="chip">{k} <b className="text-gold">{v}</b></span>
                  ))}
                  {!Object.keys(item.personality).length && <span className="text-sm text-mist/50">No personality bonus.</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {item.html && (
        <section className="panel mt-6 p-5 sm:p-7">
          <SectionTitle icon={Sparkles}>Field notes</SectionTitle>
          <Markdown html={item.html} />
        </section>
      )}

      <section className="panel mt-6 p-5 sm:p-7">
        <SectionTitle icon={Dna} note="Chance in percent">Seed Crosses</SectionTitle>
        <div className="space-y-2.5">
          {Object.entries(item.seeds).map(([cross, chance]) => {
            const pct = Number(chance) || 0
            return (
              <div key={cross} className="rounded-xl border border-emerald-300/8 bg-black/20 px-4 py-3">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[var(--c-heading)]">{cross}</span>
                  <span className="font-display text-lg" style={{ color }}>{chance}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-emerald-950/80">
                  <div className="h-full rounded-full" style={{ width: `${Math.min(100, pct)}%`, background: `linear-gradient(90deg, color-mix(in srgb, ${color} 33%, transparent), ${color})`, boxShadow: `0 0 10px color-mix(in srgb, ${color} 33%, transparent)` }} />
                </div>
              </div>
            )
          })}
          {!Object.keys(item.seeds).length && <p className="text-sm text-mist/50">No recorded seed combinations.</p>}
        </div>
      </section>

      <nav className="mt-8 flex flex-col gap-3 sm:flex-row">
        <NavLink item={byName[index - 1]} dir="prev" />
        <NavLink item={byName[index + 1]} dir="next" />
      </nav>
    </div>
  )
}

export default function Produce() {
  const { slug } = useParams()
  return slug ? <ProduceDetail slug={slug} /> : <ProduceList />
}
