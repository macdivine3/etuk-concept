import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { WHATSAPP } from '@/data/stays'

export function Footer() {
  return (
    <footer className="bg-forest-deep text-paper">
      <div className="mx-auto max-w-[1240px] px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-paper/70">Etuk helps Law School students find safe, checked rooms near their campus. We also have shortlets in Abuja, Lagos and Port Harcourt.</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-light mt-6 h-11 text-[14.5px]">Chat on WhatsApp</a>
          </div>
          <nav aria-label="Rooms" className="flex flex-col gap-2.5 text-[15px] text-paper/70">
            <span className="small-caps text-paper/45">Rooms</span>
            <Link to="/stays?mode=law" className="hover:text-paper">Law School rooms</Link>
            <Link to="/stays?mode=short" className="hover:text-paper">Shortlets</Link>
          </nav>
          <nav aria-label="Etuk" className="flex flex-col gap-2.5 text-[15px] text-paper/70">
            <span className="small-caps text-paper/45">Etuk</span>
            <a href="/#how" className="hover:text-paper">How it works</a>
            <a href="/#trust" className="hover:text-paper">Why trust us</a>
            <a href="/#reviews" className="hover:text-paper">What students say</a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-paper/10 pt-6 text-[13px] text-paper/50 md:flex-row md:justify-between">
          <p>Etuk is an independent housing company. We are not part of the Nigerian Law School.</p>
          <p>Design concept for Etuk · sample rooms, prices and reviews</p>
        </div>
      </div>
    </footer>
  )
}
