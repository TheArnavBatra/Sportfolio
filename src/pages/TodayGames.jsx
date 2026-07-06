import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import Scoreboard from '../components/Scoreboard.jsx'
import SectionTabs from '../components/SectionTabs.jsx'
import { SPORTS_TABS } from '../components/sportsTabs.js'
import { fetchScoreboards } from '../api/espn.js'

export default function TodayGames() {
  const [boards, setBoards] = useState(null)

  useEffect(() => {
    let alive = true
    const load = () =>
      fetchScoreboards()
        .then((b) => alive && setBoards(b))
        .catch(() => alive && setBoards([]))
    load()
    const timer = setInterval(load, 60_000)
    return () => {
      alive = false
      clearInterval(timer)
    }
  }, [])

  const liveCount =
    boards?.flatMap((b) => b.games).filter((g) => g.state === 'in').length ?? 0

  return (
    <div className="page page-wide">
      <PageHeader
        title="Today’s Games"
        subtitle={
          liveCount > 0
            ? `${liveCount} game${liveCount === 1 ? '' : 's'} live right now — scores update every minute`
            : 'Live scores and today’s schedule across the major leagues'
        }
        accent="sports"
        backTo="/sports"
      />
      <SectionTabs tabs={SPORTS_TABS} />

      <div className="scores-overview">
        {boards === null ? (
          <p className="empty-state">Loading today’s games…</p>
        ) : boards.length === 0 ? (
          <p className="empty-state">No games happening today.</p>
        ) : (
          <Scoreboard boards={boards} title="Live & Upcoming" />
        )}
      </div>
    </div>
  )
}
