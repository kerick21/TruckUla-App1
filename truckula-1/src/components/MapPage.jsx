import React, { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import SearchBar from './SearchBar'
import ReportButton from './ReportButton'
import BottomPanel from './BottomPanel'
import TrafficAlerts from './TrafficAlerts'
import useLocation from '../hooks/useLocation'
import useSocket from '../hooks/useSocket'

// Tu token de Mapbox va en .env como VITE_MAPBOX_TOKEN
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN || 'TU_TOKEN_AQUI'

export default function MapPage() {
  const mapRef = useRef(null)
  const mapContainer = useRef(null)
  const [reports, setReports] = useState([])
  const [route, setRoute] = useState(null)
  const { position } = useLocation()
  const { socket } = useSocket()

  // Inicializar mapa
  useEffect(() => {
    if (mapRef.current) return

    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/navigation-night-v1', // estilo tipo Waze
      center: [-74.006, 40.7128], // Nueva York por defecto
      zoom: 14
    })

    // Controles de navegación
    mapRef.current.addControl(new mapboxgl.NavigationControl(), 'bottom-right')
    mapRef.current.addControl(new mapboxgl.GeolocateControl({
      positionOptions: { enableHighAccuracy: true },
      trackUserLocation: true,
      showUserHeading: true
    }), 'bottom-right')

    // Capa de tráfico de Mapbox
    mapRef.current.on('load', () => {
      mapRef.current.addSource('mapbox-traffic', {
        type: 'vector',
        url: 'mapbox://mapbox.mapbox-traffic-v1'
      })
      mapRef.current.addLayer({
        id: 'traffic',
        type: 'line',
        source: 'mapbox-traffic',
        'source-layer': 'traffic',
        paint: {
          'line-width': 3,
          'line-color': [
            'match', ['get', 'congestion'],
            'low',    '#34a853',
            'moderate','#fbbc04',
            'heavy',  '#ff6d00',
            'severe', '#ea4335',
            '#34a853'
          ]
        }
      })
    })

    return () => mapRef.current?.remove()
  }, [])

  // Centrar mapa cuando obtenemos posición del usuario
  useEffect(() => {
    if (position && mapRef.current) {
      mapRef.current.flyTo({
        center: [position.longitude, position.latitude],
        zoom: 15,
        speed: 1.5
      })
    }
  }, [position])

  // Escuchar reportes en tiempo real via Socket.io
  useEffect(() => {
    if (!socket) return
    socket.on('new_report', (report) => {
      setReports(prev => [report, ...prev.slice(0, 19)])
      // Agregar marcador en el mapa
      if (mapRef.current) {
        const el = document.createElement('div')
        el.className = 'report-marker'
        el.style.cssText = `
          width:32px;height:32px;background:${getReportColor(report.type)};
          border-radius:50%;border:2px solid white;
          display:flex;align-items:center;justify-content:center;
          font-size:14px;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,0.3)
        `
        el.textContent = getReportEmoji(report.type)
        new mapboxgl.Marker(el)
          .setLngLat([report.lng, report.lat])
          .setPopup(new mapboxgl.Popup().setText(report.description))
          .addTo(mapRef.current)
      }
    })
    return () => socket.off('new_report')
  }, [socket])

  // Dibujar ruta en el mapa
  const handleRouteSelected = (routeData) => {
    setRoute(routeData)
    if (mapRef.current && routeData.geometry) {
      // Dibujar línea de ruta
      if (mapRef.current.getSource('route')) {
        mapRef.current.getSource('route').setData(routeData.geometry)
      } else {
        mapRef.current.addSource('route', {
          type: 'geojson',
          data: routeData.geometry
        })
        mapRef.current.addLayer({
          id: 'route',
          type: 'line',
          source: 'route',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#00BCD4', 'line-width': 4 }
        })
      }
    }
  }

  return (
    <div className="map-container">
      <div ref={mapContainer} style={{ width: '100%', height: '100vh' }} />
      <SearchBar map={mapRef} onRouteSelected={handleRouteSelected} />
      <TrafficAlerts reports={reports} />
      <ReportButton position={position} socket={socket} />
      <BottomPanel route={route} position={position} />
    </div>
  )
}

function getReportColor(type) {
  const colors = { police: '#1a73e8', accident: '#ea4335', hazard: '#ff6d00', traffic: '#fbbc04' }
  return colors[type] || '#888'
}

function getReportEmoji(type) {
  const emojis = { police: '👮', accident: '💥', hazard: '⚠️', traffic: '🚗' }
  return emojis[type] || '📍'
}
