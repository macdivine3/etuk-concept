import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, animate, motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Video, ShieldCheck, FileCheck2, MousePointerClick } from 'lucide-react'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { Skyline, WINDOW_COUNT } from '@/components/Skyline'
import { StaySheet } from '@/components/StaySheet'
import { StayCard } from '@/components/StayCard'
import { ModeSwitch } from '@/components/ModeSwitch'
import { Photo } from '@/components/Photo'
import { campuses, cities, reviews, stays, staysFor, type Mode, type Stay } from '@/data/stays'
import { still } from '@/lib/still'

const ease = [0.16, 1, 0.3, 1] as const

function useWide() {
  const q = '(min-width: 1024px)'
  const [wide, setWide] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const prev = useRef(still ? value : 0)
  useEffect(() => {
    const from = prev.current
    prev.current = value
    if (still) {
      if (ref.current) ref.current.textContent = String(value)
      return
    }
    const c = animate(from, value, { duration: 1.1, ease, onUpdate: (v) => ref.current && (ref.current.textContent = String(Math.round(v))) })
    return () => c.stop()
  }, [value])
  return <span ref={ref} className="num">{still ? value : 0}</span>
}

function Hero() {
  const [mode, setMode] = useState<Mode>('law')
  const list = mode === 'law' ? campuses : cities
  const [placeId, setPlaceId] = useState('bwari')
  const place = list.find((p) => p.id === placeId) ?? list[0]
  const [open, setOpen] = useState<Stay | null>(null)
  const wide = useWide()
  const near = staysFor(place.id)
  const lit = Math.min(WINDOW_COUNT - 4, Math.round(8 + (place.count / 242) * 26))

  const switchMode = (m: Mode) => {
    setMode(m)
    setPlaceId(m === 'law' ? 'bwari' : 'lekki')
  }

  return (
    <section className="relative overflow-hidden">
      <Nav overlay />
      <div className="mx-auto grid h-[100svh] max-h-[960px] min-h-[640px] max-w-[1240px] grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] lg:h-auto lg:max-h-none lg:min-h-[100svh] px-5 pb-5 pt-[72px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[1fr] lg:items-center lg:gap-12 lg:px-8 lg:pb-10">
        {/* copy */}
        <div className="lg:row-start-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.h1
              key={mode}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
              className="display text-[clamp(30px,8.6vw,40px)] leading-[1.05] lg:text-[clamp(52px,5.2vw,76px)]"
            >
              {mode === 'law' ? <>Your room near campus, <em className="not-italic text-lamp">lights on.</em></> : <>Your stay in the city, <em className="not-italic text-lamp">lights on.</em></>}
            </motion.h1>
          </AnimatePresence>
          <p className="mt-3 hidden max-w-[44ch] text-[17px] leading-relaxed text-haze lg:block">
            Every apartment on Etuk is visited by a person before it's listed. Pick a {mode === 'law' ? 'campus' : 'city'} and watch what's free tonight light up.
          </p>
          <ModeSwitch mode={mode} onChange={switchMode} className="mt-4 lg:mt-7" />

          {/* desktop panel */}
          <div className="hidden lg:block">
            <Panel list={list} placeId={place.id} setPlaceId={setPlaceId} place={place} mode={mode} />
          </div>
        </div>

        {/* building */}
        <div className="relative -mx-5 min-h-0 lg:mx-0 lg:row-start-1 lg:h-[min(640px,80svh)] lg:[mask-image:radial-gradient(ellipse_75%_80%_at_50%_55%,#000_60%,transparent_100%)]">
          <Skyline lit={lit} seed={place.id} hotspots={Math.min(3, Math.max(1, near.length))} onPick={(i) => setOpen(near[i % near.length] ?? stays[0])} className="h-full w-full" fit={wide ? 'meet' : 'slice'} />
          <p className="pointer-events-none absolute left-5 top-3 inline-flex items-center gap-1.5 rounded-full bg-night/70 px-3 py-1.5 text-[12.5px] font-medium text-haze backdrop-blur lg:left-4">
            <MousePointerClick size={14} className="text-lamp" /> Tap a glowing window
          </p>
        </div>

        {/* mobile panel */}
        <div className="lg:hidden">
          <Panel list={list} placeId={place.id} setPlaceId={setPlaceId} place={place} mode={mode} />
        </div>
      </div>
      <StaySheet s={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function Panel({ list, placeId, setPlaceId, place, mode }: { list: typeof campuses; placeId: string; setPlaceId: (s: string) => void; place: (typeof campuses)[number]; mode: Mode }) {
  return (
    <div className="mt-3 lg:mt-8">
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0" role="radiogroup" aria-label={mode === 'law' ? 'Campus' : 'City'}>
        {list.map((p) => (
          <button key={p.id} type="button" role="radio" aria-checked={p.id === placeId} onClick={() => setPlaceId(p.id)} className={`chip ${p.id === placeId ? 'bg-lamp text-night' : 'bg-night-3 text-cream ring-1 ring-inset ring-cream/10 hover:bg-night-4'}`}>
            {p.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[16px] text-haze">
        <span className="display text-[30px] text-cream"><Count value={place.count} /></span>{' '}
        verified apartments {mode === 'law' ? 'near' : 'in'} <span className="font-semibold text-cream">{place.name}</span>
        <span className="ml-2 rounded-full bg-cream/[0.07] px-2 py-0.5 align-middle text-[11px] font-semibold uppercase tracking-wider text-haze-2">Sample</span>
      </p>
      <Link id="hero-cta" to={`/stays?mode=${mode}&place=${place.id}`} className="btn-lamp mt-4 w-full lg:w-auto">
        See apartments {mode === 'law' ? 'near' : 'in'} {place.name} <ArrowRight size={19} />
      </Link>
    </div>
  )
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div initial={still ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease, delay }} className={className}>
      {children}
    </motion.div>
  )
}

function How() {
  const steps = [
    { t: 'Pick your campus', d: 'Every Law School campus, plus shortlets in Abuja, Lagos and Port Harcourt. Filter by price, power and walking time.' },
    { t: 'See it, really', d: 'Each apartment is visited by an Etuk agent. Real photos, a dated check, and a live video tour on request.' },
    { t: 'Pay a deposit, get keys', d: 'Reserve with a deposit online. Your receipt arrives instantly, and the caretaker meets you on move-in day.' },
  ]
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-20 lg:px-8 lg:py-28">
      <Reveal><h2 className="display max-w-[16ch] text-[clamp(34px,7vw,60px)] leading-[1.04]">From far away to your own door in three steps.</h2></Reveal>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.08}>
            <li className="card h-full p-6">
              <div className="flex gap-1.5" aria-hidden="true">
                {[0, 1, 2].map((j) => <span key={j} className={`h-4 w-4 rounded-[4px] ${j <= i ? 'bg-lamp shadow-[0_0_14px_rgba(255,181,71,.6)]' : 'bg-night-4'}`} />)}
              </div>
              <h3 className="display mt-6 text-[26px]">{s.t}</h3>
              <p className="mt-2 text-[15.5px] leading-relaxed text-haze">{s.d}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}

function Featured() {
  const list = staysFor('bwari').concat(stays.filter((s) => s.place === 'lagos' || s.place === 'agbani'))
  return (
    <section className="py-4">
      <div className="mx-auto flex max-w-[1240px] items-end justify-between gap-4 px-5 lg:px-8">
        <h2 className="display text-[clamp(30px,6vw,48px)] leading-tight">Lit up near campus</h2>
        <Link to="/stays?mode=law" className="mb-2 hidden items-center gap-1 text-[15px] font-semibold text-lamp hover:text-lamp-glow sm:inline-flex">See all <ArrowRight size={17} /></Link>
      </div>
      <div className="no-scrollbar mx-auto mt-6 flex max-w-[1240px] snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:px-8">
        {list.map((s) => <StayCard key={s.id} s={s} className="w-[78vw] max-w-[320px] shrink-0 snap-start" />)}
      </div>
    </section>
  )
}

function Trust() {
  const items = [
    { icon: BadgeCheck, t: 'Visited in person', d: 'An Etuk agent checks every apartment, and each listing shows the date it was last visited.' },
    { icon: Video, t: 'Live video tours', d: 'Parents and students far away can walk through the room on a video call before paying.' },
    { icon: ShieldCheck, t: 'Deposit protected', d: 'If the apartment isn’t what you were shown, tell us within 48 hours of move-in for a full refund.' },
    { icon: FileCheck2, t: 'Registered business', d: 'A CAC-registered company with an office you can visit. Receipts for every payment.' },
  ]
  return (
    <section id="trust" className="mx-auto max-w-[1240px] scroll-mt-20 px-5 py-20 lg:px-8 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <Reveal>
          <h2 className="display text-[clamp(34px,7vw,60px)] leading-[1.04]">Why students and parents trust Etuk.</h2>
          <div className="mt-8 rounded-[22px] bg-lamp/[0.08] p-6 ring-1 ring-inset ring-lamp/25">
            <p className="display text-[22px] leading-snug">“We’re an independent housing platform, not part of the Nigerian Law School. We just make sure you have a good room near it.”</p>
            <p className="mt-3 text-[14px] text-haze">Our promise, in plain words.</p>
          </div>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map(({ icon: I, t, d }, i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="card h-full p-6">
                <I size={24} className="text-lamp" />
                <h3 className="mt-4 text-[18px] font-semibold">{t}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-haze">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-night-2 py-20 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
        <Reveal>
          <h2 className="display text-[clamp(32px,6.5vw,56px)] leading-tight">Moved in, lights on.</h2>
          <p className="mt-2 text-[14px] text-haze-2">Sample reviews for this concept</p>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="card flex h-full flex-col bg-night p-6">
                <blockquote className="text-[16.5px] leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6">
                  <Photo src={r.photo} alt={r.name} className="h-11 w-11 rounded-full" />
                  <span><span className="block text-[15px] font-semibold">{r.name}</span><span className="block text-[13.5px] text-haze">{r.role}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Shortlets() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-20 lg:px-8 lg:py-28">
      <Reveal>
        <h2 className="display text-[clamp(32px,6.5vw,56px)] leading-tight">Not a student? Stay by the night.</h2>
        <p className="mt-3 max-w-[48ch] text-[16.5px] text-haze">The same verified standard for business trips, weekends and visiting family.</p>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {cities.map((c, i) => {
          const s = staysFor(c.id)[0]
          return (
            <Reveal key={c.id} delay={i * 0.06}>
              <Link to={`/stays?mode=short&place=${c.id}`} className="group relative block overflow-hidden rounded-[22px]">
                <Photo src={s?.photos[0] ?? '/images/apt-luxury.jpg'} alt={`Shortlet in ${c.name}`} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="display text-[28px]">{c.name}</p>
                  <p className="text-[14px] text-haze">{c.city} · <span className="num">{c.count}</span> stays</p>
                </div>
              </Link>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Host() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-24 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] bg-night-2 ring-1 ring-inset ring-cream/[0.07] md:grid md:grid-cols-2">
          <Photo src="/images/keys-handover.jpg" alt="Apartment keys handed to a new tenant" className="aspect-[4/3] md:aspect-auto md:h-full" />
          <div className="p-7 md:p-12">
            <h2 className="display text-[clamp(30px,5.5vw,48px)] leading-tight">Own a flat near campus?</h2>
            <p className="mt-3 text-[16.5px] leading-relaxed text-haze">List it on Etuk. We verify it, photograph it and fill it with law students every session, so you don’t chase tenants.</p>
            <Link to="/host" className="btn-lamp mt-7">List your apartment <ArrowRight size={19} /></Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <How />
      <Featured />
      <Trust />
      <Reviews />
      <Shortlets />
      <Host />
      <Footer />
    </main>
  )
}
