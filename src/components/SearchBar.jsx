export default function SearchBar({ value, onChange, placeholder }) {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        className="search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </div>
  )
}

export function matchesSearch(article, query) {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return [article.headline, article.summary, article.tag]
    .join(' ')
    .toLowerCase()
    .includes(q)
}
