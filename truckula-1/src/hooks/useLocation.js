import { useState, useEffect } from 'react'

export default function useLocation() {
  const [position, setPosition] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocalización no disponible')
      return
    }

    // Posición inicial
    navigator.geolocation.getCurrentPosition(
      (pos) => setPosition(pos.coords),
      (err) => setError(err.message),
      { enableHighAccuracy: true }
    )

    // Seguimiento continuo (como Waze)
    const watchId = navigator.geolocation.watchPosition(
      (pos) => setPosition(pos.coords),
      (err) => setError(err.message),
      {
        enableHighAccuracy: true,
        maximumAge: 1000,      // acepta posición de hasta 1 seg atrás
        timeout: 5000
      }
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }, [])

  return { position, error }
}
