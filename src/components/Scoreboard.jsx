import { kickoffLabel } from '../api/espn.js'

function GameRow({ game }) {
  return (
    <div className={`game ${game.state === 'in' ? 'game-live' : ''}`}>
      <div className="game-teams">
        {game.teams.map((t, i) => (
          <div key={i} className={`game-team ${t.winner ? 'game-winner' : ''}`}>
            {t.logo && <img className="game-logo" src={t.logo} alt="" loading="lazy" />}
            <span className="game-abbr">{t.abbr}</span>
            <span className="game-score">{game.state === 'pre' ? '' : t.score}</span>
          </div>
        ))}
      </div>
      <div className={`game-detail ${game.state === 'in' ? 'game-detail-live' : ''}`}>
        {game.state === 'pre' ? kickoffLabel(game.date) : game.detail}
      </div>
    </div>
  )
}

export default function Scoreboard({ boards, title = 'Today’s Games' }) {
  if (boards.length === 0) return null
  return (
    <aside className="scoreboard">
      <h2 className="scoreboard-title">{title}</h2>
      {boards.map((b) => (
        <section key={b.league} className="scoreboard-league">
          <h3 className="scoreboard-league-name">{b.league}</h3>
          {b.games.map((g) => (
            <GameRow key={g.id} game={g} />
          ))}
        </section>
      ))}
    </aside>
  )
}
