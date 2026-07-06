import { useEffect, useState } from 'react'
import {
  fetchLeagueScoreboard,
  fetchStandings,
  fetchTournament,
  kickoffLabel,
  seasonLabelFor,
} from '../api/espn.js'

const shortDate = (iso) =>
  new Date(iso).toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

function MatchRow({ game }) {
  return (
    <div className={`match ${game.state === 'in' ? 'match-live' : ''}`}>
      <div className="match-teams">
        {game.teams.map((t, i) => (
          <div key={i} className={`match-team ${t.winner ? 'match-winner' : ''}`}>
            {t.logo ? (
              <img className="match-logo" src={t.logo} alt="" loading="lazy" />
            ) : (
              <span className="match-logo" />
            )}
            <span className="match-name">{t.name}</span>
            {game.state !== 'pre' && (
              <span className="match-score">{t.score}</span>
            )}
          </div>
        ))}
      </div>
      <div className={`match-detail ${game.state === 'in' ? 'match-detail-live' : ''}`}>
        {game.state === 'in' && <span className="live-dot" />}
        {game.state === 'pre'
          ? kickoffLabel(game.date)
          : new Date(game.date).toDateString() === new Date().toDateString()
            ? game.detail
            : `${game.detail} · ${shortDate(game.date)}`}
      </div>
    </div>
  )
}

