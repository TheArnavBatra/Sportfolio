import { Link } from 'react-router-dom'
import TodayGamesTile from '../components/TodayGamesTile.jsx'

export default function Home() {
  return (
    <div className="home">
      <div className="home-hero">
        <h1 className="brand">
          Fin<span className="brand-sport">Sport</span>
        </h1>
        <p className="tagline">
          Your world of sports and markets, in one place. Pick a side.
        </p>
      </div>

      <div className="choice-grid">
        <Link to="/sports" className="choice-card choice-sports">
          <div className="choice-emoji">🏆</div>
          <h2>Sports</h2>
          <p>
            News or live scores — headlines, tables, brackets and champions
            from every league you care about.
          </p>
          <span className="choice-cta">Enter the arena →</span>
        </Link>

        <Link to="/finance" className="choice-card choice-finance">
          <div className="choice-emoji">📊</div>
          <h2>Finance</h2>
          <p>
            Markets, stocks, crypto and the economy — the news that moves your
            money.
          </p>
          <span className="choice-cta">See the markets →</span>
        </Link>

        <TodayGamesTile />
      </div>

      <footer className="home-footer">
        Choose your sports and topics inside — your picks are saved.
      </footer>
    </div>
  )
}
