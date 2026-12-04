/**
 * Scrapes the public Legend of Mana Info source (Eleventy markdown + assets)
 * and turns it into a fully local dataset for the offline React wiki.
 *
 * Usage:
 *   npm run scrape                       # downloads the GitHub source
 *   LOM_SOURCE=/path/to/repo npm run scrape
 */
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import YAML from 'yaml'
import { marked } from 'marked'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DATA_DIR = path.join(ROOT, 'src', 'data')
const PUBLIC_DIR = path.join(ROOT, 'public')
const SOURCE_URL = 'https://github.com/craigerskine/legendofmana.info'
const ARCHIVE_URL = 'https://codeload.github.com/craigerskine/legendofmana.info/tar.gz/refs/heads/master'

marked.setOptions({ gfm: true, breaks: false })

function ensureSource() {
  if (process.env.LOM_SOURCE && fs.existsSync(process.env.LOM_SOURCE)) return process.env.LOM_SOURCE
  const cached = path.join(os.tmpdir(), 'lom-wiki-source')
  if (fs.existsSync(path.join(cached, '_src'))) return cached
  const tarball = path.join(os.tmpdir(), 'lom-wiki-source.tar.gz')
  console.log('Downloading source from GitHub…')
  execFileSync('curl', ['-fsSL', ARCHIVE_URL, '-o', tarball], { stdio: 'inherit' })
  fs.mkdirSync(cached, { recursive: true })
  execFileSync('tar', ['-xzf', tarball, '-C', cached, '--strip-components=1'], { stdio: 'inherit' })
  fs.rmSync(tarball, { force: true })
  return cached
}

const SRC = ensureSource()
const CONTENT = path.join(SRC, '_src')
const IMG = path.join(CONTENT, '_assets', 'img')

const slugify = (s) =>
  String(s || '')
    .normalize('NFKD')
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function parseFile(file) {
  const raw = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '')
  const match = raw.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) return { data: {}, body: raw }
  let data = {}
  try {
    data = YAML.parse(match[1]) || {}
  } catch (err) {
    console.warn('  ! frontmatter parse failed:', file, err.message)
  }
  return { data, body: raw.slice(match[0].length) }
}

function listMarkdown(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()
}

/** Clean template / markdown-oddity leftovers and localise links & images. */
function cleanHtml(html) {
  return html
    .replace(/\{%\s*[\s\S]*?%\}/g, '') // njk tags (incl. multiline)
    .replace(/\{\{[\s\S]*?\}\}/g, '') // njk expressions
    .replace(/\{\s*(?:\.[^}]+|#[^}]+|[.#][^}]*)\}/g, '') // md attribute sugar
    .replace(/@click\.prevent="[^"]*"/g, '')
    .replace(/\s+x-data="[^"]*"/g, '')
    .replace(/<iconify-icon[^>]*><\/iconify-icon>/g, '')
    .replace(/(?:\.\.\/)*\/?_assets\/img\//g, '/img/')
    // internal site links -> hash routes
    .replace(/href="\/(?!\/)([^"]*)"/g, (_m, href) => {
      const [rawPath, rawAnchor] = href.split('#')
      const clean = '/' + rawPath.replace(/^\/+/, '').replace(/\/+$/, '')
      const anchor = rawAnchor ? `?a=${encodeURIComponent(rawAnchor)}` : ''
      return `href="#${clean}${anchor}"`
    })
    .replace(/href="#\/img\//g, 'href="/img/') // restore image lightbox links
    .replace(/href="#(\/[^"]*)"/g, (_m, href) => {
      // absolute #/ anchors coming from Alpine placeholders
      return href.includes('?') ? `href="${href}"` : `href="${href}"`
    })
    .replace(/<iframe[\s\S]*?<\/iframe>/g, '<p class="video-note">Video guide available in the original online source.</p>')
    .replace(/<div class="aspect-wide">\s*<\/div>/g, '')
}