function KnockoutRounds({ rounds }) {
  return (
    <div className="ko">
      {rounds.map((r) => (
        <section key={r.label} className="ko-round">
          <h4 className={`ko-label ${r.current ? 'ko-label-current' : ''}`}>
            {r.label}
            {r.current && <span className="ko-now">in progress</span>}
          </h4>
          {r.games.map((g) => (
            <div key={g.id} className={`ko-game ${g.state === 'in' ? 'match-live' : ''}`}>
              <span className="ko-date">{shortDate(g.date)}</span>
              <span className="ko-teams">
                {g.teams.map((t, i) => (
                  <span key={i} className={`ko-team ${t.winner ? 'match-winner' : ''}`}>
                    {t.logo && <img className="ko-logo" src={t.logo} alt="" loading="lazy" />}
                    {t.abbr}
                    {g.state !== 'pre' && <b className="ko-score">{t.score}</b>}
                    {i === 0 && <span className="ko-vs">–</span>}
                  </span>
                ))}
              </span>
              <span className={`ko-detail ${g.state === 'in' ? 'match-detail-live' : ''}`}>
                {g.state === 'pre'
                  ? new Date(g.date).toLocaleTimeString([], {
                      hour: 'numeric',
                      minute: '2-digit',
                    })
                  : g.detail}
              </span>
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

function StandingsTable({ standings, compact }) {
  return (
    <>
      {standings.concluded && (
        <div className="standings-note">
          Final {standings.seasonLabel} standings
        </div>
      )}
      <div className={`standings-groups ${compact ? 'standings-compact' : ''}`}>
        {standings.groups.map((g) => (
          <div key={g.name} className="standings-group">
            {g.name && <h4 className="standings-group-name">{g.name}</h4>}
            <table className="standings-table">
              <thead>
                <tr>
                  <th className="st-rank">#</th>
                  <th>Team</th>
                  <th className="st-num">
                    {g.rows[0]?.valueLabel === 'PTS' ? 'W-D-L' : 'W-L'}
                  </th>
                  <th className="st-num">{g.rows[0]?.valueLabel}</th>
                </tr>
              </thead>
              <tbody>
                {g.rows.map((r) => (
                  <tr key={r.team}>
                    <td className="st-rank">
                      <span
                        className="st-zone"
                        style={r.note ? { background: r.note.color } : {}}
                        title={r.note?.label}
                      />
                      {r.rank}
                    </td>
                    <td className="st-team">
                      {r.logo && <img className="st-logo" src={r.logo} alt="" loading="lazy" />}
                      <span className="st-name">{r.team}</span>
                      {standings.concluded &&
                        standings.groups.length === 1 &&
                        r.rank === 1 &&
                        ' 🏆'}
                    </td>
                    <td className="st-num">{r.record}</td>
                    <td className="st-num st-value">{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </>
  )
}

export default function LeaguePanel({ path, label }) {
  const [matches, setMatches] = useState(null)
  const [standings, setStandings] = useState(null)
  const [standingsFailed, setStandingsFailed] = useState(false)
  const [tournament, setTournament] = useState(null)
  const [season, setSeason] = useState('current')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let alive = true
    setMatches(null)
    setTournament(null)
    setSeason('current')
    setLoaded(false)

    const load = () => {
      Promise.all([
        fetchLeagueScoreboard(path, label).catch(() => ({ games: [] })),
        fetchTournament(path).catch(() => null),
      ]).then(([sb, tn]) => {
        if (!alive) return
        setMatches(sb.games)
        setTournament(tn)
        setLoaded(true)
      })
    }
    load()
    const timer = setInterval(load, 60_000)
    return () => {
      alive = false
      clearInterval(timer)
    }
  }, [path, label])

  useEffect(() => {
    let alive = true
    setStandings(null)
    setStandingsFailed(false)
    fetchStandings(path, season === 'current' ? undefined : Number(season))
      .then((s) => alive && setStandings(s))
      .catch(() => alive && setStandingsFailed(true))
    return () => {
      alive = false
    }
  }, [path, season])

  const historical = season !== 'current'
  const champion = historical
    ? standings?.concluded && standings.groups.length === 1
      ? standings.groups[0].rows[0].team
      : null
    : (tournament?.champion ??
      (standings?.concluded && standings.groups.length === 1
        ? standings.groups[0].rows[0].team
        : null))

  const thisYear = new Date().getFullYear()
  const seasonYears = Array.from({ length: 10 }, (_, i) => thisYear - i)

  // ESPN's scoreboard can return today's games, yesterday's results, or —
  // out of season — the next fixtures. Title the section by what's in it.
  const today = new Date().toDateString()
  const anyToday = (matches ?? []).some(
    (g) => new Date(g.date).toDateString() === today,
  )
  let matchesTitle = 'Matches'
  if (anyToday) matchesTitle = 'Today’s Matches'
  else if (matches?.length) {
    if (matches.every((g) => g.state === 'post')) matchesTitle = 'Latest Results'
    else if (matches.every((g) => g.state === 'pre')) matchesTitle = 'Upcoming Matches'
  }

  return (
    <div className="league-panel">
      {champion && (
        <div className="champion-banner">
          <span className="champion-cup">🏆</span>
          <span>
            {!historical && tournament?.champion
              ? `${label} Champions`
              : `${standings.seasonLabel} Champions`}
          </span>
          <strong>{champion}</strong>
        </div>
      )}

      <div className="league-grid">
        <section className="league-col">
          <h3 className="league-col-title">{matchesTitle}</h3>
          {!loaded ? (
            <p className="league-empty">Loading matches…</p>
          ) : matches.length === 0 ? (
            <p className="league-empty">No matches scheduled.</p>
          ) : (
            <div className="match-list">
              {matches.map((g) => (
                <MatchRow key={g.id} game={g} />
              ))}
            </div>
          )}

          {tournament && !historical && (
            <>
              <h3 className="league-col-title ko-title">Knockout Stage</h3>
              <KnockoutRounds rounds={tournament.rounds} />
            </>
          )}
        </section>

        <section className="league-col">
          <h3 className="league-col-title">
            {tournament && !historical ? 'Groups / League Phase' : 'Standings'}
            <select
              className="season-select"
              value={season}
              onChange={(e) => setSeason(e.target.value)}
            >
              <option value="current">Current season</option>
              {seasonYears.map((y) => (
                <option key={y} value={y}>
                  {seasonLabelFor(path, y)}
                </option>
              ))}
            </select>
          </h3>
          {standings ? (
            <StandingsTable standings={standings} compact={!!tournament && !historical} />
          ) : standingsFailed ? (
            <p className="league-empty">
              {historical
                ? `No standings available for that season of ${label}.`
                : `No standings available for ${label}.`}
            </p>
          ) : (
            <p className="league-empty">Loading standings…</p>
          )}
        </section>
      </div>
    </div>
  )
}
