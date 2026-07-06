import { NavLink } from 'react-router-dom'

export default function SectionTabs({ tabs }) {
  return (
    <nav className="section-tabs">
      {tabs.map((t) => (
        <NavLink
          key={t.to}
          to={t.to}
          className={({ isActive }) =>
            `section-tab ${isActive ? 'section-tab-active' : ''}`
          }
        >
          {t.label}
        </NavLink>
      ))}
    </nav>
  )
}
