import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function WhatsAppIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M12.031 2C6.502 2 2.006 6.494 2.004 12.02c0 1.766.462 3.49 1.339 5.01L2 22l5.1-1.338a9.97 9.97 0 0 0 4.926 1.255h.004c5.527 0 10.023-4.494 10.025-10.02C22.057 6.37 17.56 2 12.031 2Zm5.843 14.132c-.245.69-1.434 1.318-1.99 1.4-.508.075-1.168.107-1.884-.12-.435-.138-.993-.322-1.71-.63-3.01-1.298-4.974-4.327-5.125-4.527-.15-.2-1.224-1.628-1.224-3.106 0-1.477.775-2.203 1.05-2.504.275-.3.6-.375.8-.375.2 0 .4.002.575.01.185.009.433-.07.677.516.25.602.852 2.078.927 2.229.075.15.125.325.025.525-.1.2-.15.325-.3.5-.15.175-.316.391-.45.525-.15.15-.307.313-.132.613.175.3.778 1.284 1.671 2.08 1.148 1.023 2.116 1.34 2.416 1.49.3.15.475.125.65-.075.175-.2.75-.876.95-1.176.2-.3.4-.25.675-.15.275.1 1.75.825 2.05.975.3.15.5.225.575.35.075.126.075.726-.17 1.416Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function MapPinIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M12 21s-6.5-5.35-6.5-11a6.5 6.5 0 1 1 13 0c0 5.65-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.35" />
    </svg>
  );
}

export function StarIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M12 2.5l2.82 5.72 6.31.92-4.57 4.45 1.08 6.29L12 16.91l-5.64 2.97 1.08-6.29-4.57-4.45 6.31-.92L12 2.5Z" />
    </svg>
  );
}

export function GoogleGIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path
        d="M21.805 10.023H12v4.11h5.612c-.242 1.307-.978 2.415-2.086 3.157v2.62h3.376c1.976-1.82 3.116-4.5 3.116-7.685 0-.743-.073-1.482-.213-2.202Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M12 22c2.815 0 5.176-.933 6.902-2.525l-3.376-2.62c-.936.628-2.132 1-3.526 1-2.712 0-5.008-1.832-5.829-4.294H2.688v2.703A10.42 10.42 0 0 0 12 22Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M6.171 13.561a6.265 6.265 0 0 1 0-3.997V6.861H2.688a10.422 10.422 0 0 0 0 9.403l3.483-2.703Z"
        fill="currentColor"
        opacity="0.56"
      />
      <path
        d="M12 5.27c1.53 0 2.905.526 3.987 1.56l2.991-2.991C17.17 2.154 14.81 1.125 12 1.125a10.42 10.42 0 0 0-9.312 5.736l3.483 2.703C6.992 7.102 9.288 5.27 12 5.27Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({
  className = 'w-4 h-4',
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function MenuIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M4 7.5h16" />
      <path d="M4 12h16" />
      <path d="M4 16.5h11" />
    </svg>
  );
}

export function CloseIcon({ className = 'w-5 h-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function SendIcon({ className = 'w-4 h-4', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M21 3 10 14" />
      <path d="M21 3 14.5 21 10 14 3 9.5 21 3Z" />
    </svg>
  );
}

/**
 * Brand-aligned optical chat icon for the Ótica Salém virtual assistant:
 * crisp speech silhouette with an editorial lens/eye focus mark inside.
 * Zero sparkles, zero generic robot, zero microphone.
 */
export function OpticalChatIcon({
  className = 'w-6 h-6',
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path d="M20.5 11.5c0 4.418-3.806 8-8.5 8a9.02 9.02 0 0 1-3.57-.727L3.5 20l1.24-3.72A7.68 7.68 0 0 1 3.5 11.5c0-4.418 3.806-8 8.5-8s8.5 3.582 8.5 8Z" />
      <path d="M7.6 11.5c1.15-1.75 2.7-2.6 4.4-2.6s3.25.85 4.4 2.6c-1.15 1.75-2.7 2.6-4.4 2.6s-3.25-.85-4.4-2.6Z" />
      <circle cx="12" cy="11.5" r="1.35" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Uiverse-inspired smooth Sun / Moon toggle icon in pure inline SVG
 */
export function ThemeToggleIcon({ isDark }: { isDark: boolean }) {
  return (
    <span className="relative flex h-5 w-5 items-center justify-center">
      {/* Sun */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`absolute h-5 w-5 transition-[transform,opacity] duration-300 ease-out ${
          isDark
            ? 'rotate-0 scale-100 opacity-100'
            : '-rotate-90 scale-50 opacity-0'
        }`}
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.75v2" />
        <path d="M12 19.25v2" />
        <path d="M4.93 4.93l1.41 1.41" />
        <path d="M17.66 17.66l1.41 1.41" />
        <path d="M2.75 12h2" />
        <path d="M19.25 12h2" />
        <path d="M4.93 19.07l1.41-1.41" />
        <path d="M17.66 6.34l1.41-1.41" />
      </svg>

      {/* Moon */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`absolute h-5 w-5 transition-[transform,opacity] duration-300 ease-out ${
          isDark
            ? 'rotate-90 scale-50 opacity-0'
            : 'rotate-0 scale-100 opacity-100'
        }`}
      >
        <path d="M20.2 14.3A8.2 8.2 0 0 1 9.7 3.8a8.2 8.2 0 1 0 10.5 10.5Z" />
      </svg>
    </span>
  );
}
