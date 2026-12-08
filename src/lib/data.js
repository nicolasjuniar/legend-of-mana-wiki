import meta from '../data/meta.json'
import monsters from '../data/monsters.json'
import eggs from '../data/eggs.json'
import produce from '../data/produce.json'
import characters from '../data/characters.json'
import equipment from '../data/equipment.json'
import abilities from '../data/abilities.json'
import techniques from '../data/techniques.json'
import shops from '../data/shops.json'
import recipes from '../data/recipes.json'
import history from '../data/history.json'
import maps from '../data/maps.json'
import events from '../data/events.json'
import guides from '../data/guides.json'
import {
  checklist, bosses, spells, instruments, dudbear, leveling,
} from '../data/gamefaqs'
import { temperingMaterials, temperingCards } from '../data/community'

export const db = {
  meta, monsters, eggs, produce, characters, equipment,
  abilities, techniques, shops, recipes, history, maps, events, guides,
}

export const indexBy = (list) => Object.fromEntries(list.map((item) => [item.slug, item]))

export const monsterBySlug = indexBy(monsters)
export const produceBySlug = indexBy(produce)
export const characterBySlug = indexBy(characters)
export const eventBySlug = indexBy(events)
export const mapBySlug = indexBy(maps)
export const guideBySlug = indexBy(guides)
export const equipmentBySlug = indexBy(equipment)
export const historyBySlug = indexBy(history)

