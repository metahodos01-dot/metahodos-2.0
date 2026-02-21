'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  loading?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  disabled,
  loading,
  ...props
}: ButtonProps) {
  const baseStyles = 'font-headings font-semibold uppercase tracking-wide transition-all duration-300 inline-flex items-center justify-center gap-2'

  const variants = {
    primary: 'bg-brand-orange text-white shadow-button hover:bg-[#FDB175] hover:-translate-y-0.5 hover:shadow-button-hover active:scale-95 disabled:opacity-50 disabled:hover:transform-none',
    secondary: 'bg-transparent text-white border-2 border-white/30 hover:bg-white/10 hover:border-white disabled:opacity-50',
    ghost: 'bg-transparent text-brand-gray-dark hover:bg-brand-gray-light disabled:opacity-50',
  }

  const sizes = {
    sm: 'px-6 py-2 text-sm rounded-full',
    md: 'px-8 py-3 text-base rounded-pill',
    lg: 'px-10 py-4 text-lg rounded-pill',
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  )
}
