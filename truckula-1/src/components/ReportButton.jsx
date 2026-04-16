import React, { useState } from 'react'

const REPORT_TYPES = [
  { type: 'police',   emoji: '👮', label: 'Policía' },
  { type: 'accident', emoji: '💥', label: 'Accidente' },
  { type: 'hazard',   emoji: '⚠️', label: 'Peligro' },
  { type: 'traffic',  emoji: '🚗', label: 'Tráfico' },
]

export default function ReportButton({ position, socket }) {
  const [open, setOpen] = useState(false)

  const sendReport = (type) => {
    if (!position || !socket) return
    socket.emit('report', {
      type,
      lat: position.latitude,
      lng: position.longitude,
      description: REPORT_TYPES.find(r => r.type === type)?.label,
      timestamp: Date.now()
    })
    setOpen(false)
  }

  return (
    <>
      {open && (
        <div style={{
          position: 'fixed', bottom: 228, right: 16,
          background: '#fff', borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
          padding: 12, display: 'flex', flexDirection: 'column', gap: 8, zIndex: 102
        }}>
          {REPORT_TYPES.map(r => (
            <button key={r.type} onClick={() => sendReport(r.type)} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              background: '#f8f8f8', border: 'none', borderRadius: 10,
              padding: '10px 16px', cursor: 'pointer', fontSize: 14,
              color: '#1c1c1e', fontWeight: 500
            }}>
              <span style={{ fontSize: 20 }}>{r.emoji}</span> {r.label}
            </button>
          ))}
        </div>
      )}
      <button className="report-btn" onClick={() => setOpen(!open)} title="Reportar incidente">
        {open ? '✕' : '⚠️'}
      </button>
    </>
  )
}
