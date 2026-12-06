import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Sparkles, Info, Trophy } from 'lucide-react'
import { PageHeader, SectionTitle, Badge } from '../UI'
import SourceNote from '../SourceNote'
import { leveling, statNames } from '../../data/gamefaqs'

const gainColor = (n) => {
  if (n >= 2) return { color: 'var(--c-gold)', bg: 'rgba(227,189,114,0.18)' }
  if (n === 1) return { color: 'var(--c-leaf)', bg: 'rgba(94,224,160,0.10)' }
  return { color: 'rgba(185,212,194,0.3)', bg: 'transparent' }
}

const bestByStat = statNames.map((_, i) => {
  const max = Math.max(...leveling.map((w) => w.finals[i]))
  return { stat: statNames[i], max, weapons: leveling.filter((w) => w.finals[i] === max).map((w) => w.weapon) }
})

export default function Leveling() {
  const [active, setActive] = useState(0)
  const weapon = leveling[active]

  return (
    <div className="animate-rise">
      <PageHeader
        kicker="GameFAQs Compendium"
        title="Level-Up & Stat Growth"
        subtitle="The weapon you have equipped when you gain a level decides which stats grow. Growth follows a repeating four-level cycle."
        icon={TrendingUp}
      />

      <div className="glass mb-8 grid gap-4 rounded-2xl p-5 sm:grid-cols-3">
        <div className="flex items-start gap-3"><span className="font-display text-2xl text-gold">04</span><p className="text-sm leading-relaxed text-mist/70"><b className="text-[var(--c-heading)]">Four-level cycle</b><br />Gains repeat every four level ups.</p></div>
        <div className="flex items-start gap-3"><span className="font-display text-2xl text-gold">07</span><p className="text-sm leading-relaxed text-mist/70"><b className="text-[var(--c-heading)]">Stats affected</b><br />Power, Skill, Defense, Magic, HP, Spirit and Charm.</p></div>
        <div className="flex items-start gap-3"><span className="font-display text-2xl text-gold">11</span><p className="text-sm leading-relaxed text-mist/70"><b className="text-[var(--c-heading)]">Weapon paths</b><br />Each weapon has its own growth pattern and caps.</p></div>
      </div>

      <SectionTitle icon={TrendingUp} note="Select a weapon">Growth Tables</SectionTitle>
      <div className="mt-5 flex flex-wrap gap-2">
        {leveling.map((w, i) => (
          <button key={w.weapon} onClick={() => setActive(i)} className={`chip ${i === active ? 'chip-active' : ''}`}>{w.weapon}</button>
        ))}
      </div>

      <div className="panel mt-5 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-300/10 bg-[var(--c-surface)] px-5 py-4">
          <div>
            <p className="heading-kicker">Selected path</p>
            <h3 className="font-display text-2xl font-semibold text-[var(--c-heading)]">{weapon.weapon}</h3>
          </div>
          <Badge color="var(--c-gold)"><Sparkles size={12} /> 4-step cycle</Badge>
        </div>
        <div className="overflow-x-auto p-3 sm:p-5">
          <table className="w-full min-w-[620px] border-collapse text-center text-sm">
            <thead>
              <tr className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-gold/75">
                <th className="px-3 py-3 text-left">Level up</th>
                {statNames.map((s) => <th key={s} className="px-2 py-3">{s}</th>)}
              </tr>
            </thead>
            <tbody>
              {weapon.levels.map((row, i) => (
                <tr key={i} className="border-t border-emerald-300/8">
                  <td className="px-3 py-3 text-left font-semibold text-mist/75">Step {i + 1}</td>
                  {row.map((n, j) => {
                    const style = gainColor(n)
                    return (
                      <td key={j} className="px-2 py-2.5">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg font-display font-semibold" style={{ color: style.color, background: style.bg }}>{(n > 0 ? '+' : '') + n}</span>
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr className="border-t border-gold/25 bg-gold/[0.04]">
                <td className="px-3 py-3 text-left font-bold text-gold">Final cap</td>
                {weapon.finals.map((n, j) => <td key={j} className="px-2 py-3 font-display text-lg font-semibold text-[var(--c-gold)]">{n}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="glass mt-5 flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed text-mist/65">
        <Info size={18} className="mt-0.5 shrink-0 text-gold" />
        <p>Caps assume that weapon is equipped for <b className="text-[var(--c-heading)]">every</b> level up. Mixing weapons changes the pattern — switch deliberately near a cap if you want to balance your build.</p>
      </div>

      <div className="mt-12">
        <SectionTitle icon={Trophy} note="Best weapon paths">Stat Champions</SectionTitle>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {bestByStat.map((entry) => (
            <div key={entry.stat} className="panel p-4 text-center">
              <p className="font-display text-2xl text-gradient">{entry.max}</p>
              <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-gold/70">{entry.stat}</p>
              <p className="mt-3 text-[0.68rem] leading-snug text-mist/60">{entry.weapons.slice(0, 3).join(', ')}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/guides/get-started" className="btn btn-ghost">Get started guide</Link>
        <Link to="/abilities" className="btn btn-ghost">Ability list</Link>
      </div>
      <SourceNote ids={['leveling']} />
    </div>
  )
}
