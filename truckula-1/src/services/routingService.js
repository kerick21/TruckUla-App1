import axios from 'axios'

const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN

/**
 * Calcula ruta entre dos puntos usando Mapbox Directions API
 * @param {[lng, lat]} origin  - Punto de partida
 * @param {[lng, lat]} destination - Destino
 * @param {'driving-traffic'|'driving'|'walking'} profile
 */
export async function getRoute(origin, destination, profile = 'driving-traffic') {
  const url = `https://api.mapbox.com/directions/v5/mapbox/${profile}/${origin[0]},${origin[1]};${destination[0]},${destination[1]}`

  const res = await axios.get(url, {
    params: {
      access_token: MAPBOX_TOKEN,
      geometries: 'geojson',
      overview: 'full',
      steps: true,
      language: 'es',
      annotations: 'congestion,speed,duration'
    }
  })

  const route = res.data.routes[0]
  return {
    geometry: route.geometry,
    duration: Math.round(route.duration / 60),  // minutos
    distance: (route.distance / 1000).toFixed(1), // km
    steps: route.legs[0].steps.map(s => ({
      instruction: s.maneuver.instruction,
      distance: Math.round(s.distance),
      duration: Math.round(s.duration)
    }))
  }
}

/**
 * Alternativa gratuita con OpenRouteService
 */
export async function getRouteFree(origin, destination) {
  const key = import.meta.env.VITE_ORS_KEY
  const res = await axios.post(
    'https://api.openrouteservice.org/v2/directions/driving-car/geojson',
    { coordinates: [origin, destination] },
    { headers: { Authorization: key } }
  )
  const props = res.data.features[0].properties.summary
  return {
    geometry: res.data.features[0].geometry,
    duration: Math.round(props.duration / 60),
    distance: (props.distance / 1000).toFixed(1)
  }
}
