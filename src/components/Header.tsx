import Button from './Button'
import headerLogoSrc from '../assets/broskis-logo-transparent.png'
import type { NavigationItem } from '../mock/navigation.mock'

type HeaderProps = {
  items: NavigationItem[]
  cta: {
    label: string
    href: string
  }
}

function Header({ items, cta }: HeaderProps) {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#" aria-label="Broskis home">
        <img
          className="logo-mark logo-mark--compact"
          src={headerLogoSrc}
          alt="Broskis"
        />
      </a>
      <nav className="site-header__nav" aria-label="Main navigation">
        {items.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <Button className="site-header__cta" href={cta.href}>
        {cta.label}
      </Button>
    </header>
  )
}

export default Header
