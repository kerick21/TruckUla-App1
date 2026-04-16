import React, { useState } from 'react'
import axios from 'axios'

export default function SearchBar({ map }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])

  // Autocomplete usando Mapbox Geocoding API
  const handleInput = async (e) => {
    const val = e.target.value
    setQuery(val)
    if (val.length < 3) { setSuggestions([]); return }

    const token = import.meta.env.VITE_MAPBOX_TOKEN
    const res = await axios.get(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(val)}.json`,
      { params: { access_token: token, limit: 5, language: 'es' } }
    )
    setSuggestions(res.data.features || [])
  }

  // Al elegir un lugar, volar al destino y calcular ruta
  const selectPlace = async (place) => {
    const [lng, lat] = place.center
    map.current?.flyTo({ center: [lng, lat], zoom: 15 })
    setQuery(place.place_name)
    setSuggestions([])
    // Aquí puedes llamar a tu Routing Service para calcular la ruta
  }

  return (
    <div className="search-bar">
      <span style={{ fontSize: 18 }}>🔍</span>
      <input
        type="text"
        placeholder="¿A dónde vas?"
        value={query}
        onChange={handleInput}
      />
      {suggestions.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: '#fff', borderRadius: 12, boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
          marginTop: 4, overflow: 'hidden', zIndex: 200
        }}>
          {suggestions.map(s => (
            <div
              key={s.id}
              onClick={() => selectPlace(s)}
              style={{
                padding: '12px 16px', cursor: 'pointer', color: '#1c1c1e',
                borderBottom: '1px solid #f0f0f0', fontSize: 14
              }}
            >
              <strong>{s.text}</strong>
              <div style={{ color: '#888', fontSize: 12 }}>{s.place_name}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
