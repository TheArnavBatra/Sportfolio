export default function NewsCard({ article }) {
  return (
    <article className="news-card">
      <div className="news-meta">
        <span className="news-tag">{article.tag}</span>
        <span className="news-time">{article.time}</span>
      </div>
      <h3 className="news-headline">{article.headline}</h3>
      <p className="news-summary">{article.summary}</p>
      <div className="news-source">{article.source}</div>
    </article>
  )
}
