import { BadgeCheck } from 'lucide-react'

export function Verified({ when, className = '' }: { when?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-paper/95 px-2.5 py-1 text-[12.5px] font-semibold text-forest ${className}`}>
      <BadgeCheck size={15} strokeWidth={2.2} className="text-clay" /> Checked by Etuk{when ? ` · ${when}` : ''}
    </span>
  )
}
