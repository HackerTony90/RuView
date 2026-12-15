import type { Venue } from '../data/venues'

export interface LatLng {
  lat: number
  lng: number
}

const EARTH_MI = 3958.8

export function haversineMiles(a: LatLng, b: LatLng): number {
  const toRad = (d: number) => (d * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_MI * Math.asin(Math.min(1, Math.sqrt(h)))
}

export function metroCentroid(venues: Venue[]): LatLng {
  const n = venues.length || 1
  return {
    lat: venues.reduce((s, v) => s + v.lat, 0) / n,
    lng: venues.reduce((s, v) => s + v.lng, 0) / n,
  }
}

export interface MetroCluster {
  metro: string
  venues: Venue[]
  center: LatLng
  airport: string
  country: 'USA' | 'Canada'
}

export function clusterByMetro(venues: Venue[]): MetroCluster[] {
  const map = new Map<string, Venue[]>()
  for (const v of venues) {
    const list = map.get(v.metro) ?? []
    list.push(v)
    map.set(v.metro, list)
  }
  return [...map.entries()]
    .map(([metro, vs]) => ({
      metro,
      venues: vs,
      center: metroCentroid(vs),
      airport: vs[0].airport,
      country: vs[0].country,
    }))
    .sort((a, b) => a.metro.localeCompare(b.metro))
}
