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

  // OFF-CAMPUS PRIVATE
  { name: 'CampusKey Summerstrand', area: 'Summerstrand', type: 'Private - NSFAS', north: '1.4 km', south: '0.9 km - 10 min walk', secondAve: '2.1 km', missionvale: '13 km', ocean: '1 km' },
  { name: 'MetroRez Central', area: 'Central, PE', type: 'Private - NSFAS', north: '5.5 km', south: '6 km - Shuttle', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Summerstrand Student Village', area: 'Summerstrand', type: 'Private - NSFAS', north: '1 km', south: '0.6 km - 7 min walk', secondAve: '1.8 km', missionvale: '13 km', ocean: '0.8 km' },
  { name: 'City House', area: 'Central, PE', type: 'Private - NSFAS', north: '6 km - Shuttle', south: '6.5 km - Shuttle', secondAve: '5.5 km', missionvale: '9 km', ocean: '7 km' },
  { name: 'South Point Central', area: 'Central, PE', type: 'Private - NSFAS', north: '5.5 km', south: '6 km - Shuttle', secondAve: '5 km', missionvale: '8.5 km', ocean: '6.5 km' },
  { name: 'Scholar Suites', area: 'North End, PE', type: 'Private - NSFAS', north: '4.5 km', south: '5 km - Shuttle', secondAve: '4 km', missionvale: '7 km', ocean: '5.5 km' },
  { name: '43 Pearson', area: 'Central, PE', type: 'Private', north: '5.7 km', south: '6.2 km - Shuttle', secondAve: '5.2 km', missionvale: '8.8 km', ocean: '6.7 km' },
  { name: 'The Views on Cuyler', area: 'Central, PE', type: 'Private', north: '5.5 km', south: '6 km - Shuttle', secondAve: '5 km', missionvale: '8 km', ocean: '6.5 km' },
  { name: 'Kingdom House', area: 'Summerstrand', type: 'Private - NSFAS', north: '2 km', south: '1.5 km - 15 min walk', secondAve: '2.5 km', missionvale: '14 km', ocean: '1.8 km' },
  { name: 'Hove Court', area: 'Humewood', type: 'Private', north: '3 km', south: '2.5 km', secondAve: '3.5 km', missionvale: '12 km', ocean: '2 km' },
  { name: 'Eden Park', area: 'Summerstrand', type: 'Private', north: '1.7 km', south: '1.2 km - 15 min walk', secondAve: '2.2 km', missionvale: '13 km', ocean: '1.4 km' },
  { name: '406 Govan Mbeki', area: 'Central, PE', type: 'Private - NSFAS', north: '6.3 km', south: '6.8 km - Shuttle', secondAve: '5.8 km', missionvale: '8 km', ocean: '7.2 km' },
  { name: '163 on Durban', area: 'Korsten, PE', type: 'Private - NSFAS', north: '6.5 km', south: '7 km - Shuttle', secondAve: '6 km', missionvale: '6 km - Shuttle', ocean: '7.5 km' },
]

// LIVE MAP with a GREEN marker for the residence
function ResidenceMap({ residence }) {
  const mapDiv = useRef(null)
  const [status, setStatus] = useState('Locating residence...')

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

    const geocode = async q => {
      const res = await fetch(
        'https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=za&q=' + encodeURIComponent(q)
      )
      const data = await res.json()
      return data.length ? { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) } : null
    }

    const run = async () => {
      try {
        let spot = await geocode(residence.name + ', ' + place)
        let exact = true
        if (!spot) {
          spot = await geocode(place)
          exact = false
        }
        if (cancelled) return
        if (!spot) {
          setStatus('Could not find this residence on the map. Use the Google Maps button below.')
          return
        }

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

        map.setView([spot.lat, spot.lon], 16)
        setStatus(
          exact
            ? 'Green marker = ' + residence.name
            : 'Exact spot not found. The green marker shows the general area.'
        )
      } catch (e) {
        if (!cancelled) setStatus('Could not load the location. Check your internet connection.')
      }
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
        <span style={{ width: '16px', height: '16px', background: '#1DB954', borderRadius: '50%', display: 'inline-block', flexShrink: 0 }}></span>
        <span>{status}</span>
      </div>
    </div>
  )
}

function App() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = residences
    .filter(r => {
      const matchesSearch = (r.name + r.area).toLowerCase().includes(search.toLowerCase())
      if (filter === 'All') return matchesSearch
      if (filter === 'On-Campus') return matchesSearch && r.type === 'On-Campus'
      if (filter === 'Private') return matchesSearch && r.type.includes('Private')
      return matchesSearch
    })
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))

  const mapSearch = selected
    ? encodeURIComponent(selected.name + ', ' + selected.area + ', Gqeberha, South Africa')
    : ''

  return (
    <div style={{ fontFamily: 'Arial', background: 'white', minHeight: '100vh', padding: '20px' }}>
      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ fontSize: '70px' }}>🏠</div>
          <div>
            <h1 style={{ color: '#0A2A5E', fontSize: '52px', margin: '0', fontWeight: '900' }}>NMU Stays</h1>
            <div style={{ height: '3px', background: '#C9A227', margin: '5px 0' }}></div>
            <p style={{ margin: '0', fontWeight: 'bold', color: '#111' }}>All Residences Around PE for NMU Students</p>
          </div>
        </div>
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
          {['All', 'On-Campus', 'Private'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: filter === f ? '#0A2A5E' : '#eee', color: filter === f ? 'white' : '#111', fontWeight: 'bold', cursor: 'pointer' }}
            >
              {f}
            </button>
          ))}
        </div>
        <p style={{ color: '#111', fontWeight: 'bold' }}>
          {filtered.length} {filtered.length === 1 ? 'Residence' : 'Residences'} Found in Gqeberha (PE)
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
              View Residence →
            </button>
          </div>
        ))}
      </div>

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
              Open in Google Maps ↗
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default App