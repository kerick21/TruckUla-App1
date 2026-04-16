import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MapPage from './components/MapPage'
import LoginPage from './components/LoginPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MapPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  )
}
