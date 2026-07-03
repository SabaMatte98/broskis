type LinkItem = {
  label: string
  href: string
}

type LinkGroupProps = {
  title?: string
  links: LinkItem[]
  className?: string
}

function LinkGroup({ title, links, className = '' }: LinkGroupProps) {
  return (
    <div className={['link-group', className].filter(Boolean).join(' ')}>
      {title ? <h3>{title}</h3> : null}
      <ul>
        {links.map((link) => (
          <li key={`${link.label}-${link.href}`}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default LinkGroup
