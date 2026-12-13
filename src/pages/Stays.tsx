import { useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { StayCard } from '@/components/StayCard'
import { ModeSwitch } from '@/components/ModeSwitch'
import { campuses, cities, stays, nairaShort, type Mode } from '@/data/stays'

const budgets = { law: [500000, 800000, 1200000], short: [70000, 100000, 150000] }

export default function Stays() {
  const [params, setParams] = useSearchParams()
  const mode = (params.get('mode') as Mode) || 'law'
  const place = params.get('place') || 'all'
  const max = Number(params.get('max') || 0)
  const solar = params.get('solar') === '1'
  const sort = params.get('sort') || 'best'
  const list = mode === 'law' ? campuses : cities
  const set = (kv: Record<string, string | null>) => {
    const n = new URLSearchParams(params)
    for (const [k, v] of Object.entries(kv)) v === null ? n.delete(k) : n.set(k, v)
    setParams(n, { replace: true })
  }
  const results = useMemo(() => {
    const r = stays.filter((s) => s.mode === mode && (place === 'all' || s.place === place) && (!max || s.price <= max) && (!solar || /solar|24h/i.test(s.power)))
    if (sort === 'low') return [...r].sort((a, b) => a.price - b.price)
    if (sort === 'near') return [...r].sort((a, b) => (a.walk ?? a.drive ?? 99) - (b.walk ?? b.drive ?? 99))
    return [...r].sort((a, b) => b.rating - a.rating)
  }, [mode, place, max, solar, sort])
  const placeName = list.find((p) => p.id === place)?.name

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-[1240px] px-5 pb-20 pt-8 lg:px-8">
        <h1 className="display text-[clamp(34px,7vw,60px)] leading-[1.04]">
          {mode === 'law' ? (placeName ? `Apartments near ${placeName}` : 'Law School apartments') : placeName ? `Shortlets in ${placeName}` : 'Shortlets'}
        </h1>
        <p className="num mt-2 text-[15px] text-haze">{results.length} shown · sample listings</p>

        <div className="sticky top-[60px] z-30 -mx-5 mt-6 space-y-3 bg-night/90 px-5 py-3 backdrop-blur-md lg:mx-0 lg:px-0">
          <div className="flex flex-wrap items-center gap-3">
            <ModeSwitch mode={mode} onChange={(m) => set({ mode: m, place: null, max: null })} />
            <label className="sr-only" htmlFor="sort">Sort</label>
            <select id="sort" value={sort} onChange={(e) => set({ sort: e.target.value })} className="h-10 rounded-full bg-night-3 px-4 text-[14.5px] font-semibold ring-1 ring-inset ring-cream/10 focus:ring-2 focus:ring-lamp">
              <option value="best">Top rated</option>
              <option value="low">Lowest price</option>
              <option value="near">{mode === 'law' ? 'Closest to campus' : 'Closest to centre'}</option>
            </select>
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {[{ id: 'all', name: 'All' }, ...list].map((p) => (
              <button key={p.id} type="button" aria-pressed={p.id === place} onClick={() => set({ place: p.id === 'all' ? null : p.id })} className={`chip ${p.id === place ? 'bg-lamp text-night' : 'bg-night-3 ring-1 ring-inset ring-cream/10 hover:bg-night-4'}`}>{p.name}</button>
            ))}
            <span className="mx-1 w-px shrink-0 bg-cream/10" aria-hidden="true" />
            {budgets[mode].map((b) => (
              <button key={b} type="button" aria-pressed={max === b} onClick={() => set({ max: max === b ? null : String(b) })} className={`chip ${max === b ? 'bg-cream text-night' : 'bg-night-3 ring-1 ring-inset ring-cream/10 hover:bg-night-4'}`}>Under <span className="num">{nairaShort(b)}</span></button>
            ))}
            <button type="button" aria-pressed={solar} onClick={() => set({ solar: solar ? null : '1' })} className={`chip ${solar ? 'bg-cream text-night' : 'bg-night-3 ring-1 ring-inset ring-cream/10 hover:bg-night-4'}`}>24h power</button>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="card mt-10 px-6 py-16 text-center">
            <p className="display text-[28px]">No lights on here yet.</p>
            <p className="mt-2 text-haze">Nothing matches those filters. Try a higher budget, or ask us on WhatsApp. New apartments are verified every week.</p>
            <Link to={`/stays?mode=${mode}`} className="btn-ghost mt-6">Clear filters</Link>
          </div>
        ) : (
          <motion.div layout className="mt-6 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((s) => (
                <motion.div key={s.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
                  <StayCard s={s} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
      <Footer />
    </main>
  )
}
