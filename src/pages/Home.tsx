import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, BadgeCheck, Video, ShieldCheck, FileCheck2, Search, MessageCircle } from 'lucide-react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Photo } from '@/components/Photo'
import { Crest } from '@/components/Logo'
import { campuses, cities, reviews, stayById, staysFor, fromPrice, nairaShort, naira, per, WHATSAPP, type Mode } from '@/data/stays'
import { still } from '@/lib/still'

const ease = [0.16, 1, 0.3, 1] as const

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={still ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, ease, delay }} className={className}>
      {children}
    </motion.div>
  )
}

/* 1 · Hero: says plainly what Etuk is, with the search right there */
function Hero() {
  const nav = useNavigate()
  const [mode, setMode] = useState<Mode>('law')
  const list = mode === 'law' ? campuses : cities
  const [place, setPlace] = useState('bwari')
  const go = () => nav(`/stays?mode=${mode}&place=${place}`)
  return (
    <section className="relative flex min-h-[100svh] flex-col">
      <Photo src="/images/hero-compound.jpg" alt="A calm apartment building in a gated compound at sunset" priority className="!absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(22,48,42,.55)_0%,rgba(22,48,42,.25)_35%,rgba(22,48,42,.7)_100%)]" />
      <Nav overlay />
      <div className="relative mx-auto flex w-full max-w-[1240px] flex-1 flex-col items-center justify-center px-5 pb-10 pt-24 text-center text-paper lg:px-8">
        <motion.div initial={still ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }} className="flex flex-col items-center">
          <Crest size={44} light />
          <h1 className="display mt-5 text-[clamp(46px,12.5vw,112px)] leading-[0.95]">Find a room near<br />Law School.</h1>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-paper/90 [text-wrap:balance] lg:text-[19px]">
            Etuk helps Law School students find safe, checked apartments close to their campus. See the room, pay a deposit online, move in.
          </p>
        </motion.div>

        <motion.div initial={still ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.15 }} className="mt-8 w-full max-w-[720px] rounded-[28px] bg-paper p-2 text-left text-forest shadow-[0_24px_60px_-20px_rgba(0,0,0,.45)]">
          <div className="flex gap-1 p-1" role="radiogroup" aria-label="What do you need">
            {(['law', 'short'] as Mode[]).map((m) => (
              <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => { setMode(m); setPlace(m === 'law' ? 'bwari' : 'abuja') }} className={`h-9 rounded-full px-4 text-[14px] font-semibold transition-colors ${mode === m ? 'bg-forest text-paper' : 'text-forest-2 hover:text-forest'}`}>
                {m === 'law' ? 'Law School rooms' : 'Shortlets'}
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-2 p-1 sm:flex-row">
            <label className="flex flex-1 flex-col rounded-[20px] px-4 py-2 ring-1 ring-inset ring-forest/10 focus-within:ring-2 focus-within:ring-clay">
              <span className="text-[12px] font-semibold text-forest-2">{mode === 'law' ? 'Which campus?' : 'Which city?'}</span>
              <select value={place} onChange={(e) => setPlace(e.target.value)} className="-ml-1 h-8 bg-transparent text-[17px] font-semibold outline-none">
                {list.map((p) => <option key={p.id} value={p.id}>{p.name} · {p.region}</option>)}
              </select>
            </label>
            <button id="hero-cta" type="button" onClick={go} className="btn-clay h-[60px] rounded-[20px] px-7 text-[16px]"><Search size={18} /> Find a room</button>
          </div>
        </motion.div>
        <p className="mt-4 text-[13.5px] text-paper/75">Every room is visited by an Etuk agent before it’s listed.</p>
      </div>
    </section>
  )
}

/* 2 · What we do, in one line */
function Intro() {
  return (
    <section className="mx-auto max-w-[900px] px-5 py-24 text-center lg:py-32">
      <Reveal>
        <h2 className="display text-[clamp(40px,8vw,76px)]">We check the room,<br />so you don’t have to travel.</h2>
        <p className="mx-auto mt-6 max-w-[56ch] text-[17px] leading-relaxed text-forest-2">
          Getting into Law School is hard enough. Finding a room in a city you don’t know shouldn’t be. Etuk lists apartments near four Law School campuses. We visit every one, tell you the truth about light, water and security, and hold it for you with a small deposit.
        </p>
      </Reveal>
    </section>
  )
}

