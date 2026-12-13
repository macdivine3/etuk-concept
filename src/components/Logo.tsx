export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="1" y="1" width="10" height="10" rx="2.5" fill="#2A3142" />
        <rect x="13" y="1" width="10" height="10" rx="2.5" fill="#FFB547" />
        <rect x="1" y="13" width="10" height="10" rx="2.5" fill="#2A3142" />
        <rect x="13" y="13" width="10" height="10" rx="2.5" fill="#2A3142" />
      </svg>
      <span className="display text-[27px] leading-none tracking-[-0.03em]">etuk</span>
    </span>
  )
}
