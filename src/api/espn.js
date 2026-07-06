// ESPN's public site API — free, no key, CORS-enabled.
// Each sport maps to one or more league feeds so coverage is as broad as possible.

const BASE = 'https://site.api.espn.com/apis/site/v2/sports'

export const SPORT_FEEDS = {
  football: [
    { path: 'football/nfl', tag: 'NFL' },
    { path: 'football/college-football', tag: 'College FB' },
    { path: 'football/ufl', tag: 'UFL' },
  ],
  basketball: [
    { path: 'basketball/nba', tag: 'NBA' },
    { path: 'basketball/wnba', tag: 'WNBA' },
    { path: 'basketball/mens-college-basketball', tag: 'College BB' },
    { path: 'basketball/womens-college-basketball', tag: 'College WBB' },
  ],
  soccer: [
    { path: 'soccer/fifa.world', tag: 'World Cup' },
    { path: 'soccer/fifa.wwc', tag: "Women's World Cup" },
    { path: 'soccer/eng.1', tag: 'Premier League' },
    { path: 'soccer/esp.1', tag: 'LaLiga' },
    { path: 'soccer/ita.1', tag: 'Serie A' },
    { path: 'soccer/ger.1', tag: 'Bundesliga' },
    { path: 'soccer/fra.1', tag: 'Ligue 1' },
    { path: 'soccer/uefa.champions', tag: 'Champions League' },
    { path: 'soccer/uefa.europa', tag: 'Europa League' },
    { path: 'soccer/usa.1', tag: 'MLS' },
    { path: 'soccer/usa.nwsl', tag: 'NWSL' },
    { path: 'soccer/mex.1', tag: 'Liga MX' },
    { path: 'soccer/eng.2', tag: 'Championship' },
    { path: 'soccer/por.1', tag: 'Primeira Liga' },
    { path: 'soccer/ned.1', tag: 'Eredivisie' },
  ],
  baseball: [
    { path: 'baseball/mlb', tag: 'MLB' },
    { path: 'baseball/college-baseball', tag: 'College Baseball' },
    { path: 'baseball/college-softball', tag: 'Softball' },
  ],
  tennis: [
    { path: 'tennis/atp', tag: 'ATP' },
    { path: 'tennis/wta', tag: 'WTA' },
  ],
  cricket: [{ path: 'cricket/8048', tag: 'Cricket' }],
  motorsport: [
    { path: 'racing/f1', tag: 'Formula 1' },
    { path: 'racing/nascar-premier', tag: 'NASCAR' },
    { path: 'racing/irl', tag: 'IndyCar' },
  ],
  hockey: [
    { path: 'hockey/nhl', tag: 'NHL' },
    { path: 'hockey/mens-college-hockey', tag: 'College Hockey' },
  ],
  golf: [
    { path: 'golf/pga', tag: 'PGA Tour' },
    { path: 'golf/lpga', tag: 'LPGA' },
    { path: 'golf/liv', tag: 'LIV Golf' },
  ],
  mma: [
    { path: 'mma/ufc', tag: 'UFC' },
    { path: 'mma/pfl', tag: 'PFL' },
  ],
  rugby: [
    { path: 'rugby/164205', tag: 'Rugby Union' },
    { path: 'rugby-league/3', tag: 'Rugby League' },
  ],
  lacrosse: [{ path: 'lacrosse/pll', tag: 'Lacrosse' }],
  volleyball: [
    { path: 'volleyball/mens-college-volleyball', tag: 'Volleyball' },
  ],
}

// Major leagues shown in the "Today's Games" sidebar.
export const SCOREBOARD_LEAGUES = [
  { path: 'soccer/fifa.world', label: 'World Cup' },
  { path: 'baseball/mlb', label: 'MLB' },
  { path: 'basketball/nba', label: 'NBA' },
  { path: 'basketball/wnba', label: 'WNBA' },
  { path: 'football/nfl', label: 'NFL' },
  { path: 'hockey/nhl', label: 'NHL' },
  { path: 'soccer/eng.1', label: 'Premier League' },
  { path: 'soccer/usa.1', label: 'MLS' },
]

const STATE_ORDER = { in: 0, pre: 1, post: 2 }

function mapEvent(event) {
  const status = event.status?.type ?? {}
  const competitors = event.competitions?.[0]?.competitors ?? []
  return {
    id: event.id,
    date: event.date,
    state: status.state ?? 'pre', // pre | in | post
    detail: status.shortDetail ?? '',
    teams: competitors.map((c) => ({
      abbr: c.team?.abbreviation ?? c.team?.shortDisplayName ?? '?',
      name: c.team?.shortDisplayName ?? c.team?.displayName ?? '?',
      logo: c.team?.logo ?? null,
      score: c.score ?? '',
      winner: c.winner ?? false,
    })),
  }
}

