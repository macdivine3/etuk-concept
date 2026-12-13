import { Link, NavLink } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { Logo } from './Logo'
import { WHATSAPP } from '@/data/stays'

export function Nav({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={`${overlay ? 'absolute inset-x-0 top-0' : 'sticky top-0 border-b border-cream/[0.06] bg-night/85 backdrop-blur-md'} z-40`}>
      <div className="mx-auto flex h-[60px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
        <Link to="/" aria-label="Etuk home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium text-haze md:flex">
          <NavLink to="/stays?mode=law" className="hover:text-cream">Law School</NavLink>
          <NavLink to="/stays?mode=short" className="hover:text-cream">Shortlets</NavLink>
          <a href="/#trust" className="hover:text-cream">Why Etuk</a>
          <NavLink to="/host" className="hover:text-cream">List your apartment</NavLink>
        </nav>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-cream/[0.07] px-4 text-[14.5px] font-semibold ring-1 ring-inset ring-cream/15 transition-colors hover:bg-cream/[0.12]">
          <MessageCircle size={17} className="text-lamp" /> <span>Chat</span>
        </a>
      </div>
    </header>
  )
}