export const titleCase = (value) =>
  String(value || '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())

export const COLOR_HEX = {
  red: 'var(--c-coral)',
  blue: 'var(--c-blue)',
  green: 'var(--c-leaf)',
  yellow: 'var(--c-gold)',
  purple: 'var(--c-purple)',
  orange: 'var(--c-orange)',
  white: '#e6efe8',
  black: '#9aa8a0',
}

export const TYPE_COLORS = {
  undead: '#9fb0b4',
  aquatic: '#6ec7e8',
  arthropod: 'var(--c-orange)',
  beast: 'var(--c-orange)',
  'demi-human': 'var(--c-purple)',
  demonic: 'var(--c-coral)',
  dragon: 'var(--c-gold)',
  morph: '#8fd3a6',
  oddity: '#b7a0e8',
  plant: '#8dcf78',
  poltergeist: '#9ad4d8',
  reptile: '#a3c76c',
  aerial: 'var(--c-blue)',
}

/** Everything searchable in one flat list. */
export const searchIndex = [
  ...monsters.map((x) => ({
    type: 'Monster', label: x.name, path: `/monsters/${x.slug}`, image: x.image,
    hint: x.type, keywords: [x.type, ...x.locations, ...x.drops].join(' '),
  })),
  ...produce.map((x) => ({
    type: 'Produce', label: x.name, path: `/produce/${x.slug}`, image: x.image,
    hint: `${x.color} produce`, keywords: [x.color, ...Object.keys(x.stats)].join(' '),
  })),
  ...characters.map((x) => ({
    type: 'Character', label: x.name, path: `/characters/${x.slug}`, image: x.image,
    hint: 'Character', keywords: x.description,
  })),
  ...events.map((x) => ({
    type: 'Event', label: x.name, path: `/events/${x.slug}`, image: null,
    hint: x.arc || `Event #${x.order}`, keywords: `${x.arc} ${x.description}`,
  })),
  ...maps.map((x) => ({
    type: 'Location', label: x.name, path: `/maps/${x.slug}`, image: x.image,
    hint: x.artifact || 'Location', keywords: x.description,
  })),
  ...equipment.map((x) => ({
    type: 'Equipment', label: x.name, path: `/equipment/${x.slug}`, image: x.image,
    hint: `${x.group} · ${x.items.length} items`,
    keywords: x.items.map((i) => i.name).join(' '),
  })),
  ...equipment.flatMap((g) => g.items.map((i) => ({
    type: 'Item', label: i.name, path: `/equipment/${g.slug}`, image: g.image,
    hint: `${g.name} · Power ${i.power ?? '—'}`, keywords: `${i.base} ${g.name}`,
  }))),
  ...abilities.map((x) => ({
    type: 'Ability', label: x.name, path: '/abilities', image: x.letterImage,
    hint: 'Ability', keywords: x.reqs.join(' '),
  })),
  ...techniques.flatMap((g) => g.techniques.map((t) => ({
    type: 'Tech', label: t.name, path: '/abilities', image: g.image,
    hint: `${g.name} · ${t.cost} ST`, keywords: t.prerequisites.join(' '),
  }))),
  ...recipes.map((x) => ({
    type: 'Recipe', label: x.name, path: '/recipes', image: null,
    hint: x.result, keywords: x.ingredients.map((i) => i.name).join(' '),
  })),
  ...history.map((x) => ({
    type: 'Lore', label: x.name, path: '/history', image: null,
    hint: `Chapter ${x.order}`, keywords: x.description,
  })),
  ...shops.map((x) => ({
    type: 'Shop', label: x.name, path: '/shops', image: null,
    hint: x.type, keywords: x.shopTypes.join(' '),
  })),
  ...guides.map((x) => ({
    type: 'Guide', label: x.name, path: `/guides/${x.slug}`, image: x.image,
    hint: x.subtitle, keywords: '',
  })),
  ...checklist.map(([category, name, material, power, source]) => ({
    type: 'Gear', label: name, path: '/checklist', image: null,
    hint: `${category} · Power ${power}`, keywords: `${material} ${source}`,
  })),
  ...bosses.map(([name, where, size, difficulty]) => ({
    type: 'Boss', label: name, path: '/bosses', image: null,
    hint: `${size} · Rank ${difficulty}`, keywords: where,
  })),
  ...spells.map(([name, element, range, mode]) => ({
    type: 'Spell', label: name, path: '/magic', image: null,
    hint: `${element} · ${range} ${mode}`, keywords: element,
  })),
  ...instruments.map(([instrument, spell, element, kind]) => ({
    type: 'Instrument', label: instrument, path: '/magic', image: null,
    hint: `${kind} · casts ${spell}`, keywords: `${element} ${spell}`,
  })),
  ...dudbear.terms.map(([word, meaning]) => ({
    type: 'Dudbear', label: word, path: '/dudbear', image: null,
    hint: meaning, keywords: meaning,
  })),
  ...leveling.map((x) => ({
    type: 'Growth', label: `${x.weapon} growth`, path: '/leveling', image: null,
    hint: 'Stat cycle', keywords: x.weapon,
  })),
  ...temperingMaterials.map((m) => ({
    type: 'Material', label: m.name, path: '/tempering-chart', image: null,
    hint: `${m.energy} EP`, keywords: m.effect,
  })),
  ...temperingCards.map((c) => ({
    type: 'Mystic Card', label: c.name, path: '/tempering-chart', image: null,
    hint: c.item || 'Mystic card', keywords: `${c.essence} ${c.bonus} ${c.growth} ${c.effect}`,
  })),
]

export function searchEntries(query, limit = 40) {
  const q = query.trim().toLowerCase().replace(/['’]/g, '')
  if (!q) return []
  const words = q.split(/\s+/)
  return searchIndex
    .map((entry) => {
      const label = entry.label.toLowerCase().replace(/['’]/g, '')
      const hay = `${label} ${String(entry.hint || '').toLowerCase()} ${String(entry.keywords || '').toLowerCase()}`
      let score = 0
      if (label === q) score += 120
      else if (label.startsWith(q)) score += 80
      else if (label.includes(q)) score += 50
      if (words.every((w) => hay.includes(w))) score += 15
      if (entry.type === 'Monster' || entry.type === 'Event') score += 3
      if (['Gear', 'Boss', 'Spell', 'Instrument', 'Material', 'Mystic Card'].includes(entry.type)) score += 6
      return { entry, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.entry)
}
