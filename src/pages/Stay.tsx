import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star, Check, MessageCircle, Video, ShieldCheck } from 'lucide-react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Photo } from '@/components/Photo'
import { Verified } from '@/components/Verified'
import { Essentials } from '@/components/Essentials'
import { StayCard } from '@/components/StayCard'
import { stayById, stays, naira, per, placeById, reviews, WHATSAPP } from '@/data/stays'

export default function Stay() {
  const { id = '' } = useParams()
  const s = stayById(id)
  useEffect(() => window.scrollTo(0, 0), [id])
  if (!s) {
    return (
      <main><Nav />
        <div className="mx-auto max-w-[560px] px-5 py-24 text-center">
          <p className="display text-[40px]">This window is dark.</p>
          <p className="mt-2 text-haze">That apartment isn’t listed any more. It may have been booked.</p>
          <Link to="/stays" className="btn-lamp mt-6">See available apartments</Link>
        </div>
      </main>
    )
  }
  const place = placeById(s.place)
  const more = stays.filter((x) => x.mode === s.mode && x.id !== s.id).slice(0, 3)
  return (
    <main>
      <Nav />
      <div className="mx-auto max-w-[1240px] px-5 pt-4 lg:px-8">
        <Link to={`/stays?mode=${s.mode}&place=${s.place}`} className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-haze hover:text-cream"><ArrowLeft size={17} /> {s.mode === 'law' ? `Near ${place?.name}` : `Shortlets in ${place?.name}`}</Link>
      </div>
      {/* gallery: swipe on phones, grid on desktop */}
      <div className="no-scrollbar mx-auto mt-4 flex max-w-[1240px] snap-x snap-mandatory gap-2 overflow-x-auto px-5 md:grid md:grid-cols-4 md:grid-rows-2 md:gap-2 lg:px-8">
        {s.photos.map((p, i) => (
          <Photo key={p + i} src={p} alt={`${s.title}, photo ${i + 1}`} priority={i === 0} className={`aspect-[4/3] w-[86vw] shrink-0 snap-center rounded-[20px] md:w-auto ${i === 0 ? 'md:col-span-2 md:row-span-2 md:aspect-auto' : i === 3 ? 'md:col-span-1' : ''}`} />
        ))}
      </div>

      <section className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-20 pt-6 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <div>
          <Verified when={s.verified} className="!bg-lamp/10" />
          <h1 className="display mt-3 text-[clamp(34px,7vw,56px)] leading-[1.04]">{s.title}</h1>
          <p className="mt-2 text-[16px] text-haze">{s.type} · {s.area} · <span className="num inline-flex items-center gap-1 text-cream"><Star size={15} className="fill-lamp text-lamp" />{s.rating}</span> <span className="num">({s.reviews} reviews)</span></p>

          <h2 className="mt-9 text-[19px] font-semibold">The essentials</h2>
          <div className="mt-3"><Essentials s={s} /></div>

          <h2 className="mt-9 text-[19px] font-semibold">In the apartment</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {[`${s.beds} bedroom${s.beds > 1 ? 's' : ''}`, `${s.baths} bathroom${s.baths > 1 ? 's' : ''}`, ...s.perks].map((p) => (
              <li key={p} className="flex items-center gap-2 text-[15.5px]"><Check size={17} className="text-lamp" /> {p}</li>
            ))}
          </ul>

          <h2 className="mt-9 text-[19px] font-semibold">What a student said</h2>
          <figure className="card mt-3 p-5">
            <blockquote className="text-[16px] leading-relaxed">“{reviews[0].text}”</blockquote>
            <figcaption className="mt-3 text-[14px] text-haze">{reviews[0].name} · {reviews[0].role} · sample review</figcaption>
          </figure>
        </div>

        <aside className="lg:sticky lg:top-[84px] lg:self-start">
          <div className="card p-5">
            <p><span className="num display text-[34px]">{naira(s.price)}</span> <span className="text-haze">{per(s)}</span></p>
            {s.deposit > 0 && <p className="mt-1 text-[15px] text-haze">Reserve today with <span className="num font-semibold text-cream">{naira(s.deposit)}</span> deposit</p>}
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-lamp/10 px-3 py-1 text-[13.5px] font-semibold text-lamp-glow">Only {s.left} left {s.mode === 'law' ? 'for this session' : 'this week'}</p>
            <Link to={`/book/${s.id}`} className="btn-lamp mt-5 w-full">{s.mode === 'law' ? 'Reserve this apartment' : 'Book your stay'}</Link>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-ghost h-11 px-3 text-[14.5px]"><MessageCircle size={16} /> Ask</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-ghost h-11 px-3 text-[14.5px]"><Video size={16} /> Video tour</a>
            </div>
            <p className="mt-4 flex gap-2 text-[13.5px] leading-snug text-haze"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-lamp" /> Deposit refunded in full if the apartment isn’t as shown, within 48 hours of move-in.</p>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-24 lg:px-8">
        <h2 className="display text-[clamp(28px,5vw,40px)]">More with the lights on</h2>
        <div className="mt-6 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((x) => <StayCard key={x.id} s={x} />)}
        </div>
      </section>
      <Footer />
    </main>
  )
}
