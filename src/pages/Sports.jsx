import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import FilterChips from '../components/FilterChips.jsx'
import NewsCard from '../components/NewsCard.jsx'
import { SPORTS, SPORTS_NEWS } from '../data/sportsNews.js'

const STORAGE_KEY = 'finsport.selectedSports'

export default function Sports() {
  const [selected, setSelected] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    } catch {
      return []
    }
  })

  const update = (next) => {
    setSelected(next)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  }

  const toggle = (id) =>
    update(
      selected.includes(id)
        ? selected.filter((s) => s !== id)
        : [...selected, id],
    )

  const visible =
    selected.length === 0
      ? SPORTS_NEWS
      : SPORTS_NEWS.filter((a) => selected.includes(a.sport))

  return (
    <div className="page">
      <PageHeader
        title="Sports"
        subtitle="Everything happening in the sporting world right now"
        accent="sports"
      />
      <FilterChips
        options={SPORTS}
        selected={selected}
        onToggle={toggle}
        onClear={() => update([])}
      />
      <div className="feed">
        {visible.length === 0 ? (
          <p className="empty-state">No stories for that selection yet.</p>
        ) : (
          visible.map((a) => <NewsCard key={a.id} article={a} />)
        )}
      </div>
    </div>
  )
}
