import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { DeploymentProvider } from './contexts/DeploymentContext'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import NewDeployment from './pages/NewDeployment'
import DeploymentDetails from './pages/DeploymentDetails'
import Settings from './pages/Settings'

function App() {
  return (
    <AuthProvider>
      <DeploymentProvider>
        <div className="min-h-screen bg-bg">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/new-deployment" element={<NewDeployment />} />
            <Route path="/deployment/:id" element={<DeploymentDetails />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </DeploymentProvider>
    </AuthProvider>
  )
}

export default App