import { useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { still } from '@/lib/still'

export function Photo({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-sand/50 ${className}`}>
      {!failed ? (
        <img src={src} alt={alt} loading={priority || still ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className="h-full w-full object-cover" />
      ) : (
        <div role="img" aria-label={alt} className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_70%_20%,rgba(176,84,63,.12),transparent_60%)] text-forest-3">
          <ImageIcon size={26} strokeWidth={1.5} />
          <span className="text-[12px] font-medium">{src.split('/').pop()}</span>
        </div>
      )}
    </div>
  )
}
