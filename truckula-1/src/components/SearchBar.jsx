import React, { useState } from 'react'
import axios from 'axios'

export default function SearchBar({ map, onRouteSelected }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [origin, setOrigin] = useState(null)
  const [isDestinationMode, setIsDestinationMode] = useState(false)

  // Autocomplete usando Mapbox Geocoding API
  const handleInput = async (e) => {
    const val = e.target.value
    setQuery(val)
    if (val.length < 2) { setSuggestions([]); return }

    const token = import.meta.env.VITE_MAPBOX_TOKEN
    try {
      const res = await axios.get(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(val)}.json`,
        { params: { access_token: token, limit: 5, language: 'es', country: 'us' } }
      )
      setSuggestions(res.data.features || [])
    } catch (err) {
      console.error('Geocoding error:', err)
    }
  }

  // Calcular ruta entre dos puntos
  const calculateRoute = async (originCoords, destCoords) => {
    const token = import.meta.env.VITE_MAPBOX_TOKEN
    try {
      const res = await axios.get(
        `https://api.mapbox.com/directions/v5/mapbox/driving-traffic/${originCoords[0]},${originCoords[1]};${destCoords[0]},${destCoords[1]}`,
        { params: { access_token: token, steps: true, geometries: 'geojson', overview: 'full' } }
      )
      
      if (res.data.routes && res.data.routes.length > 0) {
        const route = res.data.routes[0]
        onRouteSelected?.({
          geometry: route.geometry,
          distance: route.distance,
          duration: route.duration,
          steps: route.legs[0].steps
        })
      }
    } catch (err) {
      console.error('Routing error:', err)
    }
  }

  // Al elegir un lugar
  const selectPlace = async (place) => {
    const [lng, lat] = place.center
    
    if (!isDestinationMode) {
      // Primer click: establecer origen
      setOrigin({ coords: [lng, lat], name: place.place_name })
      setQuery('')
      setSuggestions([])
      setIsDestinationMode(true)
    } else {
      // Segundo click: establecer destino y calcular ruta
      map.current?.flyTo({ center: [lng, lat], zoom: 15 })
      setQuery('')
      setSuggestions([])
      
      // Calcular ruta
      if (origin) {
        await calculateRoute(origin.coords, [lng, lat])
      }
      
      setIsDestinationMode(false)
      setOrigin(null)
    }
  }

  return (
    <div className="search-bar">
      <span style={{ fontSize: 18 }}>🔍</span>
      <input
        type="text"
        placeholder={isDestinationMode ? "¿Hacia dónde?" : "¿De dónde sales?"}
        value={query}
        onChange={handleInput}
      />
      {origin && <span style={{ fontSize: 12, color: '#666' }}>📍 {origin.name.substring(0, 20)}...</span>}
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
