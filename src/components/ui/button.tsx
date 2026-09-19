import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '../../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B54F]/70 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary: 'bg-[#E5B54F] text-[#180A1C] hover:bg-[#d6a540] shadow-lg hover:shadow-xl',
        dark: 'bg-[#3D1E43] text-white hover:bg-[#2d1431] border border-[#E5B54F]/25 shadow-sm hover:shadow-xl',
        outline: 'border border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md',
        ghost: 'text-white hover:bg-white/10',
      },
      size: {
        default: 'px-8 py-4 rounded-full',
        sm: 'px-5 py-2.5 rounded-full text-[11px]',
        lg: 'px-10 py-5 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />
    );
  }
);
Button.displayName = 'Button';