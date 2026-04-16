import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, form)
      localStorage.setItem('token', res.data.token)
      navigate('/')
    } catch {
      setError('Credenciales incorrectas')
    }
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#1c1c1e',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        background: '#fff', borderRadius: 20, padding: 36,
        width: 340, boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 48 }}>🗺️</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1c1c1e' }}>TruckUla</h1>
          <p style={{ color: '#888', fontSize: 14 }}>Navegación para camioneros</p>
        </div>
        {error && <div style={{ color: '#ea4335', marginBottom: 12, fontSize: 14 }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="email" placeholder="Email"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={{ padding: '12px 16px', borderRadius: 10, border: '1.5px solid #e0e0e0', fontSize: 15 }}
          />
          <input
            type="password" placeholder="Contraseña"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            style={{ padding: '12px 16px', borderRadius: 10, border: '1.5px solid #e0e0e0', fontSize: 15 }}
          />
          <button type="submit" style={{
            background: '#1a73e8', color: '#fff', border: 'none',
            borderRadius: 10, padding: '13px', fontSize: 16,
            fontWeight: 600, cursor: 'pointer', marginTop: 4
          }}>
            Entrar
          </button>
        </form>
      </div>
    </div>
  )
}
