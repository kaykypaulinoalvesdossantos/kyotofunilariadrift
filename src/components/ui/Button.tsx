import Link from 'next/link'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type ButtonProps = {
  children: ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

export function Button({
  children,
  href,
  variant = 'primary',
  className,
  disabled = false,
  type = 'button',
}: ButtonProps) {
  const classes = cn('button', `button--${variant}`, className)

  if (href && !disabled) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    )
  }

  if (href && disabled) {
    return (
      <span className={classes} aria-disabled="true">
        {children}
      </span>
    )
  }

  return (
    <button className={classes} disabled={disabled} type={type}>
      {children}
    </button>
  )
}
