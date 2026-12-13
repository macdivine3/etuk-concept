/** Etuk crest: an arched doorway in a circle. `light` for use on photos / dark bands. */
export function Crest({ size = 28, light = false }: { size?: number; light?: boolean }) {
  const line = light ? '#F8F5EF' : '#1E3A32'
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="none" stroke={line} strokeWidth="1.4" />
      <path d="M10.5 24V15a5.5 5.5 0 0 1 11 0v9" fill="none" stroke={line} strokeWidth="1.4" />
      <path d="M13.5 24v-8.5a2.5 2.5 0 0 1 5 0V24Z" fill="#B0543F" />
      <path d="M8 24h16" stroke={line} strokeWidth="1.4" />
    </svg>
  )
}

export function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? 'text-paper' : 'text-forest'} ${className}`}>
      <Crest light={light} />
      <span className="display text-[25px] tracking-[0.16em]">ETUK</span>
    </span>
  )
}
