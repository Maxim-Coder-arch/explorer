import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@renderer/shared/lib/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  children: ReactNode
}

export function Button({
  variant = 'secondary',
  className,
  children,
  ...buttonProps
}: ButtonProps): React.JSX.Element {
  return (
    <button
      type="button"
      className={cn('button', `button--${variant}`, className)}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
