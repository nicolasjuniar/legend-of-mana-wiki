import { Link } from 'react-router-dom'
import { Hammer, Sparkles, Layers, ShieldCheck, FlaskConical, ArrowRight } from 'lucide-react'
import { PageHeader, SectionTitle, Badge } from '../UI'
import SourceNote from '../SourceNote'
import { smithing } from '../../data/gamefaqs'

const stepIcons = [Hammer, Layers, Sparkles, FlaskConical, ShieldCheck, Sparkles]

export default function Smithing() {
  return (
    <div className="animate-rise">
      <PageHeader
        kicker="GameFAQs Compendium"
        title="Tempering Workshop"
        subtitle="A practical overview of forging: materials, mystic cards, essence levels and the order of operations that turns a good weapon into a legendary one."
        icon={Hammer}
      />

      <div className="glass mb-9 flex flex-col gap-3 rounded-2xl p-5 text-sm leading-relaxed text-mist/70 sm:flex-row sm:items-center">
        <FlaskConical size={20} className="shrink-0 text-gold" strokeWidth={1.5} />
        <p>Tempering happens at the Blacksmith's forge. The base item and the material you add both matter — and the order you apply effects in is permanent.</p>
      </div>

      <SectionTitle icon={Hammer} note="From raw gear to finished item">The Process</SectionTitle>
      <div className="relative mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {smithing.steps.map(([title, text], i) => {
          const Icon = stepIcons[i]
          return (
            <div key={title} className="panel panel-hover relative overflow-hidden p-5">
              <span className="pointer-events-none absolute -right-4 -top-5 font-display text-7xl text-gold/[0.06]">{String(i + 1).padStart(2, '0')}</span>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/20 bg-gold/5 text-gold">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="font-display text-lg font-semibold text-[var(--c-heading)]">{title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-mist/65">{text}</p>
            </div>
          )
        })}
      </div>

      <section className="mt-12">
        <SectionTitle icon={Sparkles} note="Forging prerequisites">Mystic Card Families</SectionTitle>
        <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {smithing.cards.map(([name, desc]) => (
            <div key={name} className="panel p-4">
              <Badge color="var(--c-gold)">{name}</Badge>
              <p className="mt-3 text-[0.78rem] leading-relaxed text-mist/65">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
        <div className="panel p-5 sm:p-7">
          <SectionTitle icon={ShieldCheck}>Workshop Notes</SectionTitle>
          <ul className="mt-5 space-y-3">
            {smithing.tips.map((tip) => (
              <li key={tip} className="flex gap-3 text-sm leading-relaxed text-mist/70">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold shadow-[0_0_8px_var(--c-gold)]" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
        <div className="panel relative overflow-hidden p-5 sm:p-7">
          <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-leaf/10 blur-3xl" />
          <p className="heading-kicker mb-3">Ready to forge?</p>
          <h3 className="font-display text-2xl font-semibold text-[var(--c-heading)]">Known tempering recipes</h3>
          <p className="mt-2 text-sm leading-relaxed text-mist/65">See the exact ingredient lists for the game's headline forging recipes.</p>
          <Link to="/recipes" className="btn btn-primary mt-6">Open the recipes <ArrowRight size={15} /></Link>
        </div>
      </section>

      <SourceNote ids={['smithing', 'smithing2']} />
    </div>
  )
}
