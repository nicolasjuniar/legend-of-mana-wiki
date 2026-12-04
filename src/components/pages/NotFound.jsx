import { Link } from 'react-router-dom'
import { Compass, ArrowRight, Home, Map } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="panel relative mx-auto max-w-2xl overflow-hidden px-6 py-20 text-center animate-rise">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-10" style={{ backgroundImage: 'url(/img/chalk.png)', backgroundSize: '360px' }} />
      <div className="relative">
        <Compass size={38} className="mx-auto mb-5 text-gold" strokeWidth={1.2} />
        <p className="heading-kicker mb-3">Off the map</p>
        <h1 className="font-display text-[6rem] font-semibold leading-none text-gradient sm:text-[8rem]">404</h1>
        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-mist/70">
          Even the Mana Tree cannot see this place. You have wandered beyond the edges of Fa’Diel — let's get you back to familiar ground.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary"><Home size={14} /> Return home</Link>
          <Link to="/maps" className="btn btn-ghost"><Map size={14} /> Open the atlas <ArrowRight size={13} /></Link>
        </div>
      </div>
    </div>
  )
}
