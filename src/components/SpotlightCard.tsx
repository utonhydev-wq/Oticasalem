import type { MouseEvent, ReactNode } from 'react';
import { useCallback, useRef } from 'react';

interface SpotlightCardProps {
  id?: string;
  children: ReactNode;
  className?: string;
  borderBeam?: boolean;
  darkSurface?: boolean;
  delayMs?: number;
}

/**
 * Aceternity UI inspired card with fine-pointer radial spotlight hover
 * + optional Magic UI subtle Border Beam. Zero layout thrashing.
 */
export function SpotlightCard({
  id,
  children,
  className = '',
  borderBeam = false,
  darkSurface = false,
  delayMs = 0,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }, []);

  const surfaceClasses = darkSurface
    ? 'bg-[#191338] text-[#F4F3FA] border border-[#2D245E] dark:bg-[#1A1633] dark:border-white/[0.1]'
    : 'bg-[#FFFFFF] text-[#16122B] border border-[#E7E4F0] dark:bg-[#17142B] dark:text-[#F4F3FA] dark:border-white/[0.08]';

  const spotlightGradient = darkSurface
    ? 'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(216, 226, 38, 0.11), transparent 68%)'
    : 'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(37, 28, 79, 0.06), transparent 68%)';

  return (
    <div
      id={id}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`spotlight-card reveal-item relative rounded-2xl overflow-hidden transition-[transform,border-color] duration-200 ease-out hover:-translate-y-[2px] ${
        borderBeam ? 'border-beam-shell' : ''
      } ${surfaceClasses} ${className}`}
    >
      {/* Subtle radial hover spotlight (active only on @media (hover: hover)) */}
      <div
        aria-hidden="true"
        className="spotlight-glow absolute inset-0 rounded-[inherit]"
        style={{ background: spotlightGradient }}
      />

      {/* Magic UI inspired subtle animated perimeter beam */}
      {borderBeam && <div aria-hidden="true" className="border-beam-ring" />}

      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
