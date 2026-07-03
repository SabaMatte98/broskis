export type FeatureCardMock = {
  id: string
  title: string
  text: string
  action: {
    label: string
    href: string
  }
  imageSrc?: string
  imageAlt?: string
}

export const featureCards: FeatureCardMock[] = [
  {
    id: 'training-camps',
    title: 'Training Camps',
    text: 'Join our curated cycling camps in stunning locations. Train hard, recover well, and enjoy the ride.',
    action: {
      label: 'Explore camps',
      href: '#training-camps',
    },
  },
  {
    id: 'events',
    title: 'Events',
    text: 'From group rides to special events, we bring the community together on and off the bike.',
    action: {
      label: 'See events',
      href: '#events',
    },
  },
  {
    id: 'about',
    title: 'Our Club',
    text: 'We are more than just a club. We are a community built on shared struggles and big views.',
    action: {
      label: 'About us',
      href: '#about',
    },
  },
]

export const joinBannerMock = {
  title: 'Ready to join the ride?',
  text: 'Be part of the Broskis community.',
  action: {
    label: 'Join the club',
    href: '#join',
  },
  values: ['Ride', 'Explore', 'Recover', 'Repeat'],
}