function toHtml(markdown) {
  const cleaned = markdown
    .replace(/\{%\s*[\s\S]*?%\}/g, '')
    .replace(/\{\{[\s\S]*?\}\}/g, '')
    .replace(/(?:\.\.\/)*\/?_assets\/img\//g, '/img/')
  return cleanHtml(marked.parse(cleaned))
}

function stripTags(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
    .replace(/&(amp|quot|nbsp|apos|lt|gt);/g, (_m, key) => ({ amp: '&', quot: '"', nbsp: ' ', apos: "'", lt: '<', gt: '>' }[key]))
    .replace(/\s+/g, ' ')
    .trim()
}

function pickImage(folder, slug) {
  for (const ext of ['png', 'jpg', 'jpeg', 'webp', 'gif']) {
    const rel = `${folder}/${slug}.${ext}`
    if (fs.existsSync(path.join(IMG, folder, `${slug}.${ext}`))) return `/img/${rel}`
  }
  return null
}

function numberFromDate(value) {
  const m = String(value || '').match(/(\d+)/)
  return m ? Number(m[1]) : 9999
}

function field(value, fallback = '') {
  if (value === null || value === undefined) return fallback
  return typeof value === 'object' ? value : String(value)
}

const out = (name, data) => {
  fs.mkdirSync(DATA_DIR, { recursive: true })
  fs.writeFileSync(path.join(DATA_DIR, name), JSON.stringify(data, null, 2) + '\n')
  const count = Array.isArray(data) ? data.length : Object.keys(data).length
  console.log(`  ✓ ${name.padEnd(20)} ${count} entries`)
}

console.log('Reading source:', SRC)

// ---------------------------------------------------------------- monsters
const monsterDir = path.join(CONTENT, 'encyclopedias/monsters-pets/_data')
const monsters = listMarkdown(monsterDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(monsterDir, file))
  return {
    slug,
    name: data.title || slug,
    type: data.type || 'unknown',
    image: pickImage('encyclopedias/monsters-pets', slug),
    eggImage: pickImage('encyclopedias/monsters-pets', `egg-${slug}`),
    locations: field(data.monster_locations, []),
    eggLocations: field(data.egg_locations, []),
    syncro: data.syncro_effect || '',
    sellPrice: data.sell_price || '',
    drops: field(data.monster_drops, []),
    stats: data.pet_stats || {},
    description: stripTags(toHtml(body)),
  }
})
out('monsters.json', monsters)

// -------------------------------------------------------------------- eggs
const eggDir = path.join(CONTENT, 'encyclopedias/monsters-pets/egg')
const eggs = listMarkdown(eggDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(eggDir, file))
  return {
    slug,
    name: data.title || slug,
    image: pickImage('encyclopedias/monsters-pets', `egg-${slug}`),
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
})
out('eggs.json', eggs)

// ----------------------------------------------------------------- produce
const produceDir = path.join(CONTENT, 'encyclopedias/produce/_data')
const produce = listMarkdown(produceDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(produceDir, file))
  return {
    slug,
    name: data.title || slug,
    color: (data.color || 'other').toLowerCase(),
    image: pickImage('encyclopedias/produce', slug),
    stats: data.stats || {},
    personality: data.personality || {},
    seeds: data.seeds || {},
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
})
out('produce.json', produce)

// -------------------------------------------------------------- characters
const charDir = path.join(CONTENT, 'encyclopedias/characters/_data')
const characters = listMarkdown(charDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(charDir, file))
  return {
    slug,
    name: data.title || slug,
    image: pickImage('encyclopedias/npc', slug) || field(data.img, null)?.replace('/_assets/img/', '/img/'),
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
})
out('characters.json', characters)

// --------------------------------------------------------------- equipment
const equipment = []
for (const group of ['weapons', 'armor']) {
  const dir = path.join(CONTENT, 'encyclopedias/equipment', group)
  for (const file of listMarkdown(dir)) {
    const slug = file.replace(/\.md$/, '')
    const { data, body } = parseFile(path.join(dir, file))
    equipment.push({
      slug,
      group,
      name: (data.title || slug).replace(' - Equipment', ''),
      image: pickImage(`encyclopedias/${group}`, slug),
      items: (data.items || []).map((item) => ({
        name: item.title || '',
        base: item.base || '',
        power: item.power ?? null,
        acquire: item.acquire || {},
      })),
      html: toHtml(body),
    })
  }
}
out('equipment.json', equipment)

// --------------------------------------------------------------- abilities
const abilityDir = path.join(CONTENT, 'encyclopedias/abilities-techniques/abilities')
const abilities = listMarkdown(abilityDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(abilityDir, file))
  const letter = (data.title || slug)[0].toLowerCase()
  return {
    slug,
    name: data.title || slug,
    alt: data.alt || '',
    reqs: field(data.reqs, []),
    letterImage: /^[a-z]$/.test(letter) ? `/img/ltr/${letter}.png` : null,
    html: toHtml(body),
  }
})
out('abilities.json', abilities)

// -------------------------------------------------------------- techniques
const techDir = path.join(CONTENT, 'encyclopedias/abilities-techniques/techniques')
const techniques = listMarkdown(techDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(techDir, file))
  return {
    slug,
    name: data.title || slug,
    image: pickImage('encyclopedias/weapons', slug),
    techniques: (data.techniques || []).map((t) => ({
      name: t.title || '',
      cost: t.cost ?? 0,
      prerequisites: field(t.prerequisite, []),
    })),
    html: toHtml(body),
  }
})
out('techniques.json', techniques)

// ------------------------------------------------------------------- shops
const shopDir = path.join(CONTENT, 'encyclopedias/shops/_data')
const shops = listMarkdown(shopDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(shopDir, file))
  return {
    slug,
    name: data.title || slug,
    type: data.type || '',
    shopTypes: field(data.shop_types, []),
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
})
out('shops.json', shops)

