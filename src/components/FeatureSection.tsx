import FeatureCard from './FeatureCard'
import type { FeatureCardMock } from '../mock/features.mock'

type FeatureSectionProps = {
  features: FeatureCardMock[]
}

function FeatureSection({ features }: FeatureSectionProps) {
  return (
    <section className="feature-section" aria-label="Broskis highlights">
      <div className="feature-section__inner">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            text={feature.text}
            action={feature.action}
            imageSrc={feature.imageSrc}
            imageAlt={feature.imageAlt}
          />
        ))}
      </div>
    </section>
  )
}

export default FeatureSection
