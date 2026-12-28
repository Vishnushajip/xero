import type { ComponentProps } from 'react'

type Props = ComponentProps<'a'> & { variant?: 'solid' | 'outline' }

export function Action({ variant = 'solid', className = '', children, ...props }: Props) {
  return (
    <a className={`action action--${variant} ${className}`} {...props}>
      <span>{children}</span>
    </a>
  )
}
