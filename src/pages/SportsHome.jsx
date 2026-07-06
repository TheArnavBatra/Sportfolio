import { Link } from 'react-router-dom'
import TodayGamesTile from '../components/TodayGamesTile.jsx'

export default function SportsHome() {
  return (
    <div className="home">
      <div className="home-hero">
        <Link to="/" className="back-link">
          ← FinSport
        </Link>
        <h1 className="brand brand-sport" style={{ marginTop: 16 }}>
          Sports
        </h1>
        <p className="tagline">What are you here for?</p>
      </div>

      <div className="choice-grid">
        <Link to="/sports/news" className="choice-card choice-sports">
          <div className="choice-emoji">📰</div>
          <h2>News</h2>
          <p>
            Live headlines from 40+ leagues — pick your sports, search
            anything, updated every minute.
          </p>
          <span className="choice-cta">Read the latest →</span>
        </Link>

        <Link to="/sports/scores" className="choice-card choice-sports">
          <div className="choice-emoji">🏆</div>
          <h2>Scores</h2>
          <p>
            Dive into any league — matches, standings, knockout brackets and
            champions.
          </p>
          <span className="choice-cta">Check the action →</span>
        </Link>

        <TodayGamesTile />
      </div>
    </div>
  )
}
