import { BadgeCheck } from 'lucide-react'

export function Verified({ when, className = '' }: { when?: string; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-night/80 px-2.5 py-1 text-[12.5px] font-semibold text-lamp-glow backdrop-blur ${className}`}>
      <BadgeCheck size={15} strokeWidth={2.2} /> Verified{when ? ` · ${when}` : ''}
    </span>
  )
}
