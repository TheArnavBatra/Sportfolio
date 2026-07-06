import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import LeaguePanel from '../components/LeaguePanel.jsx'
import SectionTabs from '../components/SectionTabs.jsx'
import { SPORTS_TABS } from '../components/sportsTabs.js'
import { SPORTS } from '../data/sportsNews.js'
import { SPORT_FEEDS } from '../api/espn.js'

export default function SportsScores() {
  const [sport, setSport] = useState(null) // single sport id | null
  const [league, setLeague] = useState(null) // {path, tag} | null

  const pickSport = (id) => {
    setSport(sport === id ? null : id)
    setLeague(null)
  }

  const leagues = sport ? (SPORT_FEEDS[sport] ?? []) : []

  return (
    <div className="page page-wide">
      <PageHeader
        title="Scores & Standings"
        subtitle="Live games, league tables, brackets and champions"
        accent="sports"
        backTo="/sports"
      />
      <SectionTabs tabs={SPORTS_TABS} />

      <div className="chips-section">
        <div className="chips-header">
          <span className="chips-title">Pick a sport</span>
        </div>
        <div className="chips">
          {SPORTS.map((s) => (
            <button
              key={s.id}
              className={`chip ${sport === s.id ? 'chip-active' : ''}`}
              onClick={() => pickSport(s.id)}
            >
              <span className="chip-emoji">{s.emoji}</span>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {leagues.length > 0 && (
        <div className="league-bar">
          <span className="chips-title">Leagues</span>
          <div className="chips">
            {leagues.map((l) => (
              <button
                key={l.path}
                className={`chip ${league?.path === l.path ? 'chip-active' : ''}`}
                onClick={() => setLeague(league?.path === l.path ? null : l)}
              >
                {l.tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {league ? (
        <LeaguePanel path={league.path} label={league.tag} />
      ) : (
        <p className="empty-state">
          {sport
            ? 'Pick a league above to see matches, tables and brackets.'
            : 'Pick a sport above to get started.'}
        </p>
      )}
    </div>
  )
}
