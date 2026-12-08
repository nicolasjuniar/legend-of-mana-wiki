import {
  Home, Bug, Sprout, Sword, Zap, Users, Store, FlaskConical,
  BookOpen, Map, Compass, ScrollText, History, Info,
  ListChecks, Skull, TrendingUp, WandSparkles, Bot, Hammer, MessageCircle,
} from 'lucide-react'

export const navGroups = [
  {
    label: 'Encyclopedias',
    items: [
      { to: '/monsters', label: 'Monsters & Pets', sub: 'Bestiary', icon: Bug },
      { to: '/produce', label: 'Produce', sub: 'Garden & stats', icon: Sprout },
      { to: '/equipment', label: 'Equipment', sub: 'Weapons & armor', icon: Sword },
      { to: '/abilities', label: 'Abilities & Techs', sub: 'Skill trees', icon: Zap },
      { to: '/characters', label: 'Characters', sub: 'Cast of Fa’Diel', icon: Users },
      { to: '/shops', label: 'Shops & Stores', sub: 'Items & prices', icon: Store },
      { to: '/recipes', label: 'Tempering', sub: 'Recipes', icon: FlaskConical },
    ],
  },
  {
    label: 'Walkthrough',
    items: [
      { to: '/guides/get-started', label: 'Get Started', sub: 'Setup', icon: BookOpen },
      { to: '/events', label: 'Events', sub: 'Guide order', icon: ScrollText },
      { to: '/maps', label: 'Maps & Artifacts', sub: 'Land placements', icon: Map },
      { to: '/guides/speed-run', label: 'Speed Run', sub: 'Route', icon: Compass },
    ],
  },
  {
    label: 'The World',
    items: [
      { to: '/history', label: 'World History', sub: 'Lore of Fa’Diel', icon: History },
      { to: '/extras', label: 'Extras & Credits', sub: 'About this wiki', icon: Info },
    ],
  },
  {
    label: 'Community Compendium',
    items: [
      { to: '/checklist', label: 'Collector’s Checklist', sub: 'Gear & drop levels', icon: ListChecks },
      { to: '/bosses', label: 'Boss Compendium', sub: '46 encounters', icon: Skull },
      { to: '/leveling', label: 'Level-Up Guide', sub: 'Stat growth', icon: TrendingUp },
      { to: '/magic', label: 'Magic & Instruments', sub: 'Spells by spirit', icon: WandSparkles },
      { to: '/smithing', label: 'Tempering Workshop', sub: 'Forging mechanics', icon: Hammer },
      { to: '/tempering-chart', label: 'Tempering Chart', sub: 'Energy & cards', icon: FlaskConical },
      { to: '/golems', label: 'Golem Lab', sub: 'Build a companion', icon: Bot },
      { to: '/dudbear', label: 'Dudbear Phrasebook', sub: 'Learn their tongue', icon: MessageCircle },
    ],
  },
]

export const homeLink = { to: '/', label: 'Overview', icon: Home }
