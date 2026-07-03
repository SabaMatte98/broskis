import LeaderboardRow from './LeaderboardRow'
import type { stravaMock } from '../mock/strava.mock'

type StravaLeaderboardProps = typeof stravaMock

function StravaLeaderboard({
  title,
  badge,
  action,
  rows,
  promo,
}: StravaLeaderboardProps) {
  return (
    <section
      className="strava-section"
      id="strava-club"
      aria-labelledby="strava-heading"
    >
      <div className="strava-card">
        <div className="strava-card__leaderboard">
          <div className="section-heading">
            <h2 id="strava-heading">{title}</h2>
            <span>{badge}</span>
          </div>
          <ol className="leaderboard-list">
            {rows.map((row) => (
              <LeaderboardRow key={row.id} row={row} />
            ))}
          </ol>
        </div>
        <aside className="strava-card__promo" aria-label="Leaderboard message">
          <a href={action.href}>{action.label}</a>
          <div>
            <h3>{promo.title}</h3>
            <p>{promo.text}</p>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default StravaLeaderboard
