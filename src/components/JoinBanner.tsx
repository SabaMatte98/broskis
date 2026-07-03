import Button from './Button'

type JoinBannerProps = {
  title: string
  text: string
  action: {
    label: string
    href: string
  }
  values: string[]
}

function JoinBanner({ title, text, action, values }: JoinBannerProps) {
  return (
    <section className="join-banner" id="join" aria-labelledby="join-heading">
      <div className="join-banner__copy">
        <h2 id="join-heading">{title}</h2>
        <p>{text}</p>
        <Button href={action.href}>{action.label}</Button>
      </div>
      <ul className="join-banner__values">
        {values.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
    </section>
  )
}

export default JoinBanner
