import MediaTextRow from './MediaTextRow'
import MetricCell from './MetricCell'
import type { LeaderboardRowMock } from '../mock/strava.mock'

type LeaderboardRowProps = {
  row: LeaderboardRowMock
}

function LeaderboardRow({ row }: LeaderboardRowProps) {
  return (
    <li
      className={[
        'leaderboard-row',
        row.isLeader ? 'leaderboard-row--leader' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <MediaTextRow
        eyebrow={`#${row.rank}`}
        title={row.name}
        imageSrc={row.imageSrc}
        imageAlt={row.imageAlt}
        variant="compact"
        trailing={
          <div className="leaderboard-row__metrics">
            <MetricCell label="Power" value={row.wattsPerKilo} />
            <MetricCell label="Distance" value={row.distance} />
            <MetricCell label="Time" value={row.time} />
          </div>
        }
      />
    </li>
  )
}

export default LeaderboardRow
