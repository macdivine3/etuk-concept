import { Zap, Droplets, ShieldCheck, Footprints, Car } from 'lucide-react'
import type { Stay } from '@/data/stays'

/** What renters ask first: light, water, security, distance. */
export function Essentials({ s, compact = false }: { s: Stay; compact?: boolean }) {
  const items = [
    { icon: Zap, k: 'Light', v: s.power },
    { icon: Droplets, k: 'Water', v: s.water },
    { icon: ShieldCheck, k: 'Security', v: s.security },
    { icon: s.walk ? Footprints : Car, k: s.mode === 'law' ? 'To campus' : 'To town', v: s.walk ? `${s.walk} min walk` : `${s.drive} min drive` },
  ]
  if (compact)
    return (
      <ul className="flex flex-wrap gap-x-3 gap-y-1 text-[13.5px] text-forest-2">
        {[items[0], items[3]].map(({ icon: I, v, k }) => (
          <li key={k} className="inline-flex items-center gap-1"><I size={14} className="text-clay" /> {v}</li>
        ))}
      </ul>
    )
  return (
    <dl className="grid grid-cols-2 gap-2.5">
      {items.map(({ icon: I, k, v }) => (
        <div key={k} className="rounded-2xl bg-paper p-4 ring-1 ring-inset ring-forest/[0.07]">
          <dt className="flex items-center gap-1.5 text-[13px] font-semibold text-forest-2"><I size={15} className="text-clay" /> {k}</dt>
          <dd className="mt-1 text-[15.5px] font-semibold leading-snug">{v}</dd>
        </div>
      ))}
    </dl>
  )
}
