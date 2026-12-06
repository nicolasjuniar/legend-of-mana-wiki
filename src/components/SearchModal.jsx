import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, CornerDownLeft, X, Sparkles } from 'lucide-react'
import { searchEntries } from '../lib/data'

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const results = useMemo(() => searchEntries(query, 30), [query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActive(0)
      window.setTimeout(() => inputRef.current?.focus(), 40)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActive((i) => Math.min(i + 1, results.length - 1))
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActive((i) => Math.max(i - 1, 0))
      }
      if (e.key === 'Enter' && results[active]) {
        e.preventDefault()
        navigate(results[active].path, { state: { focus: results[active].label, type: results[active].type } })
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, results, active, navigate, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/75 px-4 pt-[8vh] backdrop-blur-md" onMouseDown={onClose}>
      <div
        className="glass w-full max-w-2xl overflow-hidden rounded-2xl shadow-[0_30px_100px_-20px_rgba(0,0,0,0.9)] animate-rise"
        onMouseDown={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Search the wiki"
      >
        <div className="flex items-center gap-3 border-b border-emerald-300/10 px-5 py-4">
          <Search size={20} className="text-leaf" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0) }}
            placeholder="Search monsters, events, items, lore…"
            className="w-full bg-transparent text-base text-[var(--c-heading)] outline-none placeholder:text-mist/40"
          />
          <button onClick={onClose} className="rounded-md p-1 text-mist/50 transition hover:bg-white/5 hover:text-white" aria-label="Close search">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-[62vh] overflow-y-auto p-2">
          {!query.trim() && (
            <div className="px-4 py-8 text-center text-sm text-mist/55">
              <Sparkles size={22} className="mx-auto mb-3 text-gold/60" strokeWidth={1.4} />
              Search across the whole codex — try <span className="text-gold">Flammy</span>, <span className="text-gold">Jumi</span> or <span className="text-gold">Flip-Kick</span>.
            </div>
          )}
          {query.trim() && results.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-mist/55">No matches. Try another name or keyword.</p>
          )}
          {results.map((entry, i) => (
            <button
              key={`${entry.type}-${entry.path}-${entry.label}-${i}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => { navigate(entry.path, { state: { focus: entry.label, type: entry.type } }); onClose() }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${i === active ? 'bg-emerald-300/10 ring-1 ring-emerald-300/15' : 'hover:bg-white/[0.03]'}`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-emerald-300/10 bg-[var(--c-bg-elevated)]">
                {entry.image ? (
                  <img src={entry.image} alt="" className="h-full w-full object-contain p-1" />
                ) : (
                  <span className="font-display text-lg text-gold/70">✦</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[var(--c-heading)]">{entry.label}</p>
                <p className="truncate text-[0.7rem] text-mist/50">{entry.hint}</p>
              </div>
              <span className="shrink-0 rounded-full border border-gold/20 bg-gold/5 px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-gold/80">
                {entry.type}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-emerald-300/10 px-5 py-2.5 text-[0.65rem] text-mist/40">
          <span>↑↓ to navigate · Enter to open · Esc to close</span>
          <span className="flex items-center gap-1"><CornerDownLeft size={12} /> select</span>
        </div>
      </div>
    </div>
  )
}
