import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import {
  LEAGUES,
  LEAGUE_COLORS,
  VENUES,
  type League,
  venuesByLeague,
} from './data/venues'
import { TourMap } from './components/TourMap'
import { estimateCosts, money, TIER_PRESETS, type BudgetTier } from './planner/costs'
import { optimizeTour, startMetroOptions, type TravelMode } from './planner/route'
import './App.css'

const MODE_LABEL: Record<TravelMode, string> = {
  walk_transit: 'Local',
  drive: 'Drive',
  flight: 'Fly',
}

export default function App() {
  const [leagues, setLeagues] = useState<League[]>([...LEAGUES])
  const [tier, setTier] = useState<BudgetTier>('standard')
  const [startMetro, setStartMetro] = useState<string>('')
  const [activeOrder, setActiveOrder] = useState<number | null>(1)
  const [playing, setPlaying] = useState(false)
  const [panel, setPanel] = useState<'itinerary' | 'travel' | 'costs'>('itinerary')

  const selected = useMemo(() => venuesByLeague(leagues), [leagues])
  const metros = useMemo(() => startMetroOptions(selected), [selected])

  const tour = useMemo(
    () => optimizeTour(selected, startMetro || null),
    [selected, startMetro],
  )

  const costs = useMemo(() => estimateCosts(tour, TIER_PRESETS[tier]), [tour, tier])

  useEffect(() => {
    if (!playing || tour.stops.length === 0) return
    const id = window.setInterval(() => {
      setActiveOrder((prev) => {
        const next = (prev ?? 0) + 1
        return next > tour.stops.length ? 1 : next
      })
    }, 900)
    return () => window.clearInterval(id)
  }, [playing, tour.stops.length])

  useEffect(() => {
    setActiveOrder(tour.stops.length ? 1 : null)
  }, [tour])

  function toggleLeague(league: League) {
    setLeagues((prev) => {
      if (prev.includes(league)) {
        if (prev.length === 1) return prev
        return prev.filter((l) => l !== league)
      }
      return [...prev, league]
    })
  }

  const activeStop = tour.stops.find((s) => s.order === activeOrder) ?? null
  const hopToNext = useMemo(() => {
    if (!activeStop) return null
    const idx = tour.metros.findIndex((m) => m.metro === activeStop.venue.metro)
    if (idx < 0 || idx >= tour.hops.length) return null
    // Only show hop when leaving the metro (last team in that metro)
    const metro = tour.metros[idx]
    const last = metro.venues[metro.venues.length - 1]
    if (last.id !== activeStop.venue.id) return null
    return tour.hops[idx] ?? null
  }, [activeStop, tour])

  return (
    <div className="app">
      <div className="atmosphere" aria-hidden />
      <header className="top">
        <div className="brand-block">
          <p className="brand">Stadium Circuit</p>
          <h1>Visit every major sports team</h1>
          <p className="lede">
            Optimized route across {selected.length} NFL · NBA · MLB · NHL home venues with rough
            trip costs and the best way to get between stops.
          </p>
        </div>
        <div className="hero-stats">
          <div>
            <span className="stat-label">Stops</span>
            <strong>{tour.stops.length}</strong>
          </div>
          <div>
            <span className="stat-label">Metros</span>
            <strong>{tour.metros.length}</strong>
          </div>
          <div>
            <span className="stat-label">Road / air</span>
            <strong>{Math.round(tour.totalMiles).toLocaleString()} mi</strong>
          </div>
          <div>
            <span className="stat-label">Rough total</span>
            <strong>{money(costs.total)}</strong>
          </div>
        </div>
      </header>

      <section className="controls">
        <div className="league-toggles">
          {LEAGUES.map((league) => {
            const on = leagues.includes(league)
            const count = VENUES.filter((v) => v.league === league).length
            return (
              <button
                key={league}
                type="button"
                className={on ? 'league on' : 'league'}
                style={{ '--league': LEAGUE_COLORS[league] } as CSSProperties}
                onClick={() => toggleLeague(league)}
              >
                <span className="dot" />
                {league}
                <em>{count}</em>
              </button>
            )
          })}
        </div>

        <label className="field">
          Start metro
          <select value={startMetro} onChange={(e) => setStartMetro(e.target.value)}>
            <option value="">Auto (shortest path)</option>
            {metros.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          Spend style
          <select value={tier} onChange={(e) => setTier(e.target.value as BudgetTier)}>
            <option value="budget">Budget</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </select>
        </label>

        <div className="playback">
          <button type="button" className="primary" onClick={() => setPlaying((p) => !p)}>
            {playing ? 'Pause tour' : 'Simulate tour'}
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveOrder((o) => Math.max(1, (o ?? 1) - 1))
            }
          >
            Prev
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveOrder((o) => Math.min(tour.stops.length, (o ?? 0) + 1))
            }
          >
            Next
          </button>
        </div>
      </section>

      <main className="stage">
        <div className="map-shell">
          <TourMap
            tour={tour}
            activeOrder={activeOrder}
            onSelectStop={(order) => {
              setPlaying(false)
              setActiveOrder(order)
            }}
            visibleLeagues={leagues}
          />
          {activeStop && (
            <aside className="active-card">
              <p className="eyebrow">
                Stop {activeStop.order} · {activeStop.venue.league}
              </p>
              <h2>{activeStop.venue.team}</h2>
              <p>
                {activeStop.venue.venue}
                <br />
                {activeStop.venue.city}, {activeStop.venue.state}
                {activeStop.venue.country === 'Canada' ? ', Canada' : ''}
              </p>
              <p className="ticket">
                ~{money(activeStop.venue.avgTicket * TIER_PRESETS[tier].ticketMultiplier)} ticket ·{' '}
                {activeStop.venue.metro} · fly via {activeStop.venue.airport}
              </p>
              {hopToNext && (
                <p className="next-hop">
                  <strong>{MODE_LABEL[hopToNext.mode]}</strong> to {hopToNext.toMetro}:{' '}
                  {hopToNext.advice}
                </p>
              )}
            </aside>
          )}
        </div>

        <div className="side">
          <div className="tabs">
            {(['itinerary', 'travel', 'costs'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={panel === tab ? 'tab on' : 'tab'}
                onClick={() => setPanel(tab)}
              >
                {tab === 'itinerary' ? 'Itinerary' : tab === 'travel' ? 'Travel legs' : 'Costs'}
              </button>
            ))}
          </div>

          {panel === 'itinerary' && (
            <ol className="itinerary">
              {tour.metros.map((metro) => (
                <li key={metro.metro} className="metro-block">
                  <header>
                    <h3>{metro.metro}</h3>
                    <span>
                      {metro.venues.length} team{metro.venues.length > 1 ? 's' : ''} · {metro.airport}
                    </span>
                  </header>
                  <ul>
                    {metro.venues.map((v) => {
                      const stop = tour.stops.find((s) => s.venue.id === v.id)!
                      return (
                        <li key={v.id}>
                          <button
                            type="button"
                            className={activeOrder === stop.order ? 'stop on' : 'stop'}
                            onClick={() => {
                              setPlaying(false)
                              setActiveOrder(stop.order)
                            }}
                          >
                            <span className="num">{stop.order}</span>
                            <span>
                              <strong>{v.shortName}</strong>
                              <small>
                                {v.league} · {v.venue}
                              </small>
                            </span>
                            <em>{money(v.avgTicket * TIER_PRESETS[tier].ticketMultiplier)}</em>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </li>
              ))}
            </ol>
          )}

          {panel === 'travel' && (
            <ul className="travel-list">
              {tour.hops.map((hop, i) => (
                <li key={`${hop.fromMetro}-${hop.toMetro}-${i}`}>
                  <div className="mode-pill" data-mode={hop.mode}>
                    {MODE_LABEL[hop.mode]}
                  </div>
                  <div>
                    <strong>
                      {hop.fromMetro} → {hop.toMetro}
                    </strong>
                    <p>{hop.advice}</p>
                    <small>
                      {Math.round(hop.miles)} mi · ~{hop.hours.toFixed(1)} h ·{' '}
                      {hop.mode === 'flight'
                        ? `${hop.fromAirport}→${hop.toAirport}`
                        : 'surface'}
                    </small>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {panel === 'costs' && (
            <div className="costs">
              <p className="disclaimer">
                Rough planning estimates from published average ticket prices and typical lodging /
                travel rates — not live quotes. Label: CLAIMED averages + SYNTHETIC trip model.
              </p>
              <dl>
                <div>
                  <dt>Tickets ({costs.games} games)</dt>
                  <dd>{money(costs.tickets)}</dd>
                </div>
                <div>
                  <dt>Lodging ({costs.nights} nights)</dt>
                  <dd>{money(costs.lodging)}</dd>
                </div>
                <div>
                  <dt>Food ({costs.days} days)</dt>
                  <dd>{money(costs.food)}</dd>
                </div>
                <div>
                  <dt>Ground / local</dt>
                  <dd>{money(costs.ground)}</dd>
                </div>
                <div>
                  <dt>Flights</dt>
                  <dd>{money(costs.flights)}</dd>
                </div>
                <div className="total">
                  <dt>Estimated total</dt>
                  <dd>{money(costs.total)}</dd>
                </div>
                <div>
                  <dt>Per game all-in</dt>
                  <dd>{money(costs.perGame)}</dd>
                </div>
              </dl>
              <p className="tip">
                Best strategy: cluster multi-team metros (NYC, LA, Chicago, Bay Area, DFW…), drive
                under ~280 miles, fly the long hops, and watch MLB/NBA/NHL on weeknights with NFL
                weekends when seasons overlap.
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="foot">
        <span>
          {VENUES.length} venues · nearest-neighbor + 2-opt metro routing · OpenStreetMap
          basemap
        </span>
        <span>~{tour.totalTravelHours.toFixed(0)} h travel time in model</span>
      </footer>
    </div>
  )
}
