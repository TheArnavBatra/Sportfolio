import { Link } from 'react-router-dom'

export default function PageHeader({ title, subtitle, accent, backTo = '/' }) {
  return (
    <header className="page-header">
      <Link to={backTo} className="back-link">
        ← {backTo === '/' ? 'FinSport' : 'Back'}
      </Link>
      <h1 className={`page-title accent-${accent}`}>{title}</h1>
      <p className="page-subtitle">{subtitle}</p>
    </header>
  )
}
