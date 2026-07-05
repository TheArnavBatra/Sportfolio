// ESPN's public site API — free, no key, CORS-enabled.
// Each sport maps to one or more league feeds so coverage is as broad as possible.

const BASE = 'https://site.api.espn.com/apis/site/v2/sports'

export const SPORT_FEEDS = {
  football: [
    { path: 'football/nfl', tag: 'NFL' },
    { path: 'football/college-football', tag: 'College FB' },
  ],
  basketball: [
    { path: 'basketball/nba', tag: 'NBA' },
    { path: 'basketball/wnba', tag: 'WNBA' },
    { path: 'basketball/mens-college-basketball', tag: 'College BB' },
  ],
  soccer: [
    { path: 'soccer/eng.1', tag: 'Premier League' },
    { path: 'soccer/esp.1', tag: 'LaLiga' },
    { path: 'soccer/ita.1', tag: 'Serie A' },
    { path: 'soccer/ger.1', tag: 'Bundesliga' },
    { path: 'soccer/uefa.champions', tag: 'Champions League' },
    { path: 'soccer/usa.1', tag: 'MLS' },
  ],
  baseball: [
    { path: 'baseball/mlb', tag: 'MLB' },
    { path: 'baseball/college-baseball', tag: 'College Baseball' },
  ],
  tennis: [
    { path: 'tennis/atp', tag: 'ATP' },
    { path: 'tennis/wta', tag: 'WTA' },
  ],
  cricket: [{ path: 'cricket/8048', tag: 'Cricket' }],
  motorsport: [
    { path: 'racing/f1', tag: 'Formula 1' },
    { path: 'racing/nascar-premier', tag: 'NASCAR' },
  ],
  hockey: [{ path: 'hockey/nhl', tag: 'NHL' }],
  golf: [
    { path: 'golf/pga', tag: 'PGA Tour' },
    { path: 'golf/lpga', tag: 'LPGA' },
  ],
  mma: [{ path: 'mma/ufc', tag: 'UFC' }],
}

export function timeAgo(iso) {
  const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

async function fetchFeed(sport, feed) {
  const res = await fetch(`${BASE}/${feed.path}/news?limit=20`)
  if (!res.ok) throw new Error(`${feed.path}: ${res.status}`)
  const data = await res.json()
  return (data.articles ?? []).map((a) => ({
    sport,
    tag: feed.tag,
    headline: a.headline,
    summary: a.description ?? '',
    published: a.published,
    url: a.links?.web?.href ?? null,
    image: a.images?.[0]?.url ?? null,
    source: 'ESPN',
  }))
}

// Fetch news for the given sport ids (all sports if the list is empty).
// Feeds that fail are skipped so one bad league never blanks the page.
export async function fetchSportsNews(sportIds) {
  const sports =
    sportIds.length > 0 ? sportIds : Object.keys(SPORT_FEEDS)

  const jobs = sports.flatMap((sport) =>
    (SPORT_FEEDS[sport] ?? []).map((feed) =>
      fetchFeed(sport, feed).catch(() => []),
    ),
  )
  const results = (await Promise.all(jobs)).flat()

  if (results.length === 0) {
    throw new Error('Could not load news — check your internet connection.')
  }

  // The same story often appears in several league feeds — keep one copy.
  const seen = new Set()
  const unique = results.filter((a) => {
    const key = a.url ?? a.headline
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  unique.sort((a, b) => new Date(b.published) - new Date(a.published))
  return unique.map((a, i) => ({ ...a, id: i }))
}
