// BottomPanel.jsx
import React from 'react'

export function BottomPanel({ route, position }) {
  return (
    <div className="bottom-panel">
      {route ? (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 700, color: '#1a73e8' }}>
                {route.duration} min
              </div>
              <div style={{ color: '#666', fontSize: 14 }}>{route.distance} km</div>
            </div>
            <button style={{
              background: '#1a73e8', color: '#fff', border: 'none',
              borderRadius: 24, padding: '12px 28px', fontSize: 16,
              fontWeight: 600, cursor: 'pointer'
            }}>
              Iniciar
            </button>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', color: '#888', fontSize: 14 }}>
          <div style={{ fontSize: 20, marginBottom: 4 }}>🗺️</div>
          Busca un destino para comenzar
        </div>
      )}
    </div>
  )
}

export default BottomPanel
