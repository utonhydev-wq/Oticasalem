import { useState } from 'react';
import { BRAND } from '../data/brand';

interface BrandEmblemProps {
  sizeClass?: string;
  floating?: boolean;
  priority?: boolean;
  className?: string;
}

export function BrandEmblem({
  sizeClass = 'w-10 h-10',
  floating = false,
  priority = false,
  className = '',
}: BrandEmblemProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative shrink-0 rounded-full aspect-square bg-[#120F28] overflow-hidden ring-1 ring-[#251C4F]/20 dark:ring-[#D8E226]/30 ${sizeClass} ${
        floating ? 'animate-emblem-float' : ''
      } ${className}`}
    >
      {!imgFailed ? (
        <img
          src={BRAND.logoUrl}
          alt="Logotipo oficial da Ótica Salém"
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-[#120F28] p-2 text-[#D8E226]"
          aria-label="Logotipo Ótica Salém"
        >
          <svg
            viewBox="0 0 48 48"
            fill="none"
            className="h-full w-full"
            aria-hidden="true"
          >
            <path
              d="M6 24c4.5-7.2 10.6-10.8 18-10.8S37.5 16.8 42 24c-4.5 7.2-10.6 10.8-18 10.8S10.5 31.2 6 24Z"
              stroke="currentColor"
              strokeWidth="2.4"
            />
            <circle cx="24" cy="24" r="5.5" fill="currentColor" />
            <circle cx="26" cy="22" r="1.6" fill="#120F28" />
          </svg>
        </div>
      )}
    </div>
  );
}
