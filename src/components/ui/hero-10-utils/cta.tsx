import * as React from 'react';
import { Button } from '../button';

export interface CtaProps {
  href?: string;
  onClick?: () => void;
  external?: boolean;
  children?: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'dark' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  ariaLabel?: string;
}

export const Cta: React.FC<CtaProps> = ({
  href,
  onClick,
  external,
  children,
  className,
  variant = 'primary',
  size = 'default',
  ariaLabel,
}) => {
  if (href) {
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      </Button>
    );
  }

  return (
    <Button
      type="button"
      onClick={onClick}
      variant={variant}
      size={size}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </Button>
  );
};