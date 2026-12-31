import { useState, useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const residences = [
  // ON-CAMPUS
  { name: 'Sarah Baartman Res', area: 'South Campus - On Campus', type: 'On-Campus', north: '1.2 km - 5 min shuttle', south: '0 km - ON CAMPUS', secondAve: '2 km', missionvale: '13 km - Shuttle', ocean: '1.5 km' },
  { name: 'Claude Qavane Res', area: 'South Campus - On Campus', type: 'On-Campus', north: '1.2 km', south: '0 km - ON CAMPUS', secondAve: '2 km', missionvale: '13 km', ocean: '1.5 km' },
  { name: 'Lilian Ngoyi Res', area: 'South Campus - On Campus', type: 'On-Campus', north: '1.2 km', south: '0 km - ON CAMPUS', secondAve: '2 km', missionvale: '13 km', ocean: '1.5 km' },
  { name: 'Solomon Mahlangu Res', area: 'South Campus - On Campus', type: 'On-Campus', north: '1.2 km', south: '0 km - ON CAMPUS', secondAve: '2 km', missionvale: '13 km', ocean: '1.5 km' },
  { name: 'Charlotte Maxeke Res', area: 'North Campus - On Campus', type: 'On-Campus', north: '0 km - ON CAMPUS', south: '1.2 km', secondAve: '1.5 km', missionvale: '12 km', ocean: '1 km' },
  { name: 'Hector Pieterson Res', area: 'North Campus - On Campus', type: 'On-Campus', north: '0 km - ON CAMPUS', south: '1.2 km', secondAve: '1.5 km', missionvale: '12 km', ocean: '1 km' },
  { name: 'Oceana Res', area: '2nd Ave Campus - On Campus', type: 'On-Campus', north: '1.5 km', south: '2 km', secondAve: '0 km - ON CAMPUS', missionvale: '11 km', ocean: '2.5 km' },
  { name: 'Yolanda Guma Res', area: '2nd Ave Campus - On Campus', type: 'On-Campus', north: '1.5 km', south: '2 km', secondAve: '0 km - ON CAMPUS', missionvale: '11 km', ocean: '2.5 km' },

  // OFF-CAMPUS
  { name: 'CampusKey Summerstrand', address: '5 9th Avenue, Summerstrand, Gqeberha', area: 'Summerstrand', type: 'Off-Campus', north: '1.4 km', south: '0.9 km - 10 min walk', secondAve: '2.1 km', missionvale: '13 km', ocean: '1 km' },
  { name: 'MetroRez Student Accommodation', address: '4 Peel Street, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km - Shuttle', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Summerstrand Student Village', area: 'Summerstrand', type: 'Off-Campus', north: '1 km', south: '0.6 km - 7 min walk', secondAve: '1.8 km', missionvale: '13 km', ocean: '0.8 km' },
  { name: 'City House', area: 'Central, PE', type: 'Off-Campus', north: '6 km - Shuttle', south: '6.5 km - Shuttle', secondAve: '5.5 km', missionvale: '9 km', ocean: '7 km' },
  { name: 'South Point Central', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km - Shuttle', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Scholar Suites', area: 'North End, PE', type: 'Off-Campus', north: '4.5 km', south: '5 km - Shuttle', secondAve: '4 km', missionvale: '7 km', ocean: '5.5 km' },
  { name: '43 Pearson', area: 'Central, PE', type: 'Off-Campus', north: '5.7 km', south: '6.2 km - Shuttle', secondAve: '5.2 km', missionvale: '8.8 km', ocean: '6.7 km' },
  { name: 'The Views on Cuyler', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km - Shuttle', secondAve: '5 km', missionvale: '8 km', ocean: '6.5 km' },
  { name: 'Kingdom House', area: 'Summerstrand', type: 'Off-Campus', north: '2 km', south: '1.5 km - 15 min walk', secondAve: '2.5 km', missionvale: '14 km', ocean: '1.8 km' },
  { name: 'Hove Court', area: 'Humewood', type: 'Off-Campus', north: '3 km', south: '2.5 km', secondAve: '3.5 km', missionvale: '12 km', ocean: '2 km' },
  { name: 'Eden Park', area: 'Summerstrand', type: 'Off-Campus', north: '1.7 km', south: '1.2 km - 15 min walk', secondAve: '2.2 km', missionvale: '13 km', ocean: '1.4 km' },
  { name: '406 Govan Mbeki', address: '406 Govan Mbeki Avenue, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '6.3 km', south: '6.8 km - Shuttle', secondAve: '5.8 km', missionvale: '8 km', ocean: '7.2 km' },
  { name: '163 on Durban', address: '163 Durban Road, Korsten, Gqeberha', area: 'Korsten, PE', type: 'Off-Campus', north: '6.5 km', south: '7 km - Shuttle', secondAve: '6 km', missionvale: '6 km - Shuttle', ocean: '7.5 km' },
  { name: '416', address: '416 Govan Mbeki Avenue, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '6.3 km', south: '6.8 km', secondAve: '5.8 km', missionvale: '8 km', ocean: '7.2 km' },
  { name: 'Smart Accommodation', address: '31 Havelock Street, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.7 km', south: '6.2 km', secondAve: '5.2 km', missionvale: '8.8 km', ocean: '6.7 km' },
  { name: 'Mariska Student Residence', address: '40 Strand Street, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Teez Student Accommodation', address: '272 Govan Mbeki Avenue, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '6 km', south: '6.5 km', secondAve: '5.5 km', missionvale: '8.5 km', ocean: '7 km' },
  { name: 'Castle House', address: '24 Evatt Street, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Vella Student Accommodation', address: '40 Evatt Street, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Oceanview Student Accommodation', address: '653 Govan Mbeki Avenue, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '7.5 km', south: '8 km', secondAve: '7 km', missionvale: '7 km', ocean: '8.5 km' },
  { name: 'Lamsa', address: '537 Govan Mbeki Avenue, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '7 km', south: '7.5 km', secondAve: '6.5 km', missionvale: '7.5 km', ocean: '8 km' },
  { name: 'JBD Superior', address: '76 Russel Road, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5 km', south: '5.5 km', secondAve: '4.5 km', missionvale: '8.5 km', ocean: '6 km' },
  { name: 'Laboria Residence', address: '153 Govan Mbeki Avenue, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Gateway Residence', address: '12 Parliament Street, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Steve Biko Residence', address: '44 Strand Street, Central, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Varsity Park', address: '22 Prince Alfred Road, North End, Gqeberha', area: 'North End, PE', type: 'Off-Campus', north: '4.5 km', south: '5 km', secondAve: '4 km', missionvale: '7 km', ocean: '5.5 km' },
]

// ---------- MAP HELPERS ----------
const geoCache = {}

function geocode(q) {
  if (!geoCache[q]) {
    geoCache[q] = (async () => {
      // 1st try: Nominatim (OpenStreetMap)
      try {
        const res = await fetch(
          'https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=za&q=' + encodeURIComponent(q)
        )
        if (res.ok) {
          const d = await res.json()
          if (d.length) return { lat: parseFloat(d[0].lat), lon: parseFloat(d[0].lon) }
        }
      } catch (e) {}
      // 2nd try: Photon (backup service)
      try {
        const res = await fetch(
          'https://photon.komoot.io/api/?limit=1&lat=-33.96&lon=25.6&q=' + encodeURIComponent(q)
        )
        if (res.ok) {
          const d = await res.json()
          if (d.features && d.features.length) {
            const c = d.features[0].geometry.coordinates
            return { lat: c[1], lon: c[0] }
          }
        }
      } catch (e) {}
      return null
    })()
    geoCache[q].then(v => {
      if (!v) delete geoCache[q]
    })
  }
  return geoCache[q]
}

// Approximate centres, used only if the exact place can't be found
function fallbackCenter(r) {
  const a = r.area
  if (a.includes('South Campus')) return { lat: -34.001, lon: 25.669 }
  if (a.includes('North Campus')) return { lat: -33.99, lon: 25.665 }
  if (a.includes('2nd Ave')) return { lat: -33.983, lon: 25.67 }
  if (a.includes('Summerstrand')) return { lat: -33.98, lon: 25.667 }
  if (a.includes('Humewood')) return { lat: -33.976, lon: 25.653 }
  if (a.includes('North End')) return { lat: -33.942, lon: 25.6 }
  if (a.includes('Korsten')) return { lat: -33.91, lon: 25.573 }
  return { lat: -33.9608, lon: 25.6122 } // Central, PE
}

// ---------- CAMPUS + ROUTE HELPERS ----------
const CAMPUSES = [
  {
    key: 'north', label: 'North Campus', short: 'North',
    queries: ['Nelson Mandela University North Campus, Gqeberha', 'Gardham Avenue, Summerstrand, Gqeberha'],
    fallback: { lat: -33.9915, lon: 25.665 },
  },
  {
    key: 'south', label: 'South Campus', short: 'South',
    queries: ['Nelson Mandela University South Campus, Gqeberha', 'University Way, Summerstrand, Gqeberha'],
    fallback: { lat: -34.006, lon: 25.6665 },
  },
  {
    key: 'second', label: '2nd Ave Campus', short: '2nd Ave',
    queries: ['Nelson Mandela University Second Avenue Campus, Gqeberha', '2nd Avenue, Summerstrand, Gqeberha'],
    fallback: { lat: -33.9855, lon: 25.67 },
  },
  {
    key: 'missionvale', label: 'Missionvale Campus', short: 'Missionvale',
    queries: ['Nelson Mandela University Missionvale Campus, Gqeberha', 'Missionvale Campus, Uitenhage Road, Gqeberha'],
    fallback: { lat: -33.88, lon: 25.539 },
  },
  {
    key: 'ocean', label: 'Ocean Sciences Campus', short: 'Ocean Sciences',
    fixed: { lat: -34.000339, lon: 25.667085 }, // official GPS from the NMU website
  },
]

const inGqeberha = p => !!p && p.lat < -33.8 && p.lat > -34.1 && p.lon > 25.4 && p.lon < 25.75

async function getCampusSpot(c) {
  if (c.fixed) return { spot: c.fixed, approx: false }
  for (const q of c.queries) {
    const g = await geocode(q)
    if (inGqeberha(g)) return { spot: g, approx: false }
  }
  return { spot: c.fallback, approx: true }
}

const routeCache = {}

function getRoute(from, to) {
  const key = from.lat + ',' + from.lon + '>' + to.lat + ',' + to.lon
  if (!routeCache[key]) {
    routeCache[key] = (async () => {
      try {
        const res = await fetch(
          'https://router.project-osrm.org/route/v1/driving/' +
            from.lon + ',' + from.lat + ';' + to.lon + ',' + to.lat +
            '?overview=full&geometries=geojson'
        )
        if (!res.ok) return null
        const d = await res.json()
        if (!d.routes || !d.routes.length) return null
        const r = d.routes[0]
        return {
          km: r.distance / 1000,
          min: Math.max(1, Math.round(r.duration / 60)),
          line: r.geometry.coordinates.map(c => [c[1], c[0]]),
        }
      } catch (e) {
        return null
      }
    })()
    routeCache[key].then(v => {
      if (!v) delete routeCache[key]
    })
  }
  return routeCache[key]
}

// LIVE MAP: green circle for the residence + routes to all campuses
function ResidenceMap({ residence }) {
  const mapDiv = useRef(null)
  const mapRef = useRef(null)
  const routeLayer = useRef(null)
  const [status, setStatus] = useState('Locating residence...')
  const [found, setFound] = useState(null) // null = searching, true = found, false = not found
  const [routes, setRoutes] = useState(null)
  const [routesNote, setRoutesNote] = useState('')
  const [active, setActive] = useState(null)

  useEffect(() => {
    const map = L.map(mapDiv.current).setView([-33.9608, 25.6022], 13)
    mapRef.current = map

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    let cancelled = false
    const onCampus = residence.type === 'On-Campus'
    const campusName = residence.area.replace(' - On Campus', '')
    const place = onCampus
      ? campusName + ', Nelson Mandela University, Gqeberha'
      : residence.area + ', Gqeberha'

    const run = async () => {
      let spot = null
      if (residence.address) {
        spot = await geocode(residence.address + ', South Africa')
      }
      if (!spot) {
        spot = await geocode(residence.name + ', ' + place)
      }
      let exact = true
      let zoom = 16

      if (!spot) {
        spot = await geocode(place)
        exact = false
        zoom = 15
      }
      if (!spot) {
        spot = fallbackCenter(residence)
        exact = false
        zoom = 15
      }
      if (cancelled) return

      const greenIcon = L.divIcon({
        className: '',
        html: '<div style="width:26px;height:26px;background:#1DB954;border:4px solid white;border-radius:50%;box-shadow:0 0 0 3px rgba(29,185,84,0.45),0 2px 8px rgba(0,0,0,0.5);"></div>',
        iconSize: [26, 26],
        iconAnchor: [13, 13],
        popupAnchor: [0, -14],
      })

      L.marker([spot.lat, spot.lon], { icon: greenIcon, zIndexOffset: 1000 })
        .addTo(map)
        .bindPopup('<b>' + residence.name + '</b><br>' + residence.area)
        .openPopup()

      map.setView([spot.lat, spot.lon], zoom)
      setFound(exact)
      setStatus(
        exact
          ? '✅ Location found: ' + residence.name
          : '⚠️ Could not load the location, please view on google for accurate location and google pictures.'
      )

      if (!exact) {
        setRoutesNote('Campus routes need the exact location. Please use the Google Maps button below.')
        return
      }

      // ----- campuses + routes -----
      setRoutesNote('Loading routes to the campuses...')
      const home = { lat: spot.lat, lon: spot.lon }

      const spots = []
      for (const c of CAMPUSES) {
        spots.push(await getCampusSpot(c))
        if (cancelled) return
      }
      const routeList = await Promise.all(spots.map(s => getRoute(home, s.spot)))
      if (cancelled) return

      const list = CAMPUSES.map((c, i) => ({
        key: c.key,
        label: c.label,
        short: c.short,
        spot: spots[i].spot,
        approx: spots[i].approx,
        route: routeList[i],
      }))

      const campusIcon = L.divIcon({
        className: '',
        html: '<div style="width:18px;height:18px;background:#0A2A5E;border:3px solid white;border-radius:50%;box-shadow:0 1px 5px rgba(0,0,0,0.5);"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      })

      list.forEach(c => {
        L.polyline([[home.lat, home.lon], [c.spot.lat, c.spot.lon]], {
          color: '#64748B',
          weight: 2,
          dashArray: '6 8',
          opacity: 0.7,
        }).addTo(map)
        L.marker([c.spot.lat, c.spot.lon], { icon: campusIcon })
          .addTo(map)
          .bindTooltip(c.short, { permanent: true, direction: 'top', offset: [0, -8] })
      })

      let best = list[0]
      list.forEach(c => {
        if (c.route && (!best.route || c.route.km < best.route.km)) best = c
      })

      setRoutes({ home, list })
      setActive(best.key)
      setRoutesNote('')
    }

    run()

    return () => {
      cancelled = true
      mapRef.current = null
      routeLayer.current = null
      map.remove()
    }
  }, [residence])

  // Draw the blue route for the selected campus
  useEffect(() => {
    const map = mapRef.current
    if (!map || !routes || !active) return
    const c = routes.list.find(x => x.key === active)
    if (!c) return

    if (routeLayer.current) routeLayer.current.remove()
    const group = L.layerGroup().addTo(map)

    let pts = [[routes.home.lat, routes.home.lon], [c.spot.lat, c.spot.lon]]
    if (c.route) {
      L.polyline(c.route.line, { color: '#2563EB', weight: 6, opacity: 0.9 }).addTo(group)
      pts = pts.concat(c.route.line)
    }
    routeLayer.current = group
    map.fitBounds(pts, { padding: [40, 40] })
  }, [active, routes])

  return (
    <div>
      <div ref={mapDiv} style={{ width: '100%', height: '380px', borderRadius: '10px', zIndex: 0 }}></div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', color: '#111', fontSize: '14px', fontWeight: 'bold' }}>
        <span style={{ width: '16px', height: '16px', background: found === false ? '#F28C2E' : '#1DB954', borderRadius: '50%', display: 'inline-block', flexShrink: 0 }}></span>
        <span>{status}</span>
      </div>
      {found === false && (
        <div style={{ marginTop: '6px', color: '#555', fontSize: '13px' }}>
          The green marker only shows the general area, not the exact building.
        </div>
      )}

      {routesNote && (
        <div style={{ marginTop: '10px', color: '#555', fontSize: '13px' }}>{routesNote}</div>
      )}

      {routes && (
        <div style={{ marginTop: '14px' }}>
          <div style={{ fontWeight: 'bold', color: '#0A2A5E', marginBottom: '8px' }}>
            🚗 Tap a campus to see the route from this residence:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {routes.list.map(c => (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  textAlign: 'left',
                  background: active === c.key ? '#2563EB' : '#F1F5F9',
                  color: active === c.key ? 'white' : '#111',
                }}
              >
                <span>🎓 {c.label}{c.approx ? ' (approx. pin)' : ''}</span>
                <span style={{ whiteSpace: 'nowrap' }}>
                  {c.route ? c.route.km.toFixed(1) + ' km · ' + c.route.min + ' min' : 'Route unavailable'}
                </span>
              </button>
            ))}
          </div>
          <div style={{ marginTop: '8px', color: '#555', fontSize: '12px', lineHeight: '1.5' }}>
            Distances are by road and times are for driving. Please treat them as a guide.
          </div>
        </div>
      )}
    </div>
  )
}

function App() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [showAbout, setShowAbout] = useState(false)
  const [showWhatsApp, setShowWhatsApp] = useState(false)
  const [showGBV, setShowGBV] = useState(false)

  const filtered = residences
    .filter(r => {
      const matchesSearch = (r.name + r.area).toLowerCase().includes(search.toLowerCase())
      if (filter === 'All') return matchesSearch
      if (filter === 'On-Campus') return matchesSearch && r.type === 'On-Campus'
      if (filter === 'Off-Campus') return matchesSearch && r.type === 'Off-Campus'
      return matchesSearch
    })
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))

  const mapSearch = selected
    ? encodeURIComponent(
        selected.address
          ? selected.name + ', ' + selected.address + ', South Africa'
          : selected.name + ', ' + selected.area + ', Gqeberha, South Africa'
      )
    : ''

  return (
    <div style={{ fontFamily: 'Arial', background: 'white', minHeight: '100vh', padding: '20px' }}>
      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ fontSize: '70px' }}>🏠</div>
          <div>
            <h1 style={{ color: '#0A2A5E', fontSize: '52px', margin: '0', fontWeight: '900' }}>NMU Stays</h1>
            <div style={{ height: '3px', background: '#C9A227', margin: '5px 0' }}></div>
            <p style={{ margin: '0', fontWeight: 'bold', color: '#111' }}>Residences Around PE for NMU Students</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginTop: '6px' }}>
              <a
                href="https://www.facebook.com/share/g/1ANgWqJ1D3/?mibextid=wwXIfr"
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#1877F2', fontWeight: 'bold', textDecoration: 'none' }}
              >
                Join us on Facebook
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.491 0-1.956.931-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
                </svg>
              </a>
              <button
                onClick={() => setShowWhatsApp(true)}
                title="WhatsApp us"
                aria-label="WhatsApp us"
                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
              >
                <svg width="26" height="26" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </button>
              <button
                onClick={() => setShowAbout(true)}
                style={{ background: '#C9A227', color: '#0A2A5E', border: 'none', height: '26px', padding: '0 12px', borderRadius: '13px', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              >
                ℹ️ About
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowGBV(true)}
          title="Read more about GBV"
          aria-label="Stop GBV. Click to read more"
          style={{ width: '105px', height: '105px', background: '#7B2CBF', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: '0', border: 'none', cursor: 'pointer', fontFamily: 'Arial', padding: 0 }}
        >
          <span style={{ color: 'white', fontWeight: '900', fontSize: '20px' }}>STOP</span>
          <span style={{ color: 'white', fontWeight: '900', fontSize: '20px' }}>GBV</span>
        </button>
      </div>

      {/* SEARCH + FILTERS */}
      <div style={{ maxWidth: '1000px', margin: '20px auto' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search residence or area... e.g. Summerstrand, Central, CampusKey"
          style={{ padding: '14px', width: '100%', borderRadius: '10px', border: '2px solid #0A2A5E', fontSize: '16px', boxSizing: 'border-box' }}
        />
        <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
          {['All', 'On-Campus', 'Off-Campus'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: filter === f ? '#0A2A5E' : '#eee', color: filter === f ? 'white' : '#111', fontWeight: 'bold', cursor: 'pointer' }}
            >
              {f}
            </button>
          ))}
        </div>
        <p style={{ color: '#111', fontWeight: 'bold', background: '#FFF8E1', borderLeft: '5px solid #C9A227', padding: '10px 14px', borderRadius: '6px', fontSize: '14px', lineHeight: '1.5' }}>
          📢 Please note: NMU has many residences. If you can't find the one you're looking for, it may be available on the NSFAS portal.
        </p>
      </div>

      {/* RESIDENCE CARDS */}
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', maxWidth: '1000px', margin: '0 auto' }}>
        {filtered.map((r, i) => (
          <div key={i} style={{ background: '#f8f8f8', padding: '16px', borderRadius: '12px', width: '300px', borderTop: '5px solid #F28C2E' }}>
            <h3 style={{ color: '#0A2A5E', margin: '0 0 5px 0' }}>{r.name}</h3>
            {r.type === 'Off-Campus' && (
              <p style={{ margin: '0 0 8px 0', color: '#0A2A5E', fontSize: '12px', fontWeight: 'bold', background: '#EAF1FB', padding: '6px 8px', borderRadius: '6px', lineHeight: '1.4' }}>
                ℹ️ To apply for this accommodation, go to NSFAS Student Accommodation.
              </p>
            )}
            <p style={{ margin: '0 0 8px 0', color: '#111', fontWeight: 'bold' }}>📍 {r.area}</p>
            <span style={{ background: r.type === 'On-Campus' ? '#0A2A5E' : '#7B2CBF', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>{r.type}</span>
            <div style={{ marginTop: '12px', color: '#111', fontSize: '14px', lineHeight: '1.7' }}>
              <div><b>North Campus:</b> {r.north}</div>
              <div><b>South Campus:</b> {r.south}</div>
              <div><b>2nd Ave Campus:</b> {r.secondAve}</div>
              <div><b>Missionvale:</b> {r.missionvale}</div>
              <div><b>Ocean Sciences:</b> {r.ocean}</div>
            </div>
            <button
              onClick={() => setSelected(r)}
              style={{ background: '#0A2A5E', color: 'white', border: 'none', padding: '11px', borderRadius: '8px', width: '100%', fontWeight: 'bold', marginTop: '12px', cursor: 'pointer' }}
            >
              📍 View Residence Location →
            </button>
          </div>
        ))}
      </div>

      {/* GBV POP-UP */}
      {showGBV && (
        <div
          onClick={() => setShowGBV(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', zIndex: 1000 }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ background: 'white', borderRadius: '14px', width: '100%', maxWidth: '600px', maxHeight: '95vh', overflowY: 'auto', padding: '20px', borderTop: '6px solid #7B2CBF' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
              <h2 style={{ color: '#7B2CBF', margin: '0 0 10px 0' }}>💜 Stop Gender-Based Violence</h2>
              <button
                onClick={() => setShowGBV(false)}
                style={{ background: '#eee', border: 'none', borderRadius: '50%', width: '36px', height: '36px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', flexShrink: 0 }}
              >
                ✕
              </button>
            </div>

            <p style={{ color: '#111', lineHeight: '1.6' }}>
              Gender-based violence (GBV) is any harm done to a person because of their gender. It includes physical, sexual, emotional and financial abuse, as well as stalking and harassment. It can happen to anyone, including students, whether in a residence, at home or in a relationship. GBV is never the survivor's fault, and no one ever deserves to be abused.
            </p>
            <p style={{ color: '#111', lineHeight: '1.6' }}>
              NMU Stays stands with every student's right to feel safe where they live. If you or someone you know is being abused, please speak up and reach out to someone you trust. Looking out for each other matters too: take every report seriously and never stay silent when someone needs help. Support is free and available 24 hours a day.
            </p>

            <div style={{ background: '#F5EEFB', borderLeft: '5px solid #7B2CBF', borderRadius: '6px', padding: '12px 14px', color: '#111', fontSize: '14px', lineHeight: '1.8' }}>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Need help? Free and confidential:</div>
              <div>📞 GBV Command Centre (24 hours): <a href="tel:0800428428" style={{ color: '#7B2CBF', fontWeight: 'bold' }}>0800 428 428</a></div>
              <div>📱 "Please Call Me" from any cell phone: <b>*120*7867#</b></div>
              <div>📞 Stop Gender Violence Helpline: <a href="tel:0800150150" style={{ color: '#7B2CBF', fontWeight: 'bold' }}>0800 150 150</a></div>
              <div>🚨 Police emergency: <a href="tel:10111" style={{ color: '#7B2CBF', fontWeight: 'bold' }}>10111</a></div>
            </div>

            <button
              onClick={() => setShowGBV(false)}
              style={{ background: '#7B2CBF', color: 'white', border: 'none', padding: '11px', borderRadius: '8px', width: '100%', fontWeight: 'bold', marginTop: '14px', cursor: 'pointer' }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* WHATSAPP POP-UP */}
      {showWhatsApp && (
        <div
          onClick={() => setShowWhatsApp(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', zIndex: 1000 }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ background: 'white', borderRadius: '14px', width: '100%', maxWidth: '480px', padding: '20px', borderTop: '6px solid #25D366' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
              <h2 style={{ color: '#0A2A5E', margin: '0 0 10px 0' }}>📸 List Your Accommodation</h2>
              <button
                onClick={() => setShowWhatsApp(false)}
                style={{ background: '#eee', border: 'none', borderRadius: '50%', width: '36px', height: '36px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', flexShrink: 0 }}
              >
                ✕
              </button>
            </div>

            <p style={{ color: '#111', lineHeight: '1.6', fontSize: '16px' }}>
              Would you like your accommodation featured on NMU Stays Facebook group? Please contact us and we'll post your photos or videos. Please note that this is a paid service. Thank you!
            </p>

            <a
              href={'https://wa.me/27606914151?text=' + encodeURIComponent('Hi NMU Stays, I would like to have my accommodation photos/videos posted.')}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'block', textAlign: 'center', background: '#25D366', color: 'white', padding: '13px', borderRadius: '8px', fontWeight: 'bold', fontSize: '16px', textDecoration: 'none', marginTop: '14px' }}
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* ABOUT POP-UP */}
      {showAbout && (
        <div
          onClick={() => setShowAbout(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', zIndex: 1000 }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ background: 'white', borderRadius: '14px', width: '100%', maxWidth: '600px', maxHeight: '95vh', overflowY: 'auto', padding: '20px', borderTop: '6px solid #C9A227' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
              <h2 style={{ color: '#0A2A5E', margin: '0 0 10px 0' }}>🏠 About NMU Stays</h2>
              <button
                onClick={() => setShowAbout(false)}
                style={{ background: '#eee', border: 'none', borderRadius: '50%', width: '36px', height: '36px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', flexShrink: 0 }}
              >
                ✕
              </button>
            </div>

            <p style={{ color: '#111', lineHeight: '1.6' }}>
              Finding a place to stay as a Nelson Mandela University student shouldn't be stressful. NMU Stays brings the residences around Gqeberha together in one simple directory, covering both on-campus and off-campus residences.
            </p>
            <p style={{ color: '#111', lineHeight: '1.6' }}>
              For every residence you can see its area, its type, and its distance to North Campus, South Campus, 2nd Ave Campus, Missionvale and Ocean Sciences. You can also view its location on a live map, so you know exactly where it is before you decide.
            </p>
            <p style={{ color: '#555', fontSize: '13px', lineHeight: '1.5', borderTop: '1px solid #ddd', paddingTop: '10px' }}>
              NMU Stays is an independent student directory and is not officially affiliated with Nelson Mandela University. Distances are approximate, so please confirm details, availability and NSFAS accreditation directly with the residence.
            </p>

            <button
              onClick={() => setShowAbout(false)}
              style={{ background: '#0A2A5E', color: 'white', border: 'none', padding: '11px', borderRadius: '8px', width: '100%', fontWeight: 'bold', marginTop: '6px', cursor: 'pointer' }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* MAP POP-UP */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', zIndex: 1000 }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ background: 'white', borderRadius: '14px', width: '100%', maxWidth: '700px', maxHeight: '95vh', overflowY: 'auto', padding: '16px', borderTop: '6px solid #F28C2E' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px' }}>
              <div>
                <h2 style={{ color: '#0A2A5E', margin: '0 0 4px 0' }}>{selected.name}</h2>
                <p style={{ margin: '0 0 10px 0', color: '#111', fontWeight: 'bold' }}>📍 {selected.area}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                style={{ background: '#eee', border: 'none', borderRadius: '50%', width: '36px', height: '36px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', flexShrink: 0 }}
              >
                ✕
              </button>
            </div>

            <ResidenceMap residence={selected} />

            <a
              href={'https://www.google.com/maps/search/?api=1&query=' + mapSearch}
              target="_blank"
              rel="noreferrer"
              style={{ display: 'block', textAlign: 'center', background: '#0A2A5E', color: 'white', padding: '11px', borderRadius: '8px', fontWeight: 'bold', textDecoration: 'none', marginTop: '12px' }}
            >
              📍 Open in Google Maps ↗
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default App