/* 3 · Campus fan carousel */
function Campuses() {
  const [i, setI] = useState(0)
  const go = (n: number) => setI(Math.max(0, Math.min(campuses.length - 1, n)))
  return (
    <section className="overflow-hidden pb-24">
      <Reveal className="px-5 text-center">
        <h2 className="display text-[clamp(38px,7.5vw,68px)]">Pick your campus</h2>
        <p className="mt-2 text-[16px] text-forest-2">See the rooms near where you’ll study.</p>
        <div className="no-scrollbar mx-auto mt-6 flex max-w-max gap-1.5 overflow-x-auto" role="tablist" aria-label="Campus">
          {campuses.map((c, k) => (
            <button key={c.id} type="button" role="tab" aria-selected={k === i} onClick={() => go(k)} className={`chip ${k === i ? 'chip-on' : 'chip-off'}`}>{c.name}</button>
          ))}
        </div>
      </Reveal>

      <motion.div
        className="relative mx-auto mt-10 h-[470px] max-w-[1240px] touch-pan-y sm:h-[500px]"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={(_, info) => (info.offset.x < -50 ? go(i + 1) : info.offset.x > 50 ? go(i - 1) : null)}
      >
        {campuses.map((c, k) => {
          const off = k - i
          const a = Math.abs(off)
          const n = staysFor(c.id).length
          return (
            <motion.article
              key={c.id}
              className="absolute left-1/2 top-0 w-[min(76vw,340px)] rounded-[8px] bg-paper p-3 shadow-[0_18px_40px_-18px_rgba(30,58,50,.35)]"
              style={{ zIndex: 10 - a, translateX: '-50%' }}
              initial={false}
              animate={{ x: `${off * 82}%`, y: a * 30, rotate: off * 9, scale: 1 - a * 0.05, opacity: a > 2 ? 0 : 1 - a * 0.12 }}
              transition={{ type: 'spring', stiffness: 220, damping: 30 }}
              onClick={() => off !== 0 && go(k)}
              aria-hidden={off !== 0}
            >
              <div className="relative overflow-hidden rounded-[4px]">
                <Photo src={c.photo} alt={`${c.name}, ${c.region}`} className="aspect-[4/3]" />
                <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[12px] font-semibold">{c.region}</span>
              </div>
              <div className="px-2 pb-2 pt-4">
                <h3 className="display text-[34px]">{c.name}</h3>
                <p className="mt-1 text-[14.5px] leading-relaxed text-forest-2">{c.blurb}</p>
                <div className="mt-4 flex items-center justify-between border-t border-forest/10 pt-3">
                  <span className="text-[13.5px] text-forest-2"><span className="num font-semibold text-forest">{n} rooms</span> · from <span className="num font-semibold text-forest">{nairaShort(fromPrice(c.id))}</span></span>
                  {off === 0 && <Link to={`/stays?mode=law&place=${c.id}`} className="inline-flex items-center gap-1 text-[14px] font-semibold text-clay hover:text-clay-dark">See rooms <ArrowRight size={16} /></Link>}
                </div>
              </div>
            </motion.article>
          )
        })}
      </motion.div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous campus" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-inset ring-forest/25 transition-opacity disabled:opacity-30"><ArrowLeft size={18} /></button>
        <span className="num text-[13px] text-forest-2">0{i + 1}</span>
        <span className="h-px w-16 bg-forest/20"><span className="block h-px bg-forest transition-all" style={{ width: `${((i + 1) / campuses.length) * 100}%` }} /></span>
        <span className="num text-[13px] text-forest-2">0{campuses.length}</span>
        <button type="button" onClick={() => go(i + 1)} disabled={i === campuses.length - 1} aria-label="Next campus" className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-inset ring-forest/25 transition-opacity disabled:opacity-30"><ArrowRight size={18} /></button>
      </div>
    </section>
  )
}

/* 4 · Mood band */
function Mood() {
  return (
    <section className="relative h-[72svh] min-h-[440px]">
      <Photo src="/images/mood-student.jpg" alt="A law student reading by a bright window" className="!absolute inset-0" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(22,48,42,.75),rgba(22,48,42,.15)_70%)]" />
      <div className="relative mx-auto flex h-full max-w-[1240px] items-end px-5 pb-14 lg:items-center lg:px-8 lg:pb-0">
        <Reveal className="max-w-[560px] text-paper">
          <h2 className="display text-[clamp(40px,7.5vw,72px)]">A quiet room.<br />Light at night.<br />Close to class.</h2>
          <p className="mt-4 text-[17px] text-paper/85">That’s all you need to pass. Every listing tells you how it gets power: solar, inverter or generator.</p>
        </Reveal>
      </div>
    </section>
  )
}

