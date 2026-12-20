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
  { name: 'MetroRez Central', address: '4 Peel Street, Gqeberha', area: 'Central, PE', type: 'Off-Campus', north: '5.5 km', south: '6 km - Shuttle', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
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

// LIVE MAP with a GREEN marker for the residence
function ResidenceMap({ residence }) {
  const mapDiv = useRef(null)
  const [status, setStatus] = useState('Locating residence...')
  const [found, setFound] = useState(null) // null = searching, true = found, false = not found

  useEffect(() => {
    const map = L.map(mapDiv.current).setView([-33.9608, 25.6022], 13)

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

      L.marker([spot.lat, spot.lon], { icon: greenIcon })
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
    }

    run()

    return () => {
      cancelled = true
      map.remove()
    }
  }, [residence])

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
    </div>
  )
}

function App() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [showAbout, setShowAbout] = useState(false)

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
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginTop: '6px', color: '#1877F2', fontWeight: 'bold' }}>
              Join us on Facebook
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.491 0-1.956.931-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
              </svg>
            </div>
          </div>
        </div>
          <button
          onClick={() => setShowAbout(true)}
          style={{ background: '#C9A227', color: '#0A2A5E', border: 'none', padding: '12px 24px', borderRadius: '24px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer' }}
        >
          ℹ️ About
        </button>
        <div style={{ width: '105px', height: '105px', background: '#7B2CBF', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: '0' }}>
          <span style={{ color: 'white', fontWeight: '900', fontSize: '20px' }}>STOP</span>
          <span style={{ color: 'white', fontWeight: '900', fontSize: '20px' }}>GBV</span>
        </div>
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
              Finding a place to stay as a Nelson Mandela University student shouldn't be stressful. NMU Stays brings the residences around Gqeberha together in one simple directory, covering on-campus residences as well as private and NSFAS-accredited options.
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