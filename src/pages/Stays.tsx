import { useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { StayCard } from '@/components/StayCard'
import { campuses, cities, stays, nairaShort, type Mode } from '@/data/stays'

const budgets = { law: [500000, 900000, 1600000], short: [80000, 100000, 150000] }

export default function Stays() {
  const [params, setParams] = useSearchParams()
  const mode = (params.get('mode') as Mode) || 'law'
  const place = params.get('place') || 'all'
  const max = Number(params.get('max') || 0)
  const solar = params.get('power') === '1'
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
  const p = list.find((x) => x.id === place)

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-[1240px] px-5 pb-24 pt-10 lg:px-8">
        <h1 className="display text-[clamp(42px,8vw,80px)]">
          {mode === 'law' ? (p ? `Rooms near ${p.name} campus` : 'Rooms near Law School') : p ? `Shortlets in ${p.name}` : 'Shortlets'}
        </h1>
        <p className="mt-2 text-[16px] text-forest-2">
          {mode === 'law' ? 'Every room here has been visited by Etuk. Prices are for the full session.' : 'Checked apartments you can book by the night.'} <span className="text-forest-3">Sample listings.</span>
        </p>

        <div className="sticky top-[68px] z-30 -mx-5 mt-6 space-y-3 border-b border-forest/[0.08] bg-cream/95 px-5 py-3 backdrop-blur-md lg:mx-0 lg:px-0">
          <div className="flex flex-wrap items-center gap-2">
            {(['law', 'short'] as Mode[]).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => set({ mode: m, place: null, max: null })} className={`chip ${mode === m ? 'chip-on' : 'chip-off'}`}>{m === 'law' ? 'Law School rooms' : 'Shortlets'}</button>
            ))}
            <label className="sr-only" htmlFor="sort">Sort</label>
            <select id="sort" value={sort} onChange={(e) => set({ sort: e.target.value })} className="ml-auto h-10 rounded-full bg-paper px-4 text-[14px] font-semibold ring-1 ring-inset ring-forest/15 focus:ring-2 focus:ring-clay">
              <option value="best">Best rated</option>
              <option value="low">Cheapest first</option>
              <option value="near">{mode === 'law' ? 'Closest to campus' : 'Closest to town'}</option>
            </select>
          </div>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {[{ id: 'all', name: 'All' }, ...list].map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === place} onClick={() => set({ place: x.id === 'all' ? null : x.id })} className={`chip ${x.id === place ? 'bg-clay text-paper' : 'chip-off'}`}>{x.name}</button>
            ))}
            <span className="mx-1 w-px shrink-0 bg-forest/15" aria-hidden="true" />
            {budgets[mode].map((b) => (
              <button key={b} type="button" aria-pressed={max === b} onClick={() => set({ max: max === b ? null : String(b) })} className={`chip ${max === b ? 'chip-on' : 'chip-off'}`}>Under <span className="num">{nairaShort(b)}</span></button>
            ))}
            <button type="button" aria-pressed={solar} onClick={() => set({ power: solar ? null : '1' })} className={`chip ${solar ? 'chip-on' : 'chip-off'}`}>Light 24 hours</button>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="card mt-10 px-6 py-16 text-center">
            <p className="display text-[34px]">No rooms match that yet.</p>
            <p className="mt-2 text-forest-2">Try a higher budget, or send us a message on WhatsApp. We add checked rooms every week.</p>
            <Link to={`/stays?mode=${mode}`} className="btn-line mt-6">Clear filters</Link>
          </div>
        ) : (
          <motion.div layout className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
