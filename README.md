# Legend of Mana — Codex of Fa'Diel

An **offline** Legend of Mana wiki built with React 18 and Tailwind CSS v4. All data and image assets are bundled into the project, so the finished app needs no internet connection.

> Fan-made reference project, not affiliated with Square Enix. Built to explore the game's data comfortably, with clear attribution to the original sources.

---

## What's inside

| Section | Count | Details |
|---|---:|---|
| Monsters & Pets | 65 | Bestiary with eggs, drops, synchro effects and stats |
| Produce | 37 | Crops, colors, stat bonuses, personalities and seed crosses |
| Equipment | 18 categories / 88 items | Weapons and armor, materials, power, acquisition |
| Abilities & Techs | 26 / 191 | Skill trees for every weapon |
| Characters | 12 | Portraits and related events |
| Shops | 13 | Shops, item types and inventory notes |
| Tempering recipes | 4 | Forging recipes |
| World History | 72 chapters | Lore timeline of Fa'Diel |
| Events | 68 | Walkthrough in guide order |
| Maps & Artifacts | 27 | Locations and their artifacts |
| **GameFAQs Compendium** | 7 pages | Checklist, bosses, leveling, magic, smithing, golems and phrasebook |

Interface highlights: global search (`⌘K` / `Ctrl+K`) that also covers spells, bosses, gear, instruments and Dudbear words; filters and sorting; image lightbox; previous/next navigation; animation; and a responsive layout.

---

## Running the project

```bash
npm install
npm run dev       # http://localhost:4173 (or the next available port)
npm run build     # production output in dist/
npm run preview   # preview the production build
```

### Themes

The wiki ships with **dark** and **light** themes. Use the sun/moon button in the top bar to switch; the choice is saved in `localStorage` (`lom-theme`) and applied before first paint, so there is no flash. On a first visit with no saved preference, the system `prefers-color-scheme` is respected.

The light theme uses a parchment palette with darker gold/green accents for contrast. Sprite tiles stay dark in both themes so the original pixel art remains readable. Theme colors are defined as CSS custom properties in `src/index.css`; no component needs to know which theme is active.

To publish it on GitHub, commit the whole folder. `node_modules/` and `dist/` are already ignored in `.gitignore`.

---

## Data sources and credits

### 1. legendofmana.info — primary source

- Site: <https://legendofmana.info/>
- Source repository: <https://github.com/craigerskine/legendofmana.info>
- Author: **Craig Erskine** — <https://craigerskine.com/>
- Source repository license: **Apache License 2.0** — full text in [`LICENSE-APACHE-2.0`](LICENSE-APACHE-2.0)

All Eleventy markdown/front matter from `_src` was converted into JSON in `src/data/`, and all image assets were copied into `public/img/`. The exact source URL and scrape timestamp are stored in `src/data/meta.json` (`source`, `scrapedAt`).

### 2. GameFAQs — compendium additions

Structured facts from the following community guides. **Original guide prose is not reproduced** — only lists, numbers, tables and mechanics are kept, with credit and a link on every page (`SourceNote`) and in `THIRD_PARTY_NOTICES.md`.

| Guide | Author | URL |
|---|---|---|
| Equipment List | HonestLiar | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/16567> |
| Boss Guide | Grey (drowsyhead) | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/8057> |
| Level-Up FAQ | DAC | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/18949> |
| Magic FAQ | pnguyen | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/8300> |
| Dudbear Language Guide | Grey (drowsyhead) | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/7963> |
| Tempering FAQ | Marcus Majarra | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/10806> |
| Advanced Smithing Guide | overcold | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/80732> |
| Golem Guide | Desmond Xie | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/7972> |
| Golem Guide | Vulkan — vgfigs | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/8847> |
| Artifact Placement Guide | zykeeper | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/77187> |
| Monster Item Drops FAQ | Myst Erik Ery | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/30684> |
| Seed/Produce FAQ | The MythMaker | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/50811> |

### 3. Game media

> Legend of Mana and all related media and intellectual property are **© Square Enix**. This is a non-commercial fan archive and claims no ownership of the game, its art, or its trademarks.

The bundled fonts (Fraunces and Aleo, from Google Fonts) are self-hosted in `public/fonts/` under the SIL Open Font License.

---

## License and publishing safely to GitHub

The license scope is intentionally explicit so publishing this repository stays straightforward:

- **Application code** (React components, config, styling, scripts): **MIT** — see [`LICENSE`](LICENSE).
- **Scraped data and images from legendofmana.info**: still governed by **Apache 2.0**, not MIT. See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) and [`LICENSE-APACHE-2.0`](LICENSE-APACHE-2.0). Do not remove the Craig Erskine / legendofmana.info attribution.
- **GameFAQs facts**: copyright remains with the individual authors. Only factual data is used, always with credit and a link. No guide text is copied verbatim.
- **Game assets**: © Square Enix. Not sold, not claimed as original work, and not official merchandise.

Before pushing to GitHub, make sure:

1. `LICENSE`, `LICENSE-APACHE-2.0`, `THIRD_PARTY_NOTICES.md` and this README are committed.
2. No credentials, tokens or private keys are present in the repository (this project needs no API key).
3. If a rights holder ever requests removal of specific material, remove the affected file/data and update the credits rather than redistributing the original text.

The project is **open source for its code and contributions**, not a relicensing of third-party content.

---

## Project structure

```text
scripts/scrape.mjs          # scraper: Eleventy markdown -> JSON + images
src/data/*.json             # dataset from legendofmana.info (generated)
src/data/gamefaqs.js        # curated GameFAQs facts + source list
src/lib/data.js             # indexing and global search
src/components/             # Layout, UI, Markdown renderer, SearchModal
src/components/pages/       # all wiki pages
public/img/                 # local assets (2.6 MB)
public/fonts/               # self-hosted fonts
```

## Refreshing the data

```bash
npm run scrape
# or with a local checkout:
LOM_SOURCE=/path/to/legendofmana.info npm run scrape
```

This downloads the source repository from GitHub, converts front matter to JSON, cleans the HTML, rewrites internal links to `#/...` in-app routes, and copies images into `public/img/`. The GameFAQs data is kept separately in `src/data/gamefaqs.js` because it is curated factual data rather than an automated scrape.

---

Made with ♥ for the world of Fa'Diel. Credits: Craig Erskine, the GameFAQs guide authors, and Square Enix.
