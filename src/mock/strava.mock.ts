export type LeaderboardRowMock = {
  id: string
  rank: number
  name: string
  wattsPerKilo: string
  distance: string
  time: string
  isLeader?: boolean
  imageSrc?: string
  imageAlt?: string
}

export const stravaMock = {
  title: 'Strava Club Leaderboard',
  badge: 'Strava',
  action: {
    label: 'View full leaderboard',
    href: '#strava-club',
  },
  rows: [
    {
      id: 'lucas',
      rank: 1,
      name: 'Lucas',
      wattsPerKilo: '12.4 W/kg',
      distance: '1,243 km',
      time: '32h 15m',
      isLeader: true,
    },
    {
      id: 'mateo',
      rank: 2,
      name: 'Mateo',
      wattsPerKilo: '11.7 W/kg',
      distance: '1,102 km',
      time: '29h 42m',
    },
    {
      id: 'alex',
      rank: 3,
      name: 'Alex',
      wattsPerKilo: '11.2 W/kg',
      distance: '987 km',
      time: '26h 05m',
    },
    {
      id: 'marco',
      rank: 4,
      name: 'Marco',
      wattsPerKilo: '10.8 W/kg',
      distance: '854 km',
      time: '22h 18m',
    },
    {
      id: 'you',
      rank: 5,
      name: 'You?',
      wattsPerKilo: '- W/kg',
      distance: '- km',
      time: '- h',
    },
  ] satisfies LeaderboardRowMock[],
  promo: {
    title: 'Show up. Put in the work. Climb higher.',
    text: 'The leaderboard is updated weekly. Keep pushing.',
  },
}
