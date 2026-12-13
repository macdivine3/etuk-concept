import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { WHATSAPP } from '@/data/stays'

export function Footer() {
  return (
    <footer className="border-t border-cream/[0.07] bg-night">
      <div className="mx-auto max-w-[1240px] px-5 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-haze">Verified apartments near every Law School campus, and shortlets in Abuja, Lagos and Port Harcourt.</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-ghost mt-5 h-11 text-[15px]">Chat on WhatsApp</a>
          </div>
          <nav aria-label="Stays" className="flex flex-col gap-2.5 text-[15px] text-haze">
            <span className="label text-haze-2">Stays</span>
            <Link to="/stays?mode=law" className="hover:text-cream">Law School apartments</Link>
            <Link to="/stays?mode=short" className="hover:text-cream">Shortlets</Link>
            <Link to="/host" className="hover:text-cream">List your apartment</Link>
          </nav>
          <nav aria-label="Company" className="flex flex-col gap-2.5 text-[15px] text-haze">
            <span className="label text-haze-2">Etuk</span>
            <a href="/#trust" className="hover:text-cream">How we verify</a>
            <a href="/#trust" className="hover:text-cream">Deposit refund policy</a>
            <a href="/#reviews" className="hover:text-cream">Reviews</a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-cream/[0.07] pt-6 text-[13px] text-haze-2 md:flex-row md:justify-between">
          <p>Etuk is an independent housing platform, not affiliated with the Nigerian Law School.</p>
          <p>Design concept for Etuk · sample listings, prices and reviews</p>
        </div>
      </div>
    </footer>
  )
}
