import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useDeployments } from '../contexts/DeploymentContext'
import { Plus, Rocket, TrendingUp, Clock } from 'lucide-react'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import DeploymentCard from '../components/deployment/DeploymentCard'

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth()
  const { deployments } = useDeployments()
  const navigate = useNavigate()
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])
  
  if (!isAuthenticated) {
    return null
  }
  
  const userDeployments = deployments.filter(d => d.userId === user?.userId)
  
  const stats = {
    total: userDeployments.length,
    deployed: userDeployments.filter(d => d.status === 'deployed').length,
    building: userDeployments.filter(d => d.status === 'building' || d.status === 'deploying').length
  }
  
  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="heading-1 text-text-primary">Welcome back, {user?.name}!</h1>
            <p className="body-text text-text-secondary">
              Manage your deployments and monitor your applications
            </p>
          </div>
          <Link to="/new-deployment">
            <Button variant="primary" size="lg">
              <Plus className="w-5 h-5 mr-2" />
              New Deployment
            </Button>
          </Link>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Rocket className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="caption text-text-secondary">Total Deployments</p>
                <p className="heading-2 text-text-primary">{stats.total}</p>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="caption text-text-secondary">Live Applications</p>
                <p className="heading-2 text-text-primary">{stats.deployed}</p>
              </div>
            </div>
          </Card>
          
          <Card>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="caption text-text-secondary">Building</p>
                <p className="heading-2 text-text-primary">{stats.building}</p>
              </div>
            </div>
          </Card>
        </div>
        
        {/* Deployments List */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="heading-2 text-text-primary">Your Deployments</h2>
            {userDeployments.length > 0 && (
              <Link to="/new-deployment">
                <Button variant="outline">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Another
                </Button>
              </Link>
            )}
          </div>
          
          {userDeployments.length === 0 ? (
            <Card className="text-center py-12">
              <Rocket className="w-16 h-16 text-text-secondary mx-auto mb-4" />
              <h3 className="heading-3 text-text-primary mb-2">No deployments yet</h3>
              <p className="body-text text-text-secondary mb-6 max-w-md mx-auto">
                Connect your first repository and deploy your application in just a few clicks.
              </p>
              <Link to="/new-deployment">
                <Button variant="primary">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Your First Deployment
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid gap-6">
              {userDeployments.map((deployment) => (
                <DeploymentCard 
                  key={deployment.deploymentId} 
                  deployment={deployment} 
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}

export default Dashboard