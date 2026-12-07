import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Search, Sparkles, ExternalLink, Moon, Sun } from 'lucide-react'
import { navGroups, homeLink } from '../data/nav'
import SearchModal from './SearchModal'
import { db } from '../lib/data'

const manaDays = ['Mana Holy', 'Aura', 'Salamander', 'Undine', 'Dryad', 'Jinn', 'Gnome']

function SidebarContent({ onNavigate }) {
  const HomeIcon = homeLink.icon
  return (
    <div className="flex h-full flex-col">
      <Link to="/" onClick={onNavigate} className="group mb-7 flex items-center gap-3 px-2">
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gold/30 bg-[var(--c-bg-elevated)]">
          <div className="absolute inset-0 animate-glow bg-gold/10 blur-lg" />
          <img src="/img/logo.png" alt="Legend of Mana" className="relative h-11 w-11 object-contain" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-semibold leading-tight text-[var(--c-heading)]">Legend of Mana</p>
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.25em] text-gold/75">Codex of Fa’Diel</p>
        </div>
      </Link>

      <nav className="flex-1 space-y-6 overflow-y-auto pr-1">
        <NavLink
          to="/"
          end
          onClick={onNavigate}
          className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-emerald-300/10 text-[var(--c-heading)]' : 'text-mist/70 hover:bg-white/5 hover:text-white'}`}
        >
          <HomeIcon size={17} strokeWidth={1.8} className="text-gold" />
          Overview
        </NavLink>
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-3 text-[0.6rem] font-bold uppercase tracking-[0.24em] text-gold/55">{group.label}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={onNavigate}
                      className={({ isActive }) => `group flex items-center gap-3 rounded-xl px-3 py-2 transition ${isActive ? 'bg-gradient-to-r from-emerald-300/15 to-transparent text-[var(--c-heading)] ring-1 ring-inset ring-emerald-300/15' : 'text-mist/65 hover:bg-white/5 hover:text-white'}`}
                    >
                      {({ isActive }) => (
                        <>
                          <Icon size={17} strokeWidth={1.7} className={isActive ? 'text-leaf' : 'text-mist/45 transition group-hover:text-leaf'} />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[0.83rem] font-semibold">{item.label}</span>
                            <span className="block truncate text-[0.62rem] text-mist/40">{item.sub}</span>
                          </span>
                          <span className={`h-1.5 w-1.5 rounded-full ${isActive ? 'bg-leaf shadow-[0_0_8px_var(--c-leaf)]' : 'bg-transparent'}`} />
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="mt-6 rounded-2xl border border-gold/15 bg-gradient-to-br from-gold/10 to-transparent p-4">
        <Sparkles size={18} className="mb-2 text-gold" strokeWidth={1.5} />
        <p className="font-display text-sm text-[var(--c-heading)]">A fan-made archive</p>
        <p className="mt-1 text-[0.7rem] leading-relaxed text-mist/60">
          Every page works offline. Data from legendofmana.info · game © Square Enix.
        </p>
      </div>
    </div>
  )
}

export default function Layout({ children }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('lom-theme')
    return saved === 'light' || saved === 'dark'
      ? saved
      : document.documentElement.dataset.theme || 'dark'
  })
  const location = useLocation()
  const day = manaDays[new Date().getDay()]
  const total = db.meta.counts

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('lom-theme', theme)
  }, [theme])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    setDrawer(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="min-h-screen">
      <div className="mana-bg" />
      <div className="mana-grid" />

      {/* desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[268px] border-r border-emerald-300/10 bg-[var(--c-bg-elevated)]/85 px-4 py-6 backdrop-blur-xl lg:block">
        <SidebarContent />
      </aside>

      {/* mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[80] lg:hidden" onMouseDown={() => setDrawer(false)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <aside className="absolute inset-y-0 left-0 w-[290px] overflow-y-auto border-r border-emerald-300/10 bg-[var(--c-bg-elevated)] px-4 py-6" onMouseDown={(e) => e.stopPropagation()}>
            <button className="absolute right-4 top-5 rounded-lg p-1.5 text-mist/60 hover:bg-white/5" onClick={() => setDrawer(false)} aria-label="Close menu">
              <X size={20} />
            </button>
            <SidebarContent onNavigate={() => setDrawer(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[268px]">
        {/* topbar */}
        <header className="sticky top-0 z-30 border-b border-emerald-300/10 bg-[var(--c-bg-elevated)]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1500px] items-center gap-3 px-4 py-3 sm:px-7">
            <button className="rounded-lg border border-emerald-300/15 p-2 text-mist/70 transition hover:bg-white/5 lg:hidden" onClick={() => setDrawer(true)} aria-label="Open menu">
              <Menu size={19} />
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="group flex h-10 flex-1 items-center gap-2.5 rounded-full border border-emerald-300/12 bg-white/[0.03] px-4 text-left text-sm text-mist/50 transition hover:border-emerald-300/30 hover:bg-white/[0.06] sm:max-w-md"
            >
              <Search size={16} className="text-leaf/70" />
              <span className="flex-1 truncate">Search the codex…</span>
              <kbd className="hidden rounded border border-emerald-300/15 bg-black/30 px-1.5 py-0.5 text-[0.6rem] font-bold text-mist/45 sm:block">⌘ K</kbd>
            </button>
            <button
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--c-line)] bg-[var(--c-ghost-bg)] text-gold transition hover:border-gold/50 hover:bg-gold/10"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? <Sun size={17} strokeWidth={1.7} /> : <Moon size={17} strokeWidth={1.7} />}
            </button>
            <div className="ml-auto hidden items-center gap-3 sm:flex">
              <span className="hidden items-center gap-1.5 rounded-full border border-gold/15 bg-gold/5 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-wider text-gold/80 md:flex">
                <Moon size={13} /> {day} day
              </span>
              <span className="h-5 w-px bg-emerald-300/12" />
              <span className="text-[0.68rem] font-semibold uppercase tracking-wider text-mist/45">
                {total.monsters + total.events + total.produce + total.history} records
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-8 sm:px-7 sm:py-10">{children}</main>

        <footer className="mx-auto max-w-[1500px] px-4 pb-10 pt-6 sm:px-7">
          <div className="rune-divider mb-6 text-sm">✦</div>
          <div className="flex flex-wrap items-center justify-between gap-4 text-[0.72rem] text-mist/45">
            <p>
              Fan-made offline wiki · Data & imagery from{' '}
              <a href="https://legendofmana.info/" target="_blank" rel="noreferrer" className="text-gold/70 underline underline-offset-4 hover:text-gold">
                legendofmana.info <ExternalLink size={10} className="inline" />
              </a>
              {' '}· Legend of Mana © Square Enix
            </p>
            <p className="flex items-center gap-2"><Sparkles size={12} className="text-gold/60" /> Crafted for wanderers of Fa’Diel</p>
          </div>
        </footer>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
