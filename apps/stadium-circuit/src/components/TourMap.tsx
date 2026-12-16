import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, TileLayer, CircleMarker, Polyline, Popup, useMap } from 'react-leaflet'
import type { League } from '../data/venues'
import { LEAGUE_COLORS } from '../data/venues'
import type { OptimizedTour } from '../planner/route'
import 'leaflet/dist/leaflet.css'

function FitBounds({ tour }: { tour: OptimizedTour }) {
  const map = useMap()
  const lastKey = useRef('')
  useEffect(() => {
    if (!tour.stops.length) return
    const key = tour.stops.map((s) => s.venue.id).join('|')
    if (key === lastKey.current) return
    lastKey.current = key
    const pts = tour.stops.map((s) => [s.venue.lat, s.venue.lng] as [number, number])
    const fit = () => map.fitBounds(pts, { padding: [56, 56], maxZoom: 4 })
    // Defer until the container has size so the whole circuit is framed.
    map.whenReady(() => {
      requestAnimationFrame(fit)
    })
  }, [map, tour])

  return null
}

function FollowActive({ tour, activeOrder }: { tour: OptimizedTour; activeOrder: number | null }) {
  const map = useMap()
  useEffect(() => {
    if (activeOrder == null) return
    const stop = tour.stops.find((s) => s.order === activeOrder)
    if (stop) map.panTo([stop.venue.lat, stop.venue.lng], { animate: true })
  }, [activeOrder, map, tour.stops])
  return null
}

interface Props {
  tour: OptimizedTour
  activeOrder: number | null
  onSelectStop: (order: number) => void
  visibleLeagues: League[]
}

export function TourMap({ tour, activeOrder, onSelectStop, visibleLeagues }: Props) {
  const path = useMemo(
    () => tour.stops.map((s) => [s.venue.lat, s.venue.lng] as [number, number]),
    [tour.stops],
  )

  const hopLines = useMemo(
    () =>
      tour.hops.map((h) => ({
        positions: [
          [h.from.lat, h.from.lng] as [number, number],
          [h.to.lat, h.to.lng] as [number, number],
        ],
        mode: h.mode,
      })),
    [tour.hops],
  )

  return (
    <MapContainer
      center={[39.5, -98]}
      zoom={4}
      className="tour-map"
      scrollWheelZoom
      worldCopyJump={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        className="osm-dark"
        maxZoom={19}
      />
      <FitBounds tour={tour} />
      <FollowActive tour={tour} activeOrder={activeOrder} />

      {hopLines.map((line, i) => (
        <Polyline
          key={`hop-${i}`}
          positions={line.positions}
          pathOptions={{
            color: line.mode === 'flight' ? '#f0c36a' : '#7eb8a2',
            weight: line.mode === 'flight' ? 2 : 2.5,
            opacity: 0.85,
            dashArray: line.mode === 'flight' ? '6 8' : undefined,
          }}
        />
      ))}

      {path.length > 1 && (
        <Polyline
          positions={path}
          pathOptions={{ color: '#f4efe4', weight: 1.25, opacity: 0.28 }}
        />
      )}

      {tour.stops.map((stop) => {
        if (!visibleLeagues.includes(stop.venue.league)) return null
        const active = stop.order === activeOrder
        const color = LEAGUE_COLORS[stop.venue.league]
        return (
          <CircleMarker
            key={stop.venue.id}
            center={[stop.venue.lat, stop.venue.lng]}
            radius={active ? 10 : 6}
            pathOptions={{
              color: active ? '#fff6e0' : color,
              fillColor: color,
              fillOpacity: active ? 1 : 0.85,
              weight: active ? 3 : 1.5,
            }}
            eventHandlers={{ click: () => onSelectStop(stop.order) }}
          >
            <Popup>
              <strong>
                #{stop.order} {stop.venue.team}
              </strong>
              <br />
              {stop.venue.venue}
              <br />
              {stop.venue.city}, {stop.venue.state}
            </Popup>
          </CircleMarker>
        )
      })}
    </MapContainer>
  )
}
