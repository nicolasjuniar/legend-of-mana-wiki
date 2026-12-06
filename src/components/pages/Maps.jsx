import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Map as MapIcon, Sparkles, Search, ChevronLeft, ChevronRight, Maximize2, X, Compass,
} from 'lucide-react'
import {
  PageHeader, SectionTitle, SearchField, Filters, Badge, BackLink, EmptyState,
} from '../UI'
import Markdown from '../Markdown'
import SourceNote from '../SourceNote'
import maps from '../../data/maps.json'
import { worldMapRules } from '../../data/gamefaqs'

const byName = [...maps].sort((a, b) => a.name.localeCompare(b.name))
const norm = (s) => String(s || '').toLowerCase().replace(/['’]/g, '')

function Lightbox({ image, onClose }) {
  if (!image) return null
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-6 backdrop-blur-md" onClick={onClose} role="dialog" aria-modal="true">
      <button className="absolute right-6 top-6 rounded-full border border-white/20 bg-black/60 p-2 text-white hover:bg-white/10" onClick={onClose} aria-label="Close"><X size={22} /></button>
      <img src={image.src} alt={image.alt} className="max-h-[88vh] max-w-[92vw] rounded-xl border border-emerald-300/20 shadow-2xl" onClick={(e) => e.stopPropagation()} />
      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-white/50">{image.alt}</span>
    </div>
  )
}

function MapNav({ item, dir }) {
  if (!item) return null
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <Link to={`/maps/${item.slug}`} className={`panel panel-hover group flex flex-1 items-center gap-3 p-4 ${dir === 'next' ? 'sm:flex-row-reverse sm:text-right' : ''}`}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/5 text-gold transition group-hover:border-gold/50"><Icon size={17} /></span>
      <span className="min-w-0">
        <span className="block text-[0.6rem] font-bold uppercase tracking-[0.2em] text-mist/50">{dir === 'prev' ? 'Previous' : 'Next'} location</span>
        <span className="block truncate font-display text-base text-[var(--c-heading)] group-hover:text-gold">{item.name}</span>
      </span>
    </Link>
  )
}

function MapList() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)

  const results = maps.filter((m) => {
    if (filter === 'artifact' && !m.artifact) return false
    if (filter === 'plain' && m.artifact) return false
    const q = norm(query.trim())
    return !q || norm(`${m.name} ${m.artifact} ${m.description}`).includes(q)
  })

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Walkthrough"
        title="Maps & Artifacts"
        subtitle="Twenty-seven lands to shape. Find each Artifact's correct placement on the World Map and unlock the full story."
        icon={MapIcon}
      />

      <div className="panel mb-6 p-4 sm:p-5">
        <SearchField value={query} onChange={setQuery} placeholder="Search a location or artifact…" />
        <div className="mt-4">
          <Filters
            options={[
              { value: 'all', label: 'All lands', count: maps.length },
              { value: 'artifact', label: 'With artifact', count: maps.filter((m) => m.artifact).length },
              { value: 'plain', label: 'No artifact', count: maps.filter((m) => !m.artifact).length },
            ]}
            value={filter}
            onChange={setFilter}
          />
        </div>
      </div>

      <div className="glass mb-8 grid gap-4 rounded-2xl p-4 sm:grid-cols-[1fr_1fr] sm:p-5">
        <button onClick={() => setLightbox({ src: '/img/walkthrough/maps/world-start.jpg', alt: 'Starting play area' })} className="group relative overflow-hidden rounded-xl border border-emerald-300/10">
          <img src="/img/walkthrough/maps/world-start-th.jpg" alt="Starting play area" className="w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100"><Maximize2 size={22} className="text-white" /></span>
          <span className="absolute bottom-2 left-3 text-[0.65rem] font-bold uppercase tracking-widest text-white/80">Starting area</span>
        </button>
        <button onClick={() => setLightbox({ src: '/img/walkthrough/maps/world-zoom.jpg', alt: 'World map close-up' })} className="group relative overflow-hidden rounded-xl border border-emerald-300/10">
          <img src="/img/walkthrough/maps/world-zoom.jpg" alt="World map close-up" className="w-full object-cover transition duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100"><Maximize2 size={22} className="text-white" /></span>
          <span className="absolute bottom-2 left-3 text-[0.65rem] font-bold uppercase tracking-widest text-white/80">World map</span>
        </button>
      </div>

      <div className="panel mb-9 p-5 sm:p-6">
        <SectionTitle icon={Compass} note="From the placement guides">World Map Rules</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-3">
          {worldMapRules.map(([title, text]) => (
            <div key={title} className="rounded-xl border border-emerald-300/8 bg-black/20 p-4">
              <p className="heading-kicker mb-2">{title}</p>
              <p className="text-[0.77rem] leading-relaxed text-mist/65">{text}</p>
            </div>
          ))}
        </div>
        <SourceNote ids={['placement']} className="mt-4" />
      </div>

      <SectionTitle note={`${results.length} locations`} icon={Compass}>The Lands</SectionTitle>
      {results.length ? (
        <div className="stagger mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((item) => (
            <Link key={item.slug} to={`/maps/${item.slug}`} className="panel panel-hover group overflow-hidden">
              <div className="relative h-40 overflow-hidden bg-[#050f0a]">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100" />
                ) : (
                  <div className="flex h-full items-center justify-center font-display text-4xl text-emerald-200/20">✦</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--c-bg-elevated)] via-transparent to-transparent" />
                <span className="absolute bottom-2 right-3 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold/80">Map</span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-[var(--c-heading)] group-hover:text-gold">{item.name}</h3>
                {item.artifact && <div className="mt-2"><Badge color="var(--c-gold)"><Sparkles size={11} /> {item.artifact}</Badge></div>}
                <p className="mt-2 line-clamp-2 text-[0.74rem] leading-relaxed text-mist/60">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState query={query} onClear={() => { setQuery(''); setFilter('all') }} />
      )}
      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  )
}

