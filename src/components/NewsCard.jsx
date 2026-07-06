import { timeAgo } from '../api/espn.js'

export default function NewsCard({ article }) {
  const time = article.published ? timeAgo(article.published) : article.time

  const body = (
    <>
      {article.image && (
        <img
          className="news-image"
          src={article.image}
          alt=""
          loading="lazy"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
      )}
      <div className="news-body">
        <div className="news-meta">
          <span className="news-tag">{article.tag}</span>
          <span className="news-time">{time}</span>
        </div>
        <h3 className="news-headline">{article.headline}</h3>
        <p className="news-summary">{article.summary}</p>
        <div className="news-source">{article.source}</div>
      </div>
    </>
  )

  if (article.url) {
    return (
      <a
        className="news-card news-card-link"
        href={article.url}
        target="_blank"
        rel="noreferrer"
      >
        {body}
      </a>
    )
  }
  return <article className="news-card">{body}</article>
}
