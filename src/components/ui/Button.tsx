'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, variant = 'primary', size = 'md', isLoading, disabled, className, ...props }, ref) => {
    const variants = {
      primary: \`relative overflow-hidden bg-[#C9A84C] text-[#0A0A0F] border border-[#C9A84C] hover:shadow-[0_0_40px_rgba(201,168,76,0.4)] before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:-translate-x-full hover:before:translate-x-full before:transition-transform before:duration-700 before:ease-out transition-all duration-300 font-semibold tracking-wide\`,
      secondary: \`bg-[#1A1A24] text-[#F5F0E8] border border-[rgba(201,168,76,0.3)] hover:border-[#C9A84C] hover:bg-[#12121A] transition-all duration-300 font-medium\`,
      outline: \`bg-transparent text-[#C9A84C] border border-[#C9A84C] hover:bg-[rgba(201,168,76,0.1)] hover:shadow-[0_0_30px_rgba(201,168,76,0.2)] transition-all duration-300 font-medium tracking-wide\`,
      ghost: \`bg-transparent text-[#C4B8A8] hover:text-[#C9A84C] hover:bg-[rgba(201,168,76,0.05)] transition-all duration-200\`,
      accent: \`bg-[#2ECC8A] text-[#0A0A0F] border border-[#2ECC8A] hover:shadow-[0_0_40px_rgba(46,204,138,0.4)] hover:bg-[#25A06D] transition-all duration-300 font-semibold tracking-wide\`,
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          'inline-flex items-center justify-center rounded-sm disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Chargement...</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
export { Button };
