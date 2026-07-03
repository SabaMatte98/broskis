import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline'

type ButtonProps = {
  children: ReactNode
  href?: string
  type?: 'button' | 'submit'
  variant?: ButtonVariant
  className?: string
}

function Button({
  children,
  href,
  type = 'button',
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const classNames = ['button', `button--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a className={classNames} href={href}>
        {children}
      </a>
    )
  }

  return (
    <button className={classNames} type={type}>
      {children}
    </button>
  )
}

export default Button
