import { useState } from 'react'
import { MessageCircle, Eye, EyeOff, Sparkles } from 'lucide-react'
import { PageHeader, SectionTitle, Badge } from '../UI'
import SourceNote from '../SourceNote'
import { dudbear } from '../../data/gamefaqs'

export default function Dudbear() {
  const [shown, setShown] = useState(() => new Set())

  const toggle = (word) => setShown((current) => {
    const next = new Set(current)
    if (next.has(word)) next.delete(word)
    else next.add(word)
    return next
  })

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="GameFAQs Compendium"
        title="Dudbear Phrasebook"
        subtitle="The language of the lamp-selling bears of Lumina. Learn a few words and the townsfolk will suddenly make a lot more sense."
        icon={MessageCircle}
      />

      <div className="glass mb-8 flex flex-col gap-3 rounded-2xl p-5 text-sm leading-relaxed text-mist/70 sm:flex-row sm:items-center">
        <Sparkles size={20} className="shrink-0 text-gold" strokeWidth={1.5} />
        <p>Dudbear is a small, rhythmic vocabulary: <b className="text-gold">Dub</b> means yes or hello, <b className="text-gold">Dud</b> means no or goodbye, and <b className="text-gold">Dadda</b> is a lamp. Tap a phrase below to reveal its meaning.</p>
      </div>

      <SectionTitle icon={MessageCircle} note="Start here">Basic Vocabulary</SectionTitle>
      <div className="stagger mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {dudbear.terms.map(([word, meaning]) => (
          <div key={word} className="panel panel-hover flex items-center justify-between gap-3 p-4">
            <div>
              <p className="font-display text-lg font-semibold text-gold">{word}</p>
              <p className="mt-0.5 text-[0.74rem] text-mist/60">{meaning}</p>
            </div>
            <Badge color="var(--c-leaf)">word</Badge>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-3">
        <SectionTitle icon={Eye}>Common Phrases</SectionTitle>
        <button className="btn btn-ghost" onClick={() => setShown(new Set(shown.size ? [] : dudbear.phrases.map((p) => p[0])))}>
          {shown.size ? <EyeOff size={14} /> : <Eye size={14} />}
          {shown.size ? 'Hide all' : 'Reveal all'}
        </button>
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {dudbear.phrases.map(([phrase, meaning], i) => {
          const open = shown.has(phrase)
          return (
            <button key={`${phrase}-${i}`} onClick={() => toggle(phrase)} className={`panel panel-hover group flex items-center gap-4 p-4 text-left transition ${open ? 'ring-1 ring-gold/30' : ''}`}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/5 text-gold">
                {open ? <EyeOff size={15} /> : <Eye size={15} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-sm font-semibold text-[var(--c-heading)]">{phrase}</span>
                <span className={`mt-1 block text-[0.76rem] text-mist/60 transition ${open ? '' : 'blur-[5px] select-none'}`}>{meaning}</span>
              </span>
            </button>
          )
        })}
      </div>

      <SourceNote ids={['dudbear']} />
    </div>
  )
}
