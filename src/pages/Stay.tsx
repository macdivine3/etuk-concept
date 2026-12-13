import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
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
  const [shot, setShot] = useState(0)
  useEffect(() => { window.scrollTo(0, 0); setShot(0) }, [id])
  if (!s) {
    return (
      <main><Nav />
        <div className="mx-auto max-w-[560px] px-5 py-24 text-center">
          <p className="display text-[44px]">This room has been taken.</p>
          <p className="mt-2 text-forest-2">It may have been booked already. Have a look at the other rooms.</p>
          <Link to="/stays" className="btn-clay mt-6">See available rooms</Link>
        </div>
      </main>
    )
  }
  const place = placeById(s.place)
  const more = stays.filter((x) => x.mode === s.mode && x.id !== s.id).slice(0, 3)
  const law = s.mode === 'law'
  return (
    <main>
      <Nav />
      <div className="mx-auto max-w-[1240px] px-5 pt-5 lg:px-8">
        <Link to={`/stays?mode=${s.mode}&place=${s.place}`} className="inline-flex min-h-[40px] items-center gap-1.5 text-[14.5px] font-semibold text-forest-2 hover:text-forest"><ArrowLeft size={17} /> {law ? `Rooms near ${place?.name}` : `Shortlets in ${place?.name}`}</Link>
      </div>

      <section className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <div className="relative mt-2 overflow-hidden rounded-[18px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={shot} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <Photo src={s.photos[shot]} alt={`${s.title}, photo ${shot + 1}`} priority className="aspect-[4/3] md:aspect-[21/9]" />
            </motion.div>
          </AnimatePresence>
          <Verified when={s.verified} className="absolute left-4 top-4" />
        </div>
        <div className="mt-3 flex items-center gap-2" role="tablist" aria-label="Photos">
          {s.photos.map((p, k) => (
            <button key={p + k} type="button" role="tab" aria-selected={k === shot} aria-label={`Photo ${k + 1}`} onClick={() => setShot(k)} className={`group flex flex-1 flex-col gap-1.5 md:max-w-[160px]`}>
              <Photo src={p} alt="" className={`aspect-[4/3] w-full rounded-[10px] transition-opacity ${k === shot ? 'ring-2 ring-forest ring-offset-2 ring-offset-cream' : 'opacity-60 group-hover:opacity-100'}`} />
              <span className={`num text-[12.5px] ${k === shot ? 'font-semibold text-forest' : 'text-forest-3'}`}>({k + 1})</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-20 pt-8 lg:grid-cols-[1.5fr_1fr] lg:px-8">
        <div>
          <h1 className="display text-[clamp(44px,8vw,76px)]">{s.title}</h1>
          <p className="mt-2 text-[16px] text-forest-2">{s.type} · {s.area} · <span className="num inline-flex items-center gap-1 text-forest"><Star size={15} className="fill-clay text-clay" />{s.rating}</span> <span className="num">({s.reviews} reviews)</span></p>

          <h2 className="display mt-10 text-[30px]">The important things</h2>
          <p className="mt-1 text-[15px] text-forest-2">Checked by our agent on {s.verified.replace('Visited ', '')}.</p>
          <div className="mt-4"><Essentials s={s} /></div>

          <h2 className="display mt-10 text-[30px]">What you get</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {[`${s.beds} bedroom${s.beds > 1 ? 's' : ''}`, `${s.baths} bathroom${s.baths > 1 ? 's' : ''}`, ...s.perks].map((p) => (
              <li key={p} className="flex items-center gap-2 text-[16px]"><Check size={17} className="text-clay" /> {p}</li>
            ))}
          </ul>

          <h2 className="display mt-10 text-[30px]">What a student said</h2>
          <figure className="card mt-4 p-6">
            <blockquote className="display text-[22px] leading-[1.3]">“{reviews[0].text}”</blockquote>
            <figcaption className="mt-3 text-[14px] text-forest-2">{reviews[0].name} · {reviews[0].role} · sample review</figcaption>
          </figure>
        </div>

        <aside className="lg:sticky lg:top-[92px] lg:self-start">
          <div className="card p-6">
            <p><span className="num text-[34px] font-bold tracking-tight">{naira(s.price)}</span> <span className="text-forest-2">{per(s)}</span></p>
            {s.deposit > 0 && <p className="mt-1 text-[15px] text-forest-2">Hold it today with a <span className="num font-semibold text-forest">{naira(s.deposit)}</span> deposit. Pay the rest when you move in.</p>}
            <p className="mt-4 inline-flex items-center rounded-full bg-clay/10 px-3 py-1 text-[13.5px] font-semibold text-clay">Only {s.left} left {law ? 'for this session' : 'this week'}</p>
            <Link to={`/book/${s.id}`} className="btn-clay mt-5 w-full">{law ? 'Reserve this room' : 'Book your stay'}</Link>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-line h-11 px-3 text-[14.5px]"><MessageCircle size={16} /> Ask a question</a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-line h-11 px-3 text-[14.5px]"><Video size={16} /> Video tour</a>
            </div>
            <p className="mt-5 flex gap-2 text-[13.5px] leading-snug text-forest-2"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-clay" /> If the room is not what we showed you, tell us within 48 hours of moving in and get your deposit back.</p>
          </div>
        </aside>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-24 lg:px-8">
        <h2 className="display text-[clamp(34px,6vw,52px)]">Other rooms you may like</h2>
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((x) => <StayCard key={x.id} s={x} />)}
        </div>
      </section>
      <Footer />
    </main>
  )
}
