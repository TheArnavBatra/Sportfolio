import { useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import FilterChips from '../components/FilterChips.jsx'
import NewsCard from '../components/NewsCard.jsx'
import SearchBar, { matchesSearch } from '../components/SearchBar.jsx'
import { FINANCE_TOPICS, FINANCE_NEWS, TICKER_TAPE } from '../data/financeNews.js'

const STORAGE_KEY = 'finsport.selectedTopics'

function TickerTape() {
  const items = [...TICKER_TAPE, ...TICKER_TAPE] // duplicated for seamless loop
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-symbol">{t.symbol}</span>
            <span className="ticker-price">{t.price}</span>
            <span className={t.change >= 0 ? 'ticker-up' : 'ticker-down'}>
              {t.change >= 0 ? '▲' : '▼'} {Math.abs(t.change).toFixed(2)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Finance() {
  const [search, setSearch] = useState('')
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

  const byTopic =
    selected.length === 0
      ? FINANCE_NEWS
      : FINANCE_NEWS.filter((a) => selected.includes(a.topic))
  const visible = byTopic.filter((a) => matchesSearch(a, search))

  return (
    <div className="page">
      <TickerTape />
      <PageHeader
        title="Finance"
        subtitle="Markets, stocks and the stories moving your money"
        accent="finance"
      />
      <FilterChips
        options={FINANCE_TOPICS}
        selected={selected}
        onToggle={toggle}
        onClear={() => update([])}
      />
      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search stocks, companies, topics…"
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
