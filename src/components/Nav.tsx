import { Link, NavLink } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { Logo } from './Logo'
import { WHATSAPP } from '@/data/stays'

export function Nav({ overlay = false }: { overlay?: boolean }) {
  const pill = overlay ? 'bg-paper/15 text-paper backdrop-blur-md hover:bg-paper/25' : 'bg-forest/[0.06] text-forest hover:bg-forest/[0.1]'
  return (
    <header className={overlay ? 'absolute inset-x-0 top-0 z-40' : 'sticky top-0 z-40 border-b border-forest/[0.08] bg-cream/90 backdrop-blur-md'}>
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" aria-label="Etuk home"><Logo light={overlay} /></Link>
        <nav aria-label="Main" className="hidden items-center gap-2 md:flex">
          <NavLink to="/stays?mode=law" className={`rounded-full px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors ${pill}`}>Law School rooms</NavLink>
          <NavLink to="/stays?mode=short" className={`rounded-full px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors ${pill}`}>Shortlets</NavLink>
          <a href="/#trust" className={`rounded-full px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.08em] transition-colors ${pill}`}>Why trust us</a>
        </nav>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-paper px-4 text-[14.5px] font-semibold text-forest shadow-[0_2px_10px_rgba(30,58,50,.08)] transition-colors hover:bg-white">
          <MessageCircle size={17} className="text-clay" /> <span className="hidden sm:inline">Chat on</span> WhatsApp
        </a>
      </div>
    </header>
  )
}