async function fetchScoreboard(league, dates) {
  const query = dates ? `?dates=${dates}` : ''
  const res = await fetch(`${BASE}/${league.path}/scoreboard${query}`)
  if (!res.ok) throw new Error(`${league.path}: ${res.status}`)
  const data = await res.json()
  const games = (data.events ?? []).map(mapEvent)
  games.sort((a, b) => STATE_ORDER[a.state] - STATE_ORDER[b.state])
  return { league: league.label, games }
}

// Today's date as YYYYMMDD in the viewer's timezone.
function localYMD() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
}

// Cup competitions (Champions League, World Cup, …) publish a calendar of
// stages. Fetch every knockout round's matches so the bracket progression
// is visible, and pull the champion off a completed final.
export async function fetchTournament(path) {
  const res = await fetch(`${BASE}/${path}/scoreboard`)
  if (!res.ok) return null
  const data = await res.json()
  const calendar = data.leagues?.[0]?.calendar ?? []
  const entries = calendar.flatMap((c) =>
    c && typeof c === 'object' && Array.isArray(c.entries) ? c.entries : [],
  )
  const knockout = entries.filter(
    (e) => !/group|league phase/i.test(e.label ?? ''),
  )
  if (knockout.length === 0) return null

  const fmt = (iso) => iso.slice(0, 10).replaceAll('-', '')
  const rounds = await Promise.all(
    knockout.map(async (e) => {
      try {
        const r = await fetch(
          `${BASE}/${path}/scoreboard?dates=${fmt(e.startDate)}-${fmt(e.endDate)}`,
        )
        if (!r.ok) return null
        const d = await r.json()
        // Adjacent rounds share a boundary date — treat the end as exclusive
        // so a match never shows up in two rounds.
        const games = (d.events ?? [])
          .map(mapEvent)
          .filter(
            (g) =>
              new Date(g.date) >= new Date(e.startDate) &&
              new Date(g.date) < new Date(e.endDate),
          )
        games.sort((a, b) => new Date(a.date) - new Date(b.date))
        const now = new Date()
        return {
          label: e.label,
          games,
          current: new Date(e.startDate) <= now && now <= new Date(e.endDate),
        }
      } catch {
        return null
      }
    }),
  )
  const played = rounds.filter((r) => r && r.games.length > 0)
  if (played.length === 0) return null

  let champion = null
  const final = played.find((r) => /^final$/i.test(r.label.trim()))
  const finalGame = final?.games.find((g) => g.state === 'post')
  const winner = finalGame?.teams.find((t) => t.winner)
  if (winner) champion = winner.name

  return { rounds: played, champion }
}

// Games across major leagues. Asks ESPN for TODAY explicitly — the default
// scoreboard lags on yesterday until mid-morning and returns future fixtures
// out of season. Leagues with nothing today fall back to their next few
// upcoming games (rendered with an explicit date). Failing feeds and truly
// empty leagues are dropped.
export async function fetchScoreboards() {
  const today = localYMD()
  const results = await Promise.all(
    SCOREBOARD_LEAGUES.map(async (l) => {
      try {
        const todayBoard = await fetchScoreboard(l, today)
        if (todayBoard.games.length > 0) return todayBoard
        // Nothing today — look at the default feed for upcoming fixtures.
        const fallback = await fetchScoreboard(l)
        const upcoming = fallback.games
          .filter((g) => g.state === 'pre' && new Date(g.date) > new Date())
          .sort((a, b) => new Date(a.date) - new Date(b.date))
          .slice(0, 3)
        return { ...fallback, games: upcoming }
      } catch {
        return null
      }
    }),
  )
  return results.filter((r) => r && r.games.length > 0)
}

// Matches for one specific league (used by the per-league panel).
// Prefer today's slate; if the league has nothing today, fall back to
// ESPN's default feed (latest results / next fixtures).
export async function fetchLeagueScoreboard(path, label) {
  const todayBoard = await fetchScoreboard({ path, label }, localYMD())
  if (todayBoard.games.length > 0) return todayBoard
  return fetchScoreboard({ path, label })
}

const statOf = (entry, name) =>
  entry.stats?.find((s) => s.name === name)?.displayValue

