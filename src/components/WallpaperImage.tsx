import React, { useState } from 'react';

interface WallpaperImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackGradient?: string;
}

export const WallpaperImage: React.FC<WallpaperImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackGradient = 'from-primary-fixed via-secondary-fixed to-tertiary-fixed',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${fallbackGradient} flex flex-col items-center justify-center p-4 text-center`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-primary text-[32px] mb-1">
          image
        </span>
        <span className="font-quicksand text-xs font-bold text-on-surface-variant line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
