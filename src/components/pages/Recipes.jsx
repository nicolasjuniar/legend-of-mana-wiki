import { FlaskConical, Sparkles, ArrowRight, CircleDot } from 'lucide-react'
import { PageHeader, SectionTitle, Badge } from '../UI'
import Markdown from '../Markdown'
import recipes from '../../data/recipes.json'

export default function Recipes() {
  return (
    <div className="animate-rise">
      <PageHeader
        kicker="Encyclopedias"
        title="Tempering & Recipes"
        subtitle="Forge the impossible: a handful of the game's most sought-after weapons and accessories, and exactly what you need to make them."
        icon={FlaskConical}
      />

      <div className="glass mb-9 flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center">
        <Sparkles size={22} className="shrink-0 text-gold" strokeWidth={1.4} />
        <p className="text-sm leading-relaxed text-mist/75">
          Tempering combines materials at the Blacksmith. Recipes below list the required ingredients and quantities — hunt the monsters, gather the drops, then bring them to the forge.
        </p>
      </div>

      <SectionTitle note={`${recipes.length} legendary recipes`} icon={FlaskConical}>The Forge</SectionTitle>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        {recipes.map((recipe, i) => (
          <article key={recipe.slug} className="panel panel-hover relative overflow-hidden p-6 sm:p-7">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/8 blur-3xl" />
            <div className="relative flex items-start justify-between gap-4">
              <div>
                <p className="heading-kicker mb-2">Recipe {String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-display text-2xl font-semibold text-[var(--c-heading)]">{recipe.name}</h3>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/5 text-gold">
                <FlaskConical size={22} strokeWidth={1.5} />
              </div>
            </div>
            {recipe.result && <div className="relative mt-4"><Badge color="var(--c-gold)">{recipe.result}</Badge></div>}

            <div className="relative mt-6 rounded-xl border border-emerald-300/10 bg-black/25 p-4">
              <p className="mb-3 text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist/50">Ingredients</p>
              <div className="flex flex-wrap items-center gap-2">
                {recipe.ingredients.map((ingredient, idx) => (
                  <span key={`${ingredient.name}-${idx}`} className="flex items-center gap-2">
                    {idx > 0 && <ArrowRight size={13} className="text-gold/40" />}
                    <span className="chip">
                      <CircleDot size={10} className="text-leaf" /> {ingredient.name}
                      {Number(ingredient.qty) > 1 && <b className="text-gold">×{ingredient.qty}</b>}
                    </span>
                  </span>
                ))}
                {!recipe.ingredients.length && <span className="text-sm text-mist/50">No ingredients listed.</span>}
              </div>
            </div>

            {recipe.html && (
              <div className="relative mt-5"><Markdown html={recipe.html} /></div>
            )}
            {recipe.description && !recipe.html && (
              <p className="relative mt-5 text-sm leading-relaxed text-mist/70">{recipe.description}</p>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