function MapDetail({ slug }) {
  const [lightbox, setLightbox] = useState(null)
  const item = maps.find((m) => m.slug === slug)
  if (!item) {
    return (
      <div className="panel mx-auto max-w-xl px-6 py-16 text-center animate-rise">
        <MapIcon size={30} className="mx-auto mb-4 text-gold" strokeWidth={1.4} />
        <p className="heading-kicker mb-2">Uncharted</p>
        <h1 className="font-display text-3xl text-[var(--c-heading)]">No map by that name</h1>
        <Link to="/maps" className="btn btn-primary mt-7">Back to the atlas</Link>
      </div>
    )
  }
  const index = byName.findIndex((m) => m.slug === slug)

  return (
    <div className="animate-rise">
      <BackLink to="/maps">All locations</BackLink>
      <PageHeader
        kicker="Walkthrough · Maps"
        title={item.name}
        subtitle={item.description || 'A land of Fa’Diel, waiting to be placed on the World Map.'}
        icon={MapIcon}
      >
        {item.artifact && <Badge color="var(--c-gold)"><Sparkles size={12} /> {item.artifact}</Badge>}
      </PageHeader>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <button
          onClick={() => item.image && setLightbox({ src: item.image, alt: item.name })}
          className="panel group relative overflow-hidden p-2 text-left"
        >
          {item.image ? (
            <img src={item.image} alt={item.name} className="w-full rounded-xl object-cover transition duration-500 group-hover:scale-[1.02]" />
          ) : (
            <div className="flex h-64 items-center justify-center font-display text-5xl text-gold/20">✦</div>
          )}
          <span className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-black/65 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest text-white/80 opacity-0 backdrop-blur transition group-hover:opacity-100">
            <Maximize2 size={13} /> Zoom map
          </span>
        </button>
        <div className="space-y-5">
          <div className="panel p-5 sm:p-6">
            <p className="heading-kicker mb-3">Field notes</p>
            {item.html ? <Markdown html={item.html} /> : <p className="text-sm leading-relaxed text-mist/70">{item.description || 'No additional notes recorded for this location.'}</p>}
          </div>
          {item.artifact && (
            <div className="panel relative overflow-hidden p-5 sm:p-6">
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />
              <p className="heading-kicker mb-2">Associated Artifact</p>
              <h3 className="font-display text-2xl text-[var(--c-heading)]">{item.artifact}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist/65">
                Place this Artifact in the correct World Map space to make {item.name} appear in your world.
              </p>
            </div>
          )}
          <div className="glass rounded-2xl p-5">
            <p className="heading-kicker mb-3">World reference</p>
            <button onClick={() => setLightbox({ src: '/img/walkthrough/maps/world-zoom.jpg', alt: 'World map close-up' })} className="group block w-full overflow-hidden rounded-xl border border-emerald-300/10">
              <img src="/img/walkthrough/maps/world-start-th.jpg" alt="World map" className="w-full object-cover transition group-hover:scale-105" />
            </button>
          </div>
        </div>
      </div>

      <nav className="mt-8 flex flex-col gap-3 sm:flex-row">
        <MapNav item={byName[index - 1]} dir="prev" />
        <MapNav item={byName[index + 1]} dir="next" />
      </nav>
      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  )
}

export default function Maps() {
  const { slug } = useParams()
  return slug ? <MapDetail slug={slug} /> : <MapList />
}
