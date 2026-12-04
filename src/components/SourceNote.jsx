import { ExternalLink, BookOpen } from 'lucide-react'
import { sources } from '../data/gamefaqs'

export default function SourceNote({ ids, className = '' }) {
  const used = sources.filter((s) => ids.includes(s.id))
  if (!used.length) return null
  return (
    <div className={`glass mt-10 flex flex-col gap-2 rounded-xl px-4 py-3 text-[0.72rem] leading-relaxed text-mist/55 sm:flex-row sm:items-center ${className}`}>
      <span className="flex shrink-0 items-center gap-2 font-bold uppercase tracking-wider text-gold/70">
        <BookOpen size={13} /> Source
      </span>
      <span className="flex flex-wrap gap-x-3 gap-y-1">
        {used.map((source) => (
          <a key={source.id} href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-mist/70 underline decoration-emerald-300/20 underline-offset-4 transition hover:text-gold">
            {source.title} — {source.author} <ExternalLink size={10} />
          </a>
        ))}
      </span>
    </div>
  )
}
