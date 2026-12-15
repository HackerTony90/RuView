import type { Venue } from '../data/venues'
import type { Hop, OptimizedTour } from './route'

export type BudgetTier = 'budget' | 'standard' | 'premium'

export interface CostAssumptions {
  tier: BudgetTier
  nightsBuffer: number
  foodPerDay: number
  /** USD per mile for personal/rental driving (gas + wear + rental share). */
  drivePerMile: number
  /** Base domestic/Canada flight one-way before distance term. */
  flightBase: number
  flightPerMile: number
  hotelPerNight: number
  ticketMultiplier: number
}

export const TIER_PRESETS: Record<BudgetTier, CostAssumptions> = {
  budget: {
    tier: 'budget',
    nightsBuffer: 0,
    foodPerDay: 45,
    drivePerMile: 0.55,
    flightBase: 90,
    flightPerMile: 0.09,
    hotelPerNight: 110,
    ticketMultiplier: 0.75,
  },
  standard: {
    tier: 'standard',
    nightsBuffer: 0,
    foodPerDay: 75,
    drivePerMile: 0.72,
    flightBase: 140,
    flightPerMile: 0.12,
    hotelPerNight: 185,
    ticketMultiplier: 1,
  },
  premium: {
    tier: 'premium',
    nightsBuffer: 1,
    foodPerDay: 140,
    drivePerMile: 0.95,
    flightBase: 220,
    flightPerMile: 0.18,
    hotelPerNight: 320,
    ticketMultiplier: 1.55,
  },
}

export interface CostBreakdown {
  tickets: number
  lodging: number
  food: number
  ground: number
  flights: number
  total: number
  nights: number
  days: number
  games: number
  perGame: number
}

function hopTransportCost(hop: Hop, a: CostAssumptions): { ground: number; flights: number } {
  if (hop.mode === 'flight') {
    const fare = a.flightBase + hop.miles * a.flightPerMile
    return { ground: 70, flights: fare } // airport transfers both ends
  }
  if (hop.mode === 'drive') {
    return { ground: hop.miles * a.drivePerMile, flights: 0 }
  }
  return { ground: 28, flights: 0 }
}

/**
 * Rough trip cost model. Tickets use published team averages × tier.
 * Lodging = one night per metro stop (plus buffer). Not a quote.
 */
export function estimateCosts(tour: OptimizedTour, assumptions: CostAssumptions): CostBreakdown {
  const games = tour.stops.length
  const tickets = tour.stops.reduce(
    (s, stop) => s + stop.venue.avgTicket * assumptions.ticketMultiplier,
    0,
  )

  const nights = Math.max(0, tour.metros.length + assumptions.nightsBuffer)
  // Pace: ~1.35 games/day average when clustering multi-team metros
  const days = Math.max(nights + 1, Math.ceil(games / 1.35) + tour.hops.filter((h) => h.mode === 'flight').length)

  let ground = 0
  let flights = 0
  for (const hop of tour.hops) {
    const c = hopTransportCost(hop, assumptions)
    ground += c.ground
    flights += c.flights
  }
  // Local transit within metros
  ground += tour.metros.reduce((s, m) => s + Math.max(0, m.venues.length - 1) * 22, 0)

  const lodging = nights * assumptions.hotelPerNight
  const food = days * assumptions.foodPerDay
  const total = tickets + lodging + food + ground + flights

  return {
    tickets,
    lodging,
    food,
    ground,
    flights,
    total,
    nights,
    days,
    games,
    perGame: games ? total / games : 0,
  }
}

export function money(n: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

export function ticketNote(venue: Venue, multiplier: number): string {
  return `~${money(venue.avgTicket * multiplier)} avg ticket`
}
