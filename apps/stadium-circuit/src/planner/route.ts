import type { Venue } from '../data/venues'
import { clusterByMetro, haversineMiles, type LatLng, type MetroCluster } from './geo'

export type TravelMode = 'walk_transit' | 'drive' | 'flight'

export interface Hop {
  fromMetro: string
  toMetro: string
  from: LatLng
  to: LatLng
  miles: number
  mode: TravelMode
  fromAirport: string
  toAirport: string
  hours: number
  advice: string
}

export interface TourStop {
  order: number
  venue: Venue
  nightInMetro: boolean
}

export interface OptimizedTour {
  metros: MetroCluster[]
  stops: TourStop[]
  hops: Hop[]
  totalMiles: number
  totalTravelHours: number
}

function chooseMode(miles: number): TravelMode {
  if (miles < 8) return 'walk_transit'
  if (miles <= 280) return 'drive'
  return 'flight'
}

function hopAdvice(mode: TravelMode, miles: number, fromAirport: string, toAirport: string): string {
  if (mode === 'walk_transit') {
    return 'Same metro — rideshare, subway, or short drive between venues.'
  }
  if (mode === 'drive') {
    const hours = miles / 55
    return `Drive ~${Math.round(miles)} mi (~${hours.toFixed(1)} h). Rent a car or use a rideshare corridor.`
  }
  return `Fly ${fromAirport} → ${toAirport} (~${Math.round(miles)} mi air). Prefer nonstop; budget 3–5 h door-to-door.`
}

function hopHours(mode: TravelMode, miles: number): number {
  if (mode === 'walk_transit') return Math.max(0.4, miles / 18)
  if (mode === 'drive') return miles / 55 + 0.4
  // Flight: taxi + security + flight + taxi
  return 2.5 + miles / 460 + 1.2
}

function nearestNeighborOrder(clusters: MetroCluster[], startIndex: number): number[] {
  const n = clusters.length
  const used = new Array(n).fill(false)
  const order: number[] = [startIndex]
  used[startIndex] = true
  while (order.length < n) {
    const last = order[order.length - 1]
    let best = -1
    let bestD = Infinity
    for (let i = 0; i < n; i++) {
      if (used[i]) continue
      const d = haversineMiles(clusters[last].center, clusters[i].center)
      if (d < bestD) {
        bestD = d
        best = i
      }
    }
    used[best] = true
    order.push(best)
  }
  return order
}

function pathLength(clusters: MetroCluster[], order: number[]): number {
  let total = 0
  for (let i = 0; i < order.length - 1; i++) {
    total += haversineMiles(clusters[order[i]].center, clusters[order[i + 1]].center)
  }
  return total
}

/** 2-opt local search on open path (not a closed tour). */
function twoOpt(clusters: MetroCluster[], order: number[]): number[] {
  let best = [...order]
  let improved = true
  while (improved) {
    improved = false
    for (let i = 1; i < best.length - 2; i++) {
      for (let k = i + 1; k < best.length - 1; k++) {
        const next = best.slice(0, i).concat(best.slice(i, k + 1).reverse(), best.slice(k + 1))
        if (pathLength(clusters, next) + 1e-6 < pathLength(clusters, best)) {
          best = next
          improved = true
        }
      }
    }
  }
  return best
}

function sortVenuesInMetro(venues: Venue[]): Venue[] {
  // Visit same physical venue once-grouped; otherwise nearest-neighbor within metro
  const remaining = [...venues]
  const result: Venue[] = []
  remaining.sort((a, b) => a.venue.localeCompare(b.venue) || a.team.localeCompare(b.team))
  let current = remaining.shift()!
  result.push(current)
  while (remaining.length) {
    let bestIdx = 0
    let bestD = Infinity
    for (let i = 0; i < remaining.length; i++) {
      const d = haversineMiles(current, remaining[i])
      if (d < bestD) {
        bestD = d
        bestIdx = i
      }
    }
    current = remaining.splice(bestIdx, 1)[0]
    result.push(current)
  }
  return result
}

export function optimizeTour(
  venues: Venue[],
  startMetro: string | null,
): OptimizedTour {
  if (venues.length === 0) {
    return { metros: [], stops: [], hops: [], totalMiles: 0, totalTravelHours: 0 }
  }

  const clusters = clusterByMetro(venues)
  let startIndex = 0
  if (startMetro) {
    const idx = clusters.findIndex((c) => c.metro === startMetro)
    if (idx >= 0) startIndex = idx
  } else {
    // Start at the metro that yields the shortest 2-opt path (try a few anchors)
    let bestLen = Infinity
    let bestStart = 0
    const candidates = Math.min(clusters.length, 8)
    for (let i = 0; i < candidates; i++) {
      const order = twoOpt(clusters, nearestNeighborOrder(clusters, i))
      const len = pathLength(clusters, order)
      if (len < bestLen) {
        bestLen = len
        bestStart = i
      }
    }
    startIndex = bestStart
  }

  const orderIdx = twoOpt(clusters, nearestNeighborOrder(clusters, startIndex))
  const orderedMetros = orderIdx.map((i) => ({
    ...clusters[i],
    venues: sortVenuesInMetro(clusters[i].venues),
  }))

  const stops: TourStop[] = []
  let order = 1
  for (const metro of orderedMetros) {
    for (let i = 0; i < metro.venues.length; i++) {
      stops.push({
        order: order++,
        venue: metro.venues[i],
        nightInMetro: i === metro.venues.length - 1,
      })
    }
  }

  const hops: Hop[] = []
  for (let i = 0; i < orderedMetros.length - 1; i++) {
    const a = orderedMetros[i]
    const b = orderedMetros[i + 1]
    const miles = haversineMiles(a.center, b.center)
    const mode = chooseMode(miles)
    hops.push({
      fromMetro: a.metro,
      toMetro: b.metro,
      from: a.center,
      to: b.center,
      miles,
      mode,
      fromAirport: a.airport,
      toAirport: b.airport,
      hours: hopHours(mode, miles),
      advice: hopAdvice(mode, miles, a.airport, b.airport),
    })
  }

  // Intra-metro hops for advice density (not counted as long-haul miles twice)
  let totalMiles = hops.reduce((s, h) => s + h.miles, 0)
  let totalTravelHours = hops.reduce((s, h) => s + h.hours, 0)

  // Add within-metro travel between venues
  for (const metro of orderedMetros) {
    for (let i = 0; i < metro.venues.length - 1; i++) {
      const miles = haversineMiles(metro.venues[i], metro.venues[i + 1])
      totalMiles += miles
      totalTravelHours += hopHours(chooseMode(miles), miles)
    }
  }

  return { metros: orderedMetros, stops, hops, totalMiles, totalTravelHours }
}

export function startMetroOptions(venues: Venue[]): string[] {
  return [...new Set(venues.map((v) => v.metro))].sort()
}
