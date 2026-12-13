import { Zap, Droplets, ShieldCheck, Footprints, Car } from 'lucide-react'
import type { Stay } from '@/data/stays'

/** What Nigerian renters ask first: light, water, security, distance. */
export function Essentials({ s, compact = false }: { s: Stay; compact?: boolean }) {
  const items = [
    { icon: Zap, k: 'Power', v: s.power },
    { icon: Droplets, k: 'Water', v: s.water },
    { icon: ShieldCheck, k: 'Security', v: s.security },
    { icon: s.walk ? Footprints : Car, k: s.mode === 'law' ? 'To campus' : 'To centre', v: s.walk ? `${s.walk} min walk` : `${s.drive} min drive` },
  ]
  if (compact)
    return (
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-haze">
        {items.slice(0, 1).concat(items.slice(3)).map(({ icon: I, v, k }) => (
          <li key={k} className="inline-flex items-center gap-1"><I size={14} className="text-lamp" /> {v}</li>
        ))}
      </ul>
    )
  return (
    <dl className="grid grid-cols-2 gap-2.5">
      {items.map(({ icon: I, k, v }) => (
        <div key={k} className="rounded-2xl bg-night-3 p-3.5">
          <dt className="flex items-center gap-1.5 text-[12.5px] font-semibold text-haze"><I size={15} className="text-lamp" /> {k}</dt>
          <dd className="mt-1 text-[15px] font-semibold leading-snug">{v}</dd>
        </div>
      ))}
    </dl>
  )
}
