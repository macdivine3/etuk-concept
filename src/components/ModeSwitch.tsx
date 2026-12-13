import { motion } from 'framer-motion'
import type { Mode } from '@/data/stays'

export function ModeSwitch({ mode, onChange, className = '' }: { mode: Mode; onChange: (m: Mode) => void; className?: string }) {
  const opts: { k: Mode; label: string }[] = [
    { k: 'law', label: 'Law School' },
    { k: 'short', label: 'Shortlets' },
  ]
  return (
    <div role="radiogroup" aria-label="What are you looking for" className={`inline-flex rounded-full bg-night-3 p-1 ring-1 ring-inset ring-cream/10 ${className}`}>
      {opts.map((o) => (
        <button key={o.k} type="button" role="radio" aria-checked={mode === o.k} onClick={() => onChange(o.k)} className={`relative h-10 rounded-full px-5 text-[15px] font-semibold transition-colors ${mode === o.k ? 'text-night' : 'text-haze hover:text-cream'}`}>
          {mode === o.k && <motion.span layoutId="mode-pill" className="absolute inset-0 rounded-full bg-cream" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
          <span className="relative">{o.label}</span>
        </button>
      ))}
    </div>
  )
}
