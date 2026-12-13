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
        <div className="relative overflow-hidden rounded-[18px]">
          <Photo src={s.photos[0]} alt={`${s.title}, ${s.type} in ${s.area}`} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.03]" />
          <Verified className="absolute left-3 top-3" />
          {s.left <= 2 && <span className="absolute right-3 top-3 rounded-full bg-clay px-2.5 py-1 text-[12px] font-bold text-paper">{s.left} left</span>}
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="display truncate text-[26px]">{s.title}</h3>
            <p className="mt-0.5 text-[14px] text-forest-2">{s.type} · {s.area}</p>
          </div>
          <span className="num mt-1 inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold"><Star size={14} className="fill-clay text-clay" />{s.rating}</span>
        </div>
        <div className="mt-2"><Essentials s={s} compact /></div>
        <p className="mt-2 text-[15px]"><span className="num font-bold">{naira(s.price)}</span> <span className="text-forest-2">{per(s)}</span></p>
      </article>
    </Link>
  )
}
