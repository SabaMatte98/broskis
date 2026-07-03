import backgroundSrc from '../assets/broskis-background.jpg'
import Button from './Button'

type HeroProps = {
  headline: string
  subtitle: string
  cta: {
    label: string
    href: string
  }
  socialLinks: {
    label: string
    href: string
  }[]
}

function Hero({ headline, subtitle, cta, socialLinks }: HeroProps) {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <img
        className="hero-section__image"
        src={backgroundSrc}
        alt=""
        aria-hidden="true"
      />
      <div className="hero-section__overlay" />
      <div className="hero-section__content">
        <h1 id="hero-heading">{headline}</h1>
        <p>{subtitle}</p>
        <Button href={cta.href}>{cta.label}</Button>
        <div className="hero-section__social" aria-label="Social links">
          {socialLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
