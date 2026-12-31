import { useState } from 'react';
import { FlaskConical } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  objectPosition?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  objectPosition,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF0F2] text-[#525C68] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <FlaskConical className="w-7 h-7 stroke-[1.25] mb-3 text-[#1B3B36]" />
        <span className="text-xs font-medium tracking-wide text-[#11161D]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      style={objectPosition ? { objectPosition } : undefined}
      className={className}
    />
  );
}
