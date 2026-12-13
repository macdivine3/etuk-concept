import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { type Stay, naira, per } from '@/data/stays'
import { Photo } from './Photo'
import { Verified } from './Verified'
import { Essentials } from './Essentials'

export function StayCard({ s, className = '' }: { s: Stay; className?: string }) {
  return (
    <Link to={`/stay/${s.id}`} className={`group block ${className}`}>
      <article>
        <div className="relative">
          <Photo src={s.photos[0]} alt={`${s.title}, ${s.type}`} className="aspect-[4/3] rounded-[20px] transition-transform duration-300 group-hover:scale-[1.015]" />
          <Verified className="absolute left-3 top-3" />
          {s.left <= 2 && <span className="absolute right-3 top-3 rounded-full bg-lamp px-2.5 py-1 text-[12px] font-bold text-night">{s.left} left</span>}
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[17px] font-semibold">{s.title}</h3>
            <p className="mt-0.5 text-[14px] text-haze">{s.type} · {s.area}</p>
          </div>
          <span className="num inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold"><Star size={14} className="fill-lamp text-lamp" />{s.rating}</span>
        </div>
        <div className="mt-2"><Essentials s={s} compact /></div>
        <p className="mt-2 text-[15px]"><span className="num font-bold">{naira(s.price)}</span> <span className="text-haze">{per(s)}</span></p>
      </article>
    </Link>
  )
}
