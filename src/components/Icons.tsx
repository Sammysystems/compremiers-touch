import * as React from 'react';

interface IconProps {
  className?: string;
}

const LineIcon: React.FC<IconProps & { children: React.ReactNode }> = ({ className = '', children }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
);

export const TiaraIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M4 15h16" />
    <path d="M4 15 6.5 7.5 9.5 11.5 12 5.5 14.5 11.5 17.5 7.5 20 15" />
    <path d="M8.5 19.5h7" />
    <circle cx="9" cy="15" r="0.85" fill="currentColor" stroke="none" />
    <circle cx="15" cy="15" r="0.85" fill="currentColor" stroke="none" />
  </LineIcon>
);

export const BraidWeaveIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M5 5l14 14" />
    <path d="M19 5L5 19" />
    <path d="M8.5 4v16" />
    <path d="M15.5 4v16" />
  </LineIcon>
);

export const CornrowIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M7 4l-3.5 16" />
    <path d="M13 4l-3.5 16" />
    <path d="M19 4l-3.5 16" />
  </LineIcon>
);

export const WigIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M4.5 13.5C4.5 8.7 7.5 5 12 5s7.5 3.7 7.5 8.5c0 3.4-2.2 5.7-5.4 6.3" />
    <path d="M19.5 13.5c1.5-.4 2.3-1.3 2.3-2.5 0-1.4-1.1-2.3-2.7-2.4" />
    <path d="M17.4 19.2c.5.8.2 1.5-.6 1.5-1 0-1.6-1-1.6-2.4" />
  </LineIcon>
);

export const LocSpiralIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M6 12a6 6 0 1 0 6-6 4 4 0 1 0-4 4 2 2 0 1 0 2 2" />
  </LineIcon>
);

export const CombIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M6 12h12" />
    <path d="M6 12v5" />
    <path d="M9 12v5" />
    <path d="M12 12v5" />
    <path d="M15 12v5" />
    <path d="M18 12v5" />
    <path d="M6 12V5l3 1.5" />
  </LineIcon>
);

export const MirrorIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <rect x="7.5" y="3.5" width="9" height="7" rx="2" />
    <path d="M9.75 10.5V20.5" />
    <path d="M14.25 10.5V20.5" />
    <path d="M6.5 20.5h11" />
  </LineIcon>
);

export const HairCareDropIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M12 3.5c3.4 4.2 5.5 6.8 5.5 9.6a5.5 5.5 0 1 1-11 0c0-2.8 2.1-5.4 5.5-9.6z" />
  </LineIcon>
);

export const ShimmerStarIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <path d="M12 3l1.7 5 5 1.7-5 1.7L12 17l-1.7-5-5.3-1.7 5-1.7z" />
    <path d="M4 4h.01" />
  </LineIcon>
);

export const BrandCheckIcon: React.FC<IconProps> = ({ className }) => (
  <LineIcon className={className}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M8.25 12.25l2.5 2.75L16 9.5" />
  </LineIcon>
);

export const WhatsAppIcon: React.FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const GoogleGIcon: React.FC<IconProps> = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path fill="#4285F4" d="M21.6 12.2c0-.7-.06-1.37-.18-2.02H12v3.82h5.39a5.02 5.02 0 01-2.18 3.29v2.73h3.53c2.06-1.9 3.26-4.7 3.26-8.02z" />
    <path fill="#34A853" d="M12 22c2.95 0 5.43-.98 7.24-2.66l-3.53-2.73c-.98.66-2.23 1.05-3.71 1.05-2.86 0-5.28-1.93-6.14-4.53H2.25v2.82C4.06 19.82 7.71 22 12 22z" />
    <path fill="#FBBC05" d="M5.86 14.13a6.66 6.66 0 010-3.26V8.05H2.25a10 10 0 000 7.9l3.61-2.82z" />
    <path fill="#EA4335" d="M12 6.02c1.6 0 3.04.55 4.17 1.64l3.13-3.13A9.94 9.94 0 002 8.05l3.86 2.82C6.72 8.22 9.14 6.02 12 6.02z" />
  </svg>
);