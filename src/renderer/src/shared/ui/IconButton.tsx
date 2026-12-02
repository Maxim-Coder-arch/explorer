import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@renderer/shared/lib/cn'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
  variant?: 'ghost' | 'glass'
  children: ReactNode
}

export function IconButton({
  label,
  variant = 'ghost',
  className,
  children,
  ...buttonProps
}: IconButtonProps): React.JSX.Element {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn('icon-button', variant === 'glass' && 'icon-button--glass', className)}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
