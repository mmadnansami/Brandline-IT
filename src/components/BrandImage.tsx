import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { sanitizeSafeUrl } from '../utils/validation';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export const BrandImage: React.FC<BrandImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
  eager = false,
}) => {
  const safeSrc = sanitizeSafeUrl(src);
  const [failed, setFailed] = useState(!safeSrc);

  if (failed || !safeSrc) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F7F3FF] via-[#EDE4FF] to-white border border-[#642D92]/15"
        role="img"
        aria-label={alt}
      >
        <Layers className="w-7 h-7 text-[#642D92] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-[#3B126B] max-w-[16rem] truncate">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
