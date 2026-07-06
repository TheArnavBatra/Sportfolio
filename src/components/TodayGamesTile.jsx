import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchScoreboards } from '../api/espn.js'

function MiniGame({ game }) {
  return (
    <span className={`mini-game ${game.state === 'in' ? 'mini-game-live' : ''}`}>
      {game.teams.map((t, i) => (
        <span key={i} className="mini-team">
          {t.logo && <img src={t.logo} alt="" loading="lazy" />}
          {t.abbr}
          {game.state !== 'pre' && <b>{t.score}</b>}
        </span>
      ))}
      {game.state === 'in' && <span className="mini-live">LIVE</span>}
    </span>
  )
}

// Wide tile linking to the scores page, previewing today's games.
// Renders nothing when no games are on anywhere.
export default function TodayGamesTile() {
  const [boards, setBoards] = useState([])

  useEffect(() => {
    let alive = true
    const load = () =>
      fetchScoreboards()
        .then((b) => alive && setBoards(b))
        .catch(() => {})
    load()
    const timer = setInterval(load, 60_000)
    return () => {
      alive = false
      clearInterval(timer)
    }
  }, [])

  const games = boards.flatMap((b) => b.games)
  if (games.length === 0) return null

  const live = games.filter((g) => g.state === 'in')
  // Live games first, cap the strip at six
  const preview = [...live, ...games.filter((g) => g.state !== 'in')].slice(0, 6)

  return (
    <Link to="/sports/today" className="choice-card choice-sports choice-wide">
      <div className="choice-wide-head">
        <div className="choice-emoji">🗓️</div>
        <div>
          <h2>Today’s Games</h2>
          <p>
            {live.length > 0
              ? `${live.length} live right now · ${games.length} games across ${boards.length} leagues`
              : `${games.length} games across ${boards.length} leagues`}
          </p>
        </div>
        <span className="choice-cta">All scores →</span>
      </div>
      <div className="mini-games">
        {preview.map((g) => (
          <MiniGame key={g.id} game={g} />
        ))}
      </div>
    </Link>
  )
}
