import Button from './Button'
import MediaTextRow from './MediaTextRow'

type FeatureCardProps = {
  title: string
  text: string
  action: {
    label: string
    href: string
  }
  imageSrc?: string
  imageAlt?: string
}

function FeatureCard({ title, text, action, imageSrc, imageAlt }: FeatureCardProps) {
  return (
    <article className="feature-card">
      <MediaTextRow
        title={title}
        text={text}
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        trailing={
          <Button href={action.href} variant="secondary">
            {action.label}
          </Button>
        }
      />
    </article>
  )
}

export default FeatureCard
