import Button from './Button'
import LinkGroup from './LinkGroup'
import footerLogoSrc from '../assets/broskis-logo-white.png'

type FooterProps = {
  tagline: string
  copyright: string
  quickLinks: {
    label: string
    href: string
  }[]
  connectLinks: {
    label: string
    href: string
  }[]
  newsletter: {
    title: string
    text: string
    placeholder: string
    actionLabel: string
  }
  legalLinks: {
    label: string
    href: string
  }[]
}

function Footer({
  tagline,
  copyright,
  quickLinks,
  connectLinks,
  newsletter,
  legalLinks,
}: FooterProps) {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <img
            className="logo-mark logo-mark--large"
            src={footerLogoSrc}
            alt="Broskis"
          />
          <p>
            {copyright} - {tagline}
          </p>
        </div>
        <LinkGroup title="Quick Links" links={quickLinks} />
        <LinkGroup title="Connect" links={connectLinks} />
        <div className="newsletter">
          <h3>{newsletter.title}</h3>
          <p>{newsletter.text}</p>
          <form onSubmit={(event) => event.preventDefault()}>
            <input
              aria-label={newsletter.placeholder}
              placeholder={newsletter.placeholder}
              type="email"
            />
            <Button type="submit" variant="secondary">
              {newsletter.actionLabel}
            </Button>
          </form>
        </div>
      </div>
      <div className="site-footer__legal">
        {legalLinks.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  )
}

export default Footer
