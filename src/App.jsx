import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Home from './pages/Home'
import LiveInsights from './pages/LiveInsights'
import LiveShield from './pages/LiveShield'
import LiveMonitor from './pages/LiveMonitor'
import DeepDive from './pages/DeepDive'
import Personas from './pages/Personas'
import AgendarRelatorios from './pages/AgendarRelatorios'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/home" replace />} />
            <Route path="home" element={<Home />} />
            <Route path="live-insights" element={<LiveInsights />} />
            <Route path="live-shield" element={<LiveShield />} />
            <Route path="live-monitor" element={<LiveMonitor />} />
            <Route path="deep-dive" element={<DeepDive />} />
            <Route path="personas" element={<Personas />} />
            <Route path="agendar-relatorios" element={<AgendarRelatorios />} />
          </Route>
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
