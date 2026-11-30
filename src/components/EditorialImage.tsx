import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[16/9]',
  className = '',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative w-full overflow-hidden border border-[#292C29]/12 bg-[#E4DFD3] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div
            role="img"
            aria-label={alt}
            className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#243D35] to-[#1B2F29] p-6 text-center text-[#F0EDE4]"
          >
            <Building2 className="h-8 w-8 text-[#B86F50]" strokeWidth={1.5} />
            <p className="max-w-sm text-sm text-[#F0EDE4]/85">{alt}</p>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#292C29]/10"
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#555954]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
