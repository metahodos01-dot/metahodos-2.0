interface BrandDotsProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

export function BrandDots({ className = '', size = 'md' }: BrandDotsProps) {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  }

  return (
    <div className={`flex gap-3 my-8 ${className}`}>
      <span className={`${sizeClasses[size]} rounded-full bg-brand-pink`} />
      <span className={`${sizeClasses[size]} rounded-full bg-brand-orange`} />
      <span className={`${sizeClasses[size]} rounded-full bg-brand-green`} />
    </div>
  )
}
