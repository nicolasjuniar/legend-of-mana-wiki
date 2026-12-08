import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './components/pages/Home'
import Monsters from './components/pages/Monsters'
import Produce from './components/pages/Produce'
import Equipment from './components/pages/Equipment'
import Abilities from './components/pages/Abilities'
import Characters from './components/pages/Characters'
import Shops from './components/pages/Shops'
import Recipes from './components/pages/Recipes'
import History from './components/pages/History'
import Events from './components/pages/Events'
import Maps from './components/pages/Maps'
import Guides from './components/pages/Guides'
import Extras from './components/pages/Extras'
import NotFound from './components/pages/NotFound'
import Checklist from './components/pages/Checklist'
import Bosses from './components/pages/Bosses'
import Leveling from './components/pages/Leveling'
import Magic from './components/pages/Magic'
import Smithing from './components/pages/Smithing'
import Golems from './components/pages/Golems'
import Dudbear from './components/pages/Dudbear'
import TemperingChart from './components/pages/TemperingChart'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/monsters" element={<Monsters />} />
        <Route path="/monsters/:slug" element={<Monsters />} />
        <Route path="/produce" element={<Produce />} />
        <Route path="/produce/:slug" element={<Produce />} />
        <Route path="/equipment" element={<Equipment />} />
        <Route path="/equipment/:slug" element={<Equipment />} />
        <Route path="/abilities" element={<Abilities />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/characters/:slug" element={<Characters />} />
        <Route path="/shops" element={<Shops />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/history" element={<History />} />
        <Route path="/events" element={<Events />} />
        <Route path="/events/:slug" element={<Events />} />
        <Route path="/maps" element={<Maps />} />
        <Route path="/maps/:slug" element={<Maps />} />
        <Route path="/guides/:slug" element={<Guides />} />
        <Route path="/extras" element={<Extras />} />
        <Route path="/checklist" element={<Checklist />} />
        <Route path="/bosses" element={<Bosses />} />
        <Route path="/leveling" element={<Leveling />} />
        <Route path="/magic" element={<Magic />} />
        <Route path="/smithing" element={<Smithing />} />
        <Route path="/golems" element={<Golems />} />
        <Route path="/dudbear" element={<Dudbear />} />
        <Route path="/tempering-chart" element={<TemperingChart />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}