/* 5 · How it works: stacked card deck */
const steps = [
  { t: 'Pick your campus', d: 'Choose Bwari, Lagos, Agbani or Kano, and see the rooms near it.', bg: 'bg-paper', fg: 'text-forest' },
  { t: 'See the room on video', d: 'Ask for a live video call. An Etuk agent walks you through the room and the compound.', bg: 'bg-sand', fg: 'text-forest' },
  { t: 'Pay a small deposit', d: 'Hold the room online with a deposit. Your receipt comes to WhatsApp straight away.', bg: 'bg-clay', fg: 'text-paper' },
  { t: 'Move in', d: 'Pay the rest when you arrive. The caretaker meets you with your keys.', bg: 'bg-forest', fg: 'text-paper' },
]
function How() {
  const [order, setOrder] = useState([0, 1, 2, 3])
  const next = () => setOrder((o) => [...o.slice(1), o[0]])
  const top = order[0]
  return (
    <section id="how" className="scroll-mt-20 px-5 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="display text-[clamp(40px,8vw,76px)]">How it works</h2>
          <p className="mt-4 max-w-[42ch] text-[17px] leading-relaxed text-forest-2">Four simple steps, from your phone to your new room. Tap the cards to go through them.</p>
          <ol className="mt-8 space-y-2">
            {steps.map((s, k) => (
              <li key={s.t}>
                <button type="button" onClick={() => setOrder([k, ...[0, 1, 2, 3].filter((x) => x !== k)])} className={`flex min-h-[40px] items-center gap-3 text-left text-[16px] transition-colors ${top === k ? 'font-semibold text-forest' : 'text-forest-3 hover:text-forest-2'}`}>
                  <span className="num w-6 text-[13px]">0{k + 1}</span> {s.t}
                </button>
              </li>
            ))}
          </ol>
        </Reveal>
        <div className="relative mx-auto h-[380px] w-[270px] sm:h-[400px] sm:w-[290px]">
          {steps.map((s, k) => {
            const pos = order.indexOf(k)
            return (
              <motion.button
                key={s.t}
                type="button"
                onClick={next}
                aria-label={pos === 0 ? `Step ${k + 1}: ${s.t}. Show next step` : undefined}
                tabIndex={pos === 0 ? 0 : -1}
                className={`absolute inset-0 flex flex-col rounded-[14px] p-6 text-left shadow-[0_20px_40px_-20px_rgba(30,58,50,.45)] ring-1 ring-inset ring-forest/10 ${s.bg} ${s.fg}`}
                style={{ zIndex: 10 - pos }}
                initial={false}
                animate={{ rotate: [6, -3, -10, -16][pos], x: [0, -16, -30, -42][pos], y: [0, -6, -10, -12][pos] }}
                transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              >
                <span className="num display self-end text-[22px] opacity-60">0{k + 1}</span>
                <span className="display mt-auto text-[34px] leading-[1]">{s.t}</span>
                <span className="mt-3 text-[15px] leading-relaxed opacity-85">{s.d}</span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* 6 · Featured rooms: numbered photo switcher */
const featured = ['sunrise-court', 'adeola-studio', 'green-lodge'].map((id) => stayById(id)!)
function Featured() {
  const [i, setI] = useState(0)
  const s = featured[i]
  return (
    <section className="bg-forest text-paper">
      <div className="mx-auto max-w-[1240px] px-5 py-20 lg:px-8 lg:py-28">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[15px] font-semibold text-paper/75">Rooms students love</h2>
          <div className="flex gap-1" role="tablist" aria-label="Featured rooms">
            {featured.map((f, k) => (
              <button key={f.id} type="button" role="tab" aria-selected={k === i} aria-label={f.title} onClick={() => setI(k)} className={`num h-11 w-11 rounded-full text-[14px] transition-colors ${k === i ? 'bg-paper text-forest' : 'text-paper/70 hover:text-paper'}`}>({k + 1})</button>
            ))}
          </div>
        </div>
        <div className="relative mt-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} className="grid grid-cols-[0.7fr_2fr_0.7fr] items-center gap-3 lg:gap-5">
              <Photo src={s.photos[1]} alt={`${s.title}, inside`} className="aspect-[3/4] rounded-[10px]" />
              <Photo src={s.photos[0]} alt={`${s.title}, ${s.type}`} className="aspect-[4/3] rounded-[10px]" />
              <Photo src={s.photos[2]} alt={`${s.title}, another view`} className="aspect-[3/4] rounded-[10px]" />
            </motion.div>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h3 key={s.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease }} className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[clamp(40px,9vw,108px)] uppercase leading-[0.9] [text-shadow:0_4px_30px_rgba(0,0,0,.4)]">
              {s.title}
            </motion.h3>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <p className="max-w-[48ch] text-[16px] text-paper/80">{s.type} in {s.area}. {s.power}, {s.walk ? `${s.walk} minutes’ walk` : `${s.drive} minutes’ drive`} to campus. <span className="num font-semibold text-paper">{naira(s.price)}</span> {per(s)}.</p>
          <Link to={`/stay/${s.id}`} className="btn-light shrink-0">See this room <ArrowRight size={18} /></Link>
        </div>
      </div>
    </section>
  )
}

/* 7 · Trust: frosted panels over a room */
function Trust() {
  const items = [
    { icon: BadgeCheck, t: 'We visit every room', d: 'An Etuk agent checks each apartment in person. You can see the date of the last visit.' },
    { icon: Video, t: 'See it on video first', d: 'Parents and students far away can see the room on a live video call before paying.' },
    { icon: ShieldCheck, t: 'Your deposit is safe', d: 'If the room is not what we showed you, tell us within 48 hours of moving in and get all your money back.' },
    { icon: FileCheck2, t: 'A real, registered company', d: 'Registered with CAC, with an office you can visit. You get a receipt for every payment.' },
  ]
  return (
    <section id="trust" className="relative scroll-mt-20">
      <Photo src="/images/trust-room.jpg" alt="A calm, clean apartment living room" className="!absolute inset-0" />
      <div className="absolute inset-0 bg-forest/60" />
      <div className="relative mx-auto max-w-[1240px] px-5 py-24 lg:px-8 lg:py-32">
        <Reveal className="max-w-[640px] text-paper">
          <h2 className="display text-[clamp(40px,8vw,76px)]">Why you can trust us</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-paper/90">Etuk is an independent housing company. We are not part of the Nigerian Law School. Our job is simple: make sure you get a good, safe room near it.</p>
        </Reveal>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: I, t, d }, k) => (
            <Reveal key={t} delay={k * 0.06}>
              <div className="h-full rounded-[16px] bg-forest-deep/40 p-6 text-paper ring-1 ring-inset ring-paper/20 backdrop-blur-md">
                <I size={24} />
                <h3 className="display mt-5 text-[27px] leading-[1.05]">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-paper/85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* 8 · Reviews */
function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
      <Reveal className="text-center">
        <h2 className="display text-[clamp(40px,8vw,76px)]">What students say</h2>
        <p className="mt-2 text-[14px] text-forest-3">Sample reviews for this concept</p>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {reviews.map((r, k) => (
          <Reveal key={r.name} delay={k * 0.08}>
            <figure className="card flex h-full flex-col p-7">
              <blockquote className="display text-[23px] leading-[1.25]">“{r.text}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-7">
                <Photo src={r.photo} alt={r.name} className="h-12 w-12 rounded-full" />
                <span><span className="block text-[15px] font-semibold">{r.name}</span><span className="block text-[13.5px] text-forest-2">{r.role}</span></span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* 9 · Shortlets */
function Shortlets() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-24 lg:px-8 lg:pb-32">
      <Reveal>
        <h2 className="display text-[clamp(36px,7vw,64px)]">Not a student? Book a shortlet.</h2>
        <p className="mt-3 max-w-[50ch] text-[16.5px] text-forest-2">Clean, checked apartments by the night for work trips, weekends and visiting family.</p>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {cities.map((c, k) => {
          const s = staysFor(c.id)[0]
          return (
            <Reveal key={c.id} delay={k * 0.06}>
              <Link to={`/stays?mode=short&place=${c.id}`} className="group relative block overflow-hidden rounded-[18px]">
                <Photo src={c.photo} alt={`Shortlet in ${c.name}`} className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.04] md:aspect-[3/4]" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-paper">
                  <p className="display text-[34px]">{c.name}</p>
                  <p className="text-[14px] text-paper/80">{c.region} · from <span className="num">{s ? naira(s.price) : ''}</span> a night</p>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

/* 10 · Closing band */
function Closing() {
  const words = [...campuses.map((c) => c.name), ...campuses.map((c) => c.name)]
  return (
    <section className="overflow-hidden bg-forest text-paper">
      <div className="mx-auto max-w-[1000px] px-5 py-24 text-center lg:py-32">
        <Reveal>
          <h2 className="display text-[clamp(40px,8vw,80px)]">The new session starts soon.<br />Good rooms go first.</h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-[17px] text-paper/80">Book your room today, or send us a message. We reply on WhatsApp.</p>
          <div className="mt-8 flex flex-col justify-center gap-2 sm:flex-row">
            <Link to="/stays?mode=law" className="btn-clay">Find your room <ArrowRight size={18} /></Link>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="btn-line-light"><MessageCircle size={18} /> Chat on WhatsApp</a>
          </div>
        </Reveal>
      </div>
      <div className="border-t border-paper/10 py-6" aria-hidden="true">
        <div className="ticker flex w-max gap-10 whitespace-nowrap">
          {[...words, ...words].map((w, k) => <span key={k} className="display text-[44px] text-paper/25">{w} <span className="text-clay">·</span></span>)}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <Campuses />
      <Mood />
      <How />
      <Featured />
      <Trust />
      <Reviews />
      <Shortlets />
      <Closing />
      <Footer />
    </main>
  )
}