function parseStandings(data, path) {
  // Soccer and hockey tables rank by points; other US leagues by win %.
  const soccer = path.startsWith('soccer')
  const pointsBased = soccer || path.startsWith('hockey')
  const groups = (data.children ?? [])
    .map((child) => {
      // Entries can arrive unsorted (e.g. World Cup groups) — order by
      // ESPN's rank stat, falling back to points / win %.
      const entries = [...(child.standings?.entries ?? [])].sort((a, b) => {
        const byRank = Number(statOf(a, 'rank')) - Number(statOf(b, 'rank'))
        if (!Number.isNaN(byRank) && byRank !== 0) return byRank
        const score = (e) =>
          Number(statOf(e, 'points') ?? statOf(e, 'winPercent') ?? 0)
        return score(b) - score(a)
      })
      return {
      name: child.name ?? '',
      rows: entries.map((e, i) => {
        return {
          rank: Number(statOf(e, 'rank')) || i + 1,
          team: e.team?.shortDisplayName ?? e.team?.displayName ?? '?',
          logo: e.team?.logos?.[0]?.href ?? null,
          gp: statOf(e, 'gamesPlayed'),
          record: soccer
            ? `${statOf(e, 'wins') ?? 0}-${statOf(e, 'ties') ?? 0}-${statOf(e, 'losses') ?? 0}`
            : `${statOf(e, 'wins') ?? 0}-${statOf(e, 'losses') ?? 0}`,
          value: pointsBased ? statOf(e, 'points') : statOf(e, 'winPercent'),
          valueLabel: pointsBased ? 'PTS' : 'PCT',
          // Qualification zone marker (e.g. green = Champions League spots)
          note: e.note ? { color: e.note.color, label: e.note.description } : null,
        }
      }),
      }
    })
    .filter((g) => g.rows.length > 0)
  return groups
}

const groupsHavePlay = (groups) =>
  groups.some((g) => g.rows.some((r) => Number(r.gp) > 0))

// Soccer seasons span two calendar years ("2025–26"); US leagues use one.
export function seasonLabelFor(path, year) {
  return path.startsWith('soccer')
    ? `${year}–${String(year + 1).slice(2)}`
    : String(year)
}

// League standings. Pass a season year to fetch a specific historical
// season. Without one: current season, falling back to last season's final
// table (flagged as concluded so the UI can crown the champion) when the
// new season hasn't started yet.
export async function fetchStandings(path, season) {
  if (season) {
    const res = await fetch(
      `https://site.api.espn.com/apis/v2/sports/${path}/standings?season=${season}`,
    )
    if (!res.ok) throw new Error(`${path} standings ${season}: ${res.status}`)
    const groups = parseStandings(await res.json(), path)
    if (groups.length === 0 || !groupsHavePlay(groups)) {
      throw new Error(`no standings for ${season}`)
    }
    return {
      groups,
      concluded: season < new Date().getFullYear(),
      seasonLabel: seasonLabelFor(path, season),
    }
  }

  const res = await fetch(
    `https://site.api.espn.com/apis/v2/sports/${path}/standings`,
  )
  if (!res.ok) throw new Error(`${path} standings: ${res.status}`)
  const current = parseStandings(await res.json(), path)
  if (current.length > 0 && groupsHavePlay(current)) {
    return { groups: current, concluded: false, seasonLabel: null }
  }

  const lastYear = new Date().getFullYear() - 1
  const prevRes = await fetch(
    `https://site.api.espn.com/apis/v2/sports/${path}/standings?season=${lastYear}`,
  )
  if (prevRes.ok) {
    const prev = parseStandings(await prevRes.json(), path)
    if (groupsHavePlay(prev)) {
      return {
        groups: prev,
        concluded: true,
        seasonLabel: seasonLabelFor(path, lastYear),
      }
    }
  }
  if (current.length === 0) throw new Error('no standings')
  return { groups: current, concluded: false, seasonLabel: null }
}

// Kickoff time for a game that hasn't started, in the viewer's timezone —
// "4:00 PM" if it's today, otherwise "Jul 9, 2026 · 4:00 PM".
export function kickoffLabel(iso) {
  const d = new Date(iso)
  const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  if (d.toDateString() === new Date().toDateString()) return time
  const date = d.toLocaleDateString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  return `${date} · ${time}`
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
  const res = await fetch(`${BASE}/${feed.path}/news?limit=50`)
  if (!res.ok) throw new Error(`${feed.path}: ${res.status}`)
  const data = await res.json()
  // ESPN's cricket feed mixes in Hindi articles whose text arrives
  // double-encoded and unreadable ("à¤®à¥…") — drop those.
  const readable = (data.articles ?? []).filter(
    (a) => !/à[¤¥]/.test(`${a.headline}${a.description ?? ''}`),
  )
  return readable.map((a) => ({
    sport,
    tag: feed.tag,
    headline: a.headline,
    summary: a.description ?? '',
    published: a.published,
    url: a.links?.web?.href ?? null,
    image:
      a.images?.find((img) => img.url?.startsWith('http'))?.url ?? null,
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
