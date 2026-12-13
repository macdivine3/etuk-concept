import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Star } from 'lucide-react'
import { type Stay, naira, per } from '@/data/stays'
import { Photo } from './Photo'
import { Verified } from './Verified'
import { Essentials } from './Essentials'

/** Slides up when a lit window is tapped. */
export function StaySheet({ s, onClose }: { s: Stay | null; onClose: () => void }) {
  useEffect(() => {
    if (!s) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  }, [s, onClose])
  return (
    <AnimatePresence>
      {s && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" role="dialog" aria-modal="true" aria-label={s.title}>
          <motion.button type="button" aria-label="Close" onClick={onClose} className="absolute inset-0 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 38 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, i) => i.offset.y > 120 && onClose()}
            className="relative w-full max-w-[480px] rounded-t-[28px] bg-night-2 p-4 pb-[max(20px,env(safe-area-inset-bottom))] ring-1 ring-cream/10 md:rounded-[28px]"
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-cream/20 md:hidden" />
            <div className="relative">
              <Photo src={s.photos[0]} alt={`${s.title}, ${s.type}`} className="aspect-[16/10] rounded-[20px]" priority />
              <Verified when={s.verified} className="absolute left-3 top-3" />
              <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-night/80 backdrop-blur"><X size={18} /></button>
            </div>
            <div className="mt-4 flex items-start justify-between gap-3 px-1">
              <div>
                <h2 className="display text-[26px] leading-tight">{s.title}</h2>
                <p className="mt-1 text-[14.5px] text-haze">{s.type} · {s.area}</p>
              </div>
              <span className="num mt-1 inline-flex items-center gap-1 text-[15px] font-semibold"><Star size={15} className="fill-lamp text-lamp" />{s.rating}</span>
            </div>
            <div className="mt-4"><Essentials s={s} /></div>
            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <p><span className="num text-[22px] font-bold">{naira(s.price)}</span> <span className="text-[14px] text-haze">{per(s)}</span></p>
              <Link to={`/stay/${s.id}`} className="btn-lamp">View apartment</Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
