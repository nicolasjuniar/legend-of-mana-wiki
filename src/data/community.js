/**
 * Community-sourced tempering facts. Only tabular data (names, energy values,
 * requirements and short effect descriptions) is stored — no guide prose.
 * Cross-checked against GameFAQs FAQ #10806 and the Mana Forge simulator.
 */
import chart from './tempering-chart.json'

export const communitySources = [
  {
    id: 'kitchen',
    title: 'Tempering Chart & Mystic Card List',
    author: 'u/Malchar2 · r/legendofmanakitchen',
    url: 'https://www.reddit.com/r/legendofmanakitchen/comments/o2hahs/tempering_chart_mystic_card_list/',
    use: 'Material energy values and mystic card requirements',
  },
  {
    id: 'oocities',
    title: 'Original LoM tempering guide (formerly oocities.org/xo_pitseleh)',
    author: 'xo_pitseleh',
    url: 'http://www.oocities.org/xo_pitseleh/lom2.html',
    use: 'Original source of the chart, as credited by the community post',
  },
  {
    id: 'manaforge',
    title: 'Mana Forge tempering simulator',
    author: 'forge.grendel.fr',
    url: 'https://forge.grendel.fr/',
    use: 'Independent cross-check of energies, materials and card effects',
  },
]

export const temperingMaterials = chart.materials.map(([name, energy, effect]) => ({ name, energy, effect }))
export const temperingCards = chart.cards.map(([name, item, essence, bonus, growth, effect]) => ({
  name, item, essence, bonus, growth, effect,
}))

const ELEMENTS = {
  light: 'var(--c-gold)', dark: 'var(--c-purple)', tree: 'var(--c-leaf)', gold: 'var(--c-gold)',
  fire: 'var(--c-coral)', earth: 'var(--c-orange)', wind: 'var(--c-blue)', water: 'var(--c-blue)',
}

export const elementColor = (effect) => {
  const key = String(effect || '').split(/[;:]/)[0].trim().toLowerCase()
  return ELEMENTS[key] || null
}
