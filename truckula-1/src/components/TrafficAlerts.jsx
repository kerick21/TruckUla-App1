import React from 'react'

export default function TrafficAlerts({ reports }) {
  if (!reports.length) return null
  const latest = reports.slice(0, 2)

  return (
    <div style={{ position: 'fixed', top: 80, left: 16, right: 16, zIndex: 99 }}>
      {latest.map((r, i) => (
        <div key={i} className="traffic-alert">
          <span style={{ fontSize: 18 }}>
            {r.type === 'police' ? '👮' : r.type === 'accident' ? '💥' : r.type === 'traffic' ? '🚗' : '⚠️'}
          </span>
          <div>
            <strong>{r.description}</strong>
            <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>
              {Math.floor((Date.now() - r.timestamp) / 60000)} min atrás
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
