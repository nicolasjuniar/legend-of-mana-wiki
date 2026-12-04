# Legend of Mana — Codex of Fa'Diel

Wiki **Legend of Mana** yang sepenuhnya berjalan **offline**, dibangun dengan React 18 + Tailwind CSS v4. Seluruh data dan gambar dibundel di dalam project, jadi setelah di-build aplikasi tidak membutuhkan koneksi internet.

> Proyek penggemar, bukan afiliasi resmi Square Enix. Dibuat untuk menyimpan dan mempelajari data game dengan nyaman.

---

## Isi wiki

| Bagian | Jumlah | Keterangan |
|---|---:|---|
| Monsters & Pets | 65 | Bestiary + egg, drop, synchro dan stat |
| Produce | 37 | Crop, warna, stat, personality, seed crosses |
| Equipment | 18 kategori / 88 item | Weapon & armor, material, power, sumber |
| Abilities & Techs | 26 / 191 | Skill tree tiap weapon |
| Characters | 12 | Portrait + event terkait |
| Shops | 13 | Toko, tipe barang, inventory notes |
| Tempering recipes | 4 | Resep forging |
| World History | 72 chapter | Timeline lore Fa'Diel |
| Events | 68 | Walkthrough urutan event |
| Maps & Artifacts | 27 | Lokasi + artifact |
| **GameFAQs Compendium** | 7 halaman | Checklist, boss, leveling, magic, smithing, golem, phrasebook |

Fitur antarmuka: pencarian global `⌘K` / `Ctrl+K` (juga mencari spell, boss, gear, kata Dudbear), filter & sort, lightbox gambar, navigasi prev/next, animasi, dan layout responsif.

---

## Menjalankan project

```bash
npm install
npm run dev       # http://localhost:4173 (atau port yang tersedia)
npm run build     # hasil produksi di folder dist/
npm run preview   # preview build produksi
```

Untuk menyimpan di GitHub, cukup commit seluruh folder ini. `node_modules/` dan `dist/` sudah ada di `.gitignore`.

---

## Sumber data & kredit

### 1. legendofmana.info — sumber utama

- Situs: <https://legendofmana.info/>
- Repo sumber: <https://github.com/craigerskine/legendofmana.info>
- Penulis: **Craig Erskine** (<https://craigerskine.com/>)
- Lisensi repo sumber: **Apache License 2.0** — salinan lengkap ada di [`LICENSE-APACHE-2.0`](LICENSE-APACHE-2.0)

Seluruh markdown/front matter di `_src` diambil, dikonversi menjadi JSON di `src/data/`, dan semua aset gambar disalin ke `public/img/`. Hash lengkap sumber ada di `src/data/meta.json` (`source`, `scrapedAt`).

### 2. GameFAQs — tambahan kompendium

Fakta terstruktur dari guide komunitas berikut. **Prose asli guide tidak disalin** — yang disimpan hanya daftar, angka, tabel, dan mekanik, dengan kredit + tautan di setiap halaman (`SourceNote`) dan di `THIRD_PARTY_NOTICES.md`.

| Guide | Penulis | URL |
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

> Legend of Mana and all related media and intellectual property are **© Square Enix**. This project is a non-commercial fan archive and claims no ownership of the game, its art, or its trademarks.

Font yang dipakai (Fraunces dan Aleo, Google Fonts) disimpan lokal di `public/fonts/` di bawah SIL Open Font License.

---

## Lisensi & keamanan publish ke GitHub

Status lisensi proyek ini sengaja dibuat eksplisit supaya tidak menimbulkan masalah saat repo dipublikasikan:

- **Kode aplikasi** (React components, config, styling, script): **MIT** — lihat [`LICENSE`](LICENSE).
- **Data & gambar hasil scrape legendofmana.info**: tetap tunduk pada **Apache 2.0**, bukan MIT. Lihat [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) dan [`LICENSE-APACHE-2.0`](LICENSE-APACHE-2.0). Jangan menghapus atribusi Craig Erskine / legendofmana.info.
- **Fakta dari GameFAQs**: hak cipta tetap pada penulis masing-masing. Hanya fakta yang dipakai, selalu disertai kredit dan tautan. Bukan materi guide yang disalin utuh.
- **Aset game**: © Square Enix. Tidak dijual, tidak diklaim sebagai karya sendiri, dan bukan barang dagangan resmi.

Sebelum push ke GitHub, pastikan:

1. `LICENSE`, `LICENSE-APACHE-2.0`, `THIRD_PARTY_NOTICES.md`, dan README ini ikut ter-commit.
2. Tidak ada kredensial/token/private key di repo (proyek ini tidak memerlukan API key).
3. Jika suatu saat ada pemegang hak yang meminta pencabutan materi tertentu, hapus file/data yang bersangkutan dan perbarui kredit — jangan mengabaikan permintaan tersebut.

Proyek ini **open source untuk kode dan kontribusi**, bukan lisensi ulang terhadap konten pihak ketiga.

---

## Struktur folder

```text
scripts/scrape.mjs          # scraper Eleventy markdown -> JSON + gambar
src/data/*.json             # dataset dari legendofmana.info (generated)
src/data/gamefaqs.js        # fakta terstruktur dari GameFAQs + daftar sumber
src/lib/data.js             # indexing & pencarian global
src/components/             # Layout, UI, Markdown renderer, SearchModal
src/components/pages/       # semua halaman wiki
public/img/                 # aset lokal (2,6 MB)
public/fonts/               # font self-hosted
```

## Memperbarui data

```bash
npm run scrape
# atau pakai checkout lokal:
LOM_SOURCE=/path/to/legendofmana.info npm run scrape
```

Perintah ini mengunduh repo sumber dari GitHub, mengonversi front matter markdown menjadi JSON, membersihkan HTML, menerjemahkan tautan internal ke rute `#/...`, lalu menyalin gambar ke `public/img/`. Data GameFAQs disimpan terpisah di `src/data/gamefaqs.js` karena hanya berisi fakta terkurasi, bukan hasil scrape otomatis.

---

Dibuat dengan ♥ untuk dunia Fa'Diel. Kredit utama: Craig Erskine, penulis guide GameFAQs, dan Square Enix.
