import { useCallback, useEffect, useRef, useState } from 'react'
import PageHeader from '../components/PageHeader.jsx'
import FilterChips from '../components/FilterChips.jsx'
import NewsCard from '../components/NewsCard.jsx'
import SearchBar, { matchesSearch } from '../components/SearchBar.jsx'
import SectionTabs from '../components/SectionTabs.jsx'
import { SPORTS_TABS } from '../components/sportsTabs.js'
import { SPORTS } from '../data/sportsNews.js'
import { fetchSportsNews } from '../api/espn.js'

const STORAGE_KEY = 'finsport.selectedSports'
const REFRESH_MS = 60_000

export default function SportsNews() {
  const [selected, setSelected] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
      const valid = new Set(SPORTS.map((s) => s.id))
      return stored.filter((id) => valid.has(id))
    } catch {
      return []
    }
  })
  const [articles, setArticles] = useState([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('loading') // loading | live | error
  const [lastUpdated, setLastUpdated] = useState(null)
  const selectedRef = useRef(selected)
  selectedRef.current = selected

  const load = useCallback(async (isBackground = false) => {
    if (!isBackground) setStatus('loading')
    try {
      const news = await fetchSportsNews(selectedRef.current)
      setArticles(news)
      setStatus('live')
      setLastUpdated(new Date())
    } catch {
      // A failed background refresh keeps showing the articles we already have.
      if (!isBackground) setStatus('error')
    }
  }, [])

  useEffect(() => {
    load()
    const timer = setInterval(() => load(true), REFRESH_MS)
    return () => clearInterval(timer)
  }, [load, selected])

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

  const visible = articles.filter((a) => matchesSearch(a, search))

  return (
    <div className="page">
      <PageHeader
        title="Sports News"
        subtitle="Live headlines from every league, updated every minute"
        accent="sports"
        backTo="/sports"
      />
      <SectionTabs tabs={SPORTS_TABS} />
      <FilterChips
        options={SPORTS}
        selected={selected}
        onToggle={toggle}
        onClear={() => update([])}
      />

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search teams, players, leagues…"
      />

      <div className="feed-status">
        {status === 'live' && (
          <>
            <span className="live-dot" /> Live · {visible.length} stories
            {lastUpdated && (
              <span className="updated-at">
                updated{' '}
                {lastUpdated.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            )}
          </>
        )}
        {status === 'loading' && 'Loading the latest headlines…'}
        <button className="refresh-btn" onClick={() => load()}>
          Refresh
        </button>
      </div>

      <div className="feed">
        {status === 'error' ? (
          <p className="empty-state">
            Couldn’t reach the news feed. Check your connection and hit
            Refresh.
          </p>
        ) : status === 'loading' && articles.length === 0 ? (
          Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="news-card skeleton-card">
              <div className="skeleton skeleton-image" />
              <div className="news-body">
                <div className="skeleton skeleton-line" style={{ width: '30%' }} />
                <div className="skeleton skeleton-line skeleton-title" />
                <div className="skeleton skeleton-line" style={{ width: '90%' }} />
                <div className="skeleton skeleton-line" style={{ width: '60%' }} />
              </div>
            </div>
          ))
        ) : visible.length === 0 ? (
          <p className="empty-state">
            {search
              ? `No stories matching “${search}”.`
              : 'No stories for that selection yet.'}
          </p>
        ) : (
          visible.map((a) => <NewsCard key={a.url ?? a.id} article={a} />)
        )}
      </div>
    </div>
  )
}
