import { Link } from 'react-router-dom'
import { Bot, Cpu, Hammer, Sparkles, ArrowRight } from 'lucide-react'
import { PageHeader, SectionTitle, Badge } from '../UI'
import SourceNote from '../SourceNote'
import { golems } from '../../data/gamefaqs'

export default function Golems() {
  return (
    <div className="animate-rise">
      <PageHeader
        kicker="GameFAQs Compendium"
        title="Golem Lab"
        subtitle="Build a mechanical companion from weapons, armor and logic blocks — then teach it how to fight."
        icon={Bot}
      />

      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <section className="panel p-5 sm:p-7">
          <SectionTitle icon={Cpu} note="Three steps">Unlocking the Lab</SectionTitle>
          <ol className="relative mt-6 space-y-5 border-l border-gold/25 pl-7">
            {golems.unlock.map((step, i) => (
              <li key={step} className="relative">
                <span className="absolute -left-[2.4rem] flex h-8 w-8 items-center justify-center rounded-full border border-gold/35 bg-[var(--c-bg-elevated)] font-display text-sm text-gold">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-[var(--c-text)]">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="panel relative overflow-hidden p-5 sm:p-7">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-leaf/10 blur-3xl" />
          <div className="relative flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-gold/25 bg-black/30 text-gold">
              <Bot size={44} strokeWidth={1.1} />
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--c-heading)]">A companion you design</h3>
            <p className="mt-3 text-sm leading-relaxed text-mist/65">
              Golems regain HP very quickly in battle. Their grid, weapon and behavior all come from the parts you choose — so plan before you build.
            </p>
            <Badge color="var(--c-gold)" className="mt-4"><Sparkles size={11} /> Buildable at Home</Badge>
          </div>
        </section>
      </div>

      <section className="mt-10">
        <SectionTitle icon={Hammer} note="Construction rules">Anatomy of a Golem</SectionTitle>
        <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {golems.facts.map(([label, text]) => (
            <div key={label} className="panel panel-hover p-5">
              <p className="heading-kicker mb-2">{label}</p>
              <p className="text-sm leading-relaxed text-mist/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="glass mt-8 flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center">
        <Sparkles size={20} className="shrink-0 text-gold" strokeWidth={1.5} />
        <p className="text-sm leading-relaxed text-mist/70">
          Logic blocks are made separately from the Golem. Craft the ones you want first, then choose a construction weapon that can use them — a bow Golem, for example, cannot use sword-only blocks.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/recipes" className="btn btn-ghost">Tempering recipes <ArrowRight size={14} /></Link>
        <Link to="/smithing" className="btn btn-ghost">Smithing workshop</Link>
        <Link to="/events" className="btn btn-ghost">Event order</Link>
      </div>
      <SourceNote ids={['golems', 'golems2']} />
    </div>
  )
}