// ----------------------------------------------------------------- recipes
const recipeDir = path.join(CONTENT, 'encyclopedias/recipes/_data')
const recipes = listMarkdown(recipeDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(recipeDir, file))
  return {
    slug,
    name: data.title || slug,
    result: data.sub || '',
    ingredients: (data.ingredient || []).map((i) => ({ name: i.title || '', qty: i.qty || 1 })),
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
})
out('recipes.json', recipes)

// ------------------------------------------------------------ world history
const historyDir = path.join(CONTENT, 'encyclopedias/world-history/_data')
const history = listMarkdown(historyDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(historyDir, file))
  const order = numberFromDate(data.date) || numberFromDate(slug)
  return {
    slug,
    name: data.title || slug,
    order,
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
}).sort((a, b) => a.order - b.order)
out('history.json', history)

// -------------------------------------------------------------------- maps
const mapDir = path.join(CONTENT, 'walkthrough/maps/_data')
const maps = listMarkdown(mapDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(mapDir, file))
  return {
    slug,
    name: data.title || slug,
    artifact: data.artifact || '',
    image: pickImage('walkthrough/maps', slug),
    thumb: pickImage('walkthrough/maps', slug),
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
})
out('maps.json', maps)

// ------------------------------------------------------------------ events
const eventDir = path.join(CONTENT, 'walkthrough/events')
const events = listMarkdown(eventDir).map((file) => {
  const slug = file.replace(/\.md$/, '')
  const { data, body } = parseFile(path.join(eventDir, file))
  const order = numberFromDate(data.date)
  return {
    slug,
    name: data.title || slug,
    arc: data.story_arc || '',
    order,
    html: toHtml(body),
    description: stripTags(toHtml(body)),
  }
}).sort((a, b) => a.order - b.order)
out('events.json', events)

// ------------------------------------------------------------------- guides
function njkGuide(file) {
  const raw = fs.readFileSync(file, 'utf8')
  const after = raw.replace(/^---\s*\n[\s\S]*?\n---\s*(?:\n|$)/, '')
  const html = after
    .replace(/\{%[-\s]*set\s+\w+\s*%}/g, '')
    .replace(/\{%[-\s]*endset\s*%}/g, '')
    .replace(/\{%\s*[\s\S]*?%\}/g, '')
    .replace(/\{\{[\s\S]*?\}\}/g, "")
    .replace(/@click\.prevent="[^"]*"/g, '')
    .replace(/\s+x-data="[^"]*"/g, '')
    .replace(/href="#[^"]*"/g, 'href="#/maps"')
  return cleanHtml(marked.parse(html))
}

const guides = [
  {
    slug: 'get-started',
    name: 'Get Started',
    subtitle: 'Setup',
    image: '/img/walkthrough/get-started.png',
    html: toHtml(parseFile(path.join(CONTENT, 'walkthrough/get-started/index.njk')).data.body || ''),
  },
  {
    slug: 'speed-run',
    name: 'Speed Run',
    subtitle: 'Guide',
    image: '/img/walkthrough/speed-run.png',
    html: njkGuide(path.join(CONTENT, 'walkthrough/speed-run/index.njk')),
  },
]
out('guides.json', guides)

// --------------------------------------------------------------- home / CTAs
const homeImages = {
  logo: '/img/logo.png',
  hero: '/img/lom-hd.jpg',
  manaStory: '/img/mana-story.jpg',
  game: '/img/game.png',
  ost: '/img/ost.png',
  paper: '/img/paper.png',
  grass: '/img/grass.png',
  mountains: '/img/mountains.png',
  treeLine: '/img/tree-line.png',
  tree: '/img/tree.png',
  clouds: '/img/clouds.png',
  chalk: '/img/chalk.png',
}

const meta = {
  title: "Legend of Mana — Codex of Fa'Diel",
  source: SOURCE_URL,
  scrapedAt: new Date().toISOString(),
  counts: {
    monsters: monsters.length,
    eggs: eggs.length,
    produce: produce.length,
    characters: characters.length,
    equipment: equipment.length,
    abilities: abilities.length,
    techniques: techniques.length,
    shops: shops.length,
    recipes: recipes.length,
    history: history.length,
    maps: maps.length,
    events: events.length,
  },
  images: homeImages,
}
out('meta.json', meta)

// ------------------------------------------------------------------ assets
fs.mkdirSync(PUBLIC_DIR, { recursive: true })
fs.cpSync(IMG, path.join(PUBLIC_DIR, 'img'), { recursive: true })
console.log('  ✓ copied images ->', path.relative(ROOT, path.join(PUBLIC_DIR, 'img')))
console.log('\nDone. Offline dataset written to', path.relative(ROOT, DATA_DIR))
