import { Link } from 'react-router-dom'

export default function PageHeader({ title, subtitle, accent }) {
  return (
    <header className="page-header">
      <Link to="/" className="back-link">
        ← FinSport
      </Link>
      <h1 className={`page-title accent-${accent}`}>{title}</h1>
      <p className="page-subtitle">{subtitle}</p>
    </header>
  )
}
