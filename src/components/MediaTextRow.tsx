import type { ReactNode } from 'react'

type MediaTextRowProps = {
  title?: string
  text?: string
  imageSrc?: string
  imageAlt?: string
  eyebrow?: string
  trailing?: ReactNode
  children?: ReactNode
  className?: string
  variant?: 'default' | 'compact' | 'footer'
}

function MediaTextRow({
  title,
  text,
  imageSrc,
  imageAlt = '',
  eyebrow,
  trailing,
  children,
  className = '',
  variant = 'default',
}: MediaTextRowProps) {
  const classNames = ['media-text-row', `media-text-row--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classNames}>
      {imageSrc ? (
        <img className="media-text-row__image" src={imageSrc} alt={imageAlt} />
      ) : null}
      <div className="media-text-row__content">
        {eyebrow ? <span className="media-text-row__eyebrow">{eyebrow}</span> : null}
        {title ? <h3>{title}</h3> : null}
        {text ? <p>{text}</p> : null}
        {children}
      </div>
      {trailing ? <div className="media-text-row__trailing">{trailing}</div> : null}
    </div>
  )
}

export default MediaTextRow
