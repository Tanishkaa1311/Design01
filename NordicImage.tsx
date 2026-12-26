import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface NordicImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  imgClassName?: string;
  className?: string;
  caption?: string;
  priority?: boolean;
  onInspect?: () => void;
}

export function NordicImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  imgClassName = '',
  className = '',
  caption,
  priority = false,
  onInspect,
}: NordicImageProps) {
  const [hasError, setHasError] = useState(false);

  const frame = (
    <div
      className={`relative overflow-hidden bg-[#E6DFD0] dark:bg-[#1D2621] ${aspectClass} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#565A54] dark:text-[#A2A69E]">
          <BookOpen className="h-6 w-6 opacity-60" aria-hidden="true" />
          <span className="max-w-xs text-xs leading-relaxed">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            onInspect ? 'group-hover:scale-[1.025]' : ''
          } ${imgClassName}`}
        />
      )}
    </div>
  );

  return (
    <figure className="m-0">
      {onInspect ? (
        <button
          type="button"
          onClick={onInspect}
          aria-label={`Enlarge photograph: ${alt}`}
          className="group block w-full cursor-zoom-in overflow-hidden rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {frame}
        </button>
      ) : (
        <div className="overflow-hidden rounded-sm">{frame}</div>
      )}
      {caption && (
        <figcaption className="font-editorial mt-3 text-[13px] italic leading-relaxed text-[#565A54] dark:text-[#A2A69E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
