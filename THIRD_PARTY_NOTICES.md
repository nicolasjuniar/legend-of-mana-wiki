# Third-Party Notices

This project bundles third-party material. Those materials are **not** relicensed by this project's MIT license. All attributions below must be preserved when the project is copied, forked or published.

---

## 1. legendofmana.info

- Site: <https://legendofmana.info/>
- Source repository: <https://github.com/craigerskine/legendofmana.info>
- Author: **Craig Erskine** — <https://craigerskine.com/>
- License: **Apache License 2.0**. The full text is included in [`LICENSE-APACHE-2.0`](LICENSE-APACHE-2.0).

**Files derived from this source:**

- `src/data/meta.json`, `monsters.json`, `eggs.json`, `produce.json`, `characters.json`, `equipment.json`, `abilities.json`, `techniques.json`, `shops.json`, `recipes.json`, `history.json`, `maps.json`, `events.json`, `guides.json` — generated from the Eleventy markdown/front matter by `scripts/scrape.mjs`.
- `public/img/**` — image assets copied verbatim from `_src/_assets/img`.
- Modifications: front matter converted to JSON, HTML normalized, internal links rewritten to in-app hash routes, some original layout markup replaced by new React components.

Apache 2.0 requires that you give recipients a copy of the license, retain attribution notices, and state that you changed the files. The generated files therefore keep `meta.source` and `meta.scrapedAt`, and this notice documents the changes.

**Game media disclaimer:** Legend of Mana characters, images and trademarks are © Square Enix. They are included here only as part of a non-commercial fan reference.

---

## 2. GameFAQs community guides

The "GameFAQs Compendium" pages contain **factual data only** (names, numbers, tables, mechanics). No guide prose is reproduced. Every page in the app shows a "Source" link back to the original guide and author.

| ID used in code | Guide | Author | URL |
|---|---|---|---|
| `equipment` | Equipment List | HonestLiar | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/16567> |
| `bosses` | Boss Guide | Grey (drowsyhead) | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/8057> |
| `leveling` | Level-Up FAQ | DAC | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/18949> |
| `magic` | Magic FAQ | pnguyen | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/8300> |
| `dudbear` | Dudbear Language Guide | Grey (drowsyhead) | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/7963> |
| `smithing` | Tempering FAQ | Marcus Majarra | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/10806> |
| `smithing2` | Advanced Smithing Guide | overcold | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/80732> |
| `golems` | Golem Guide | Desmond Xie | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/7972> |
| `golems2` | Golem Guide | Vulkan — vgfigs | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/8847> |
| `placement` | Artifact Placement Guide | zykeeper | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/77187> |
| `drops` | Monster Item Drops FAQ | Myst Erik Ery | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/30684> |
| `produce` | Seed/Produce FAQ | The MythMaker | <https://gamefaqs.gamespot.com/ps/256525-legend-of-mana/faqs/50811> |

The structured facts live in `src/data/gamefaqs.js`. Copyright of the original guide texts remains with their respective authors. If a rights holder asks for removal of a specific entry, remove that entry and its source record instead of redistributing the original text.

---

## 3. r/legendofmanakitchen — Tempering Chart & Mystic Card List

- Post: <https://www.reddit.com/r/legendofmanakitchen/comments/o2hahs/tempering_chart_mystic_card_list/>
- Author: **u/Malchar2**
- The post itself credits the former site <http://www.oocities.org/xo_pitseleh/lom2.html> by **xo_pitseleh** and the GameFAQs Tempering FAQ by Marcus Majarra.

`src/data/tempering-chart.json` contains only the factual tables (material names, energy numbers, requirement strings and short effect descriptions). Sample values were verified against GameFAQs FAQ #10806 (printable version) and against the Mana Forge simulator at <https://forge.grendel.fr/>. One typo in the source post (`Gnome Gold` at 48 EP) was corrected to `Gnome Silver` at 48 EP to match the GameFAQs item list. No original guide prose is redistributed.

Mana Forge is a community tempering simulator by **forge.grendel.fr** and was used only as an independent cross-check of game mechanics; it is not bundled into this project.

---

## 4. Legend of Mana Universal Guide v2.00

- Author: **Sky Render** (torquemada_gi@hotmail.com)
- Source: user-supplied copy of the guide's "Abilities and Weapon STs" section; the guide itself points readers to GameFAQs.

`src/data/universal-guide.json` contains only factual tables: ability names, required battle counts, plunge attack names, ST effect codes, ST requirements and the ST Key legend. The guide's own typo `Black-Flip` was normalized to `Back-Flip`, and `Fail 26` to `Flail 26`, after cross-checking the existing ability list and the guide's own ST entries. No guide prose is redistributed.

---

## 5. Fonts

- **Fraunces** — <https://fonts.google.com/specimen/Fraunces> — SIL Open Font License 1.1
- **Aleo** — <https://fonts.google.com/specimen/Aleo> — SIL Open Font License 1.1

Self-hosted in `public/fonts/`.

---

## 6. Software dependencies

React, Vite, Tailwind CSS, lucide-react, marked, yaml and their transitive dependencies are used under their respective open-source licenses. See `package-lock.json` for exact versions.

---

## Contact / takedown

This is a personal, non-commercial fan project. If you are a rights holder and want material changed or removed, please open an issue on the repository; the relevant file/data and attribution will be removed promptly.
