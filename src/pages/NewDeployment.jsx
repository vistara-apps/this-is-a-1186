import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useDeployments } from '../contexts/DeploymentContext'
import { GitBranch, Globe, Settings } from 'lucide-react'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Card from '../components/ui/Card'
import Alert from '../components/ui/Alert'

const NewDeployment = () => {
  const { user } = useAuth()
  const { createDeployment, serverConfigs } = useDeployments()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    name: '',
    repositoryUrl: '',
    branch: 'main',
    serverConfigPreset: '',
    healthCheckUrl: '/health'
  })
  
  const [repositories] = useState([
    'https://github.com/user/react-portfolio',
    'https://github.com/user/node-api',
    'https://github.com/user/static-site',
    'https://github.com/user/next-blog',
    'https://github.com/user/vue-dashboard'
  ])
  
  const [branches] = useState(['main', 'develop', 'staging', 'production'])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!formData.name || !formData.repositoryUrl || !formData.serverConfigPreset) {
      setError('Please fill in all required fields')
      return
    }
    
    setLoading(true)
    try {
      const deploymentData = {
        ...formData,
        userId: user.userId
      }
      
      const deployment = await createDeployment(deploymentData)
      navigate(`/deployment/${deployment.deploymentId}`)
    } catch (err) {
      setError('Failed to create deployment. Please try again.')
    } finally {
      setLoading(false)
    }
  }
  
  const configOptions = serverConfigs.map(config => ({
    value: config.configId,
    label: `${config.name} (${config.cpuCores} CPU, ${config.memoryGB}GB RAM)`
  }))
  
  const repositoryOptions = repositories.map(repo => ({
    value: repo,
    label: repo.split('/').pop()
  }))
  
  const branchOptions = branches.map(branch => ({
    value: branch,
    label: branch
  }))
  
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="heading-1 text-text-primary mb-2">Create New Deployment</h1>
          <p className="body-text text-text-secondary">
            Deploy your application in just a few steps
          </p>
        </div>
        
        {error && (
          <Alert variant="danger">
            {error}
          </Alert>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Repository Configuration */}
          <Card>
            <div className="flex items-center space-x-2 mb-4">
              <GitBranch className="w-5 h-5 text-primary" />
              <h2 className="heading-3 text-text-primary">Repository Configuration</h2>
            </div>
            
            <div className="space-y-4">
              <Input
                label="Deployment Name"
                placeholder="My awesome app"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              
              <Select
                label="Repository"
                options={repositoryOptions}
                value={formData.repositoryUrl}
                onChange={(value) => setFormData({ ...formData, repositoryUrl: value })}
                placeholder="Select a repository..."
                required
              />
              
              <Select
                label="Branch"
                options={branchOptions}
                value={formData.branch}
                onChange={(value) => setFormData({ ...formData, branch: value })}
                required
              />
            </div>
          </Card>
          
          {/* Server Configuration */}
          <Card>
            <div className="flex items-center space-x-2 mb-4">
              <Settings className="w-5 h-5 text-primary" />
              <h2 className="heading-3 text-text-primary">Server Configuration</h2>
            </div>
            
            <div className="space-y-4">
              <Select
                label="Environment Preset"
                options={configOptions}
                value={formData.serverConfigPreset}
                onChange={(value) => setFormData({ ...formData, serverConfigPreset: value })}
                placeholder="Choose your stack..."
                required
              />
              
              <Alert variant="info">
                <strong>Pro tip:</strong> Choose the preset that matches your application stack. 
                This ensures optimal performance and compatibility.
              </Alert>
            </div>
          </Card>
          
          {/* Health Check Configuration */}
          <Card>
            <div className="flex items-center space-x-2 mb-4">
              <Globe className="w-5 h-5 text-primary" />
              <h2 className="heading-3 text-text-primary">Health Check</h2>
            </div>
            
            <div className="space-y-4">
              <Input
                label="Health Check Endpoint"
                placeholder="/health"
                value={formData.healthCheckUrl}
                onChange={(e) => setFormData({ ...formData, healthCheckUrl: e.target.value })}
                help="DeployBot will monitor this endpoint to ensure your app stays healthy"
              />
              
              <Alert variant="info">
                <strong>Health monitoring:</strong> We'll automatically check your application health 
                and rollback if any issues are detected.
              </Alert>
            </div>
          </Card>
          
          {/* Deploy Button */}
          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/dashboard')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              size="lg"
            >
              Deploy Application
            </Button>
          </div>
        </form>
      </div>
    </AppShell>
  )
}

export default NewDeployment