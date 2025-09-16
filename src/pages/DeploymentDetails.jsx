import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDeployments } from '../contexts/DeploymentContext'
import { 
  ExternalLink, 
  GitBranch, 
  Settings, 
  Activity,
  RotateCcw,
  Play,
  TrendingUp,
  AlertTriangle
} from 'lucide-react'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Alert from '../components/ui/Alert'
import Tabs from '../components/ui/Tabs'
import Select from '../components/ui/Select'

const DeploymentDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { deployments, serverConfigs, triggerRedeployment, rollbackDeployment, scaleDeployment } = useDeployments()
  const [scaling, setScaling] = useState(false)
  
  const deployment = deployments.find(d => d.deploymentId === id)
  
  if (!deployment) {
    return (
      <AppShell>
        <div className="text-center py-12">
          <h1 className="heading-1 text-text-primary mb-4">Deployment not found</h1>
          <Button onClick={() => navigate('/dashboard')}>
            Back to Dashboard
          </Button>
        </div>
      </AppShell>
    )
  }
  
  const currentConfig = serverConfigs.find(c => c.configId === deployment.serverConfigPreset)
  
  const handleRedeploy = async () => {
    await triggerRedeployment(deployment.deploymentId)
  }
  
  const handleRollback = async () => {
    await rollbackDeployment(deployment.deploymentId)
  }
  
  const handleScale = async (newConfigId) => {
    setScaling(true)
    await scaleDeployment(deployment.deploymentId, newConfigId)
    setScaling(false)
  }
  
  const configOptions = serverConfigs.map(config => ({
    value: config.configId,
    label: `${config.name} (${config.cpuCores} CPU, ${config.memoryGB}GB RAM)`
  }))
  
  const tabs = [
    {
      label: 'Overview',
      content: (
        <div className="space-y-6">
          {/* Status Alert */}
          {deployment.status === 'deployed' && (
            <Alert variant="success">
              <strong>Deployment successful!</strong> Your application is live and healthy.
            </Alert>
          )}
          
          {deployment.status === 'deploying' && (
            <Alert variant="info">
              <strong>Deployment in progress...</strong> Your application is being deployed.
            </Alert>
          )}
          
          {deployment.status === 'failed' && (
            <Alert variant="danger">
              <strong>Deployment failed!</strong> Check the logs for more information.
            </Alert>
          )}
          
          {/* Quick Actions */}
          <Card>
            <h3 className="heading-3 text-text-primary mb-4">Quick Actions</h3>
            <div className="flex flex-wrap gap-3">
              {deployment.status === 'deployed' && (
                <Button
                  variant="outline"
                  onClick={() => window.open(deployment.liveUrl, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Live Site
                </Button>
              )}
              
              <Button
                variant="outline"
                onClick={handleRedeploy}
                disabled={deployment.status === 'deploying'}
              >
                <Play className="w-4 h-4 mr-2" />
                Redeploy
              </Button>
              
              {deployment.status === 'deployed' && (
                <Button
                  variant="danger"
                  onClick={handleRollback}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Rollback
                </Button>
              )}
            </div>
          </Card>
          
          {/* Deployment Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <h3 className="heading-3 text-text-primary mb-4">Deployment Information</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-text-secondary">Repository:</span>
                  <p className="text-text-primary">{deployment.repositoryUrl}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-text-secondary">Branch:</span>
                  <p className="text-text-primary">{deployment.branch}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-text-secondary">Commit:</span>
                  <p className="text-text-primary font-mono">{deployment.commitHash}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-text-secondary">Created:</span>
                  <p className="text-text-primary">{new Date(deployment.createdAt).toLocaleString()}</p>
                </div>
              </div>
            </Card>
            
            <Card>
              <h3 className="heading-3 text-text-primary mb-4">Server Configuration</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm font-medium text-text-secondary">Environment:</span>
                  <p className="text-text-primary capitalize">{currentConfig?.name}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-text-secondary">CPU Cores:</span>
                  <p className="text-text-primary">{currentConfig?.cpuCores}</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-text-secondary">Memory:</span>
                  <p className="text-text-primary">{currentConfig?.memoryGB}GB</p>
                </div>
                <div>
                  <span className="text-sm font-medium text-text-secondary">Health Check:</span>
                  <p className="text-text-primary">{deployment.healthCheckUrl}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },
    {
      label: 'Scaling',
      content: (
        <div className="space-y-6">
          <Card>
            <h3 className="heading-3 text-text-primary mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Scale Resources
            </h3>
            <p className="body-text text-text-secondary mb-6">
              Adjust your server resources based on your application's needs. Changes will take effect immediately.
            </p>
            
            <div className="space-y-4">
              <Select
                label="Server Configuration"
                options={configOptions}
                value={deployment.serverConfigPreset}
                onChange={handleScale}
              />
              
              {scaling && (
                <Alert variant="info">
                  <strong>Scaling in progress...</strong> Your resources are being updated.
                </Alert>
              )}
              
              <Alert variant="warning">
                <AlertTriangle className="w-4 h-4 mr-2" />
                <strong>Note:</strong> Scaling may cause a brief interruption in service while resources are updated.
              </Alert>
            </div>
          </Card>
          
          <Card>
            <h3 className="heading-3 text-text-primary mb-4">Current Usage</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-bg rounded-lg">
                <div className="text-2xl font-bold text-primary">87%</div>
                <div className="text-sm text-text-secondary">CPU Usage</div>
              </div>
              <div className="text-center p-4 bg-bg rounded-lg">
                <div className="text-2xl font-bold text-success">64%</div>
                <div className="text-sm text-text-secondary">Memory Usage</div>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      label: 'Health & Monitoring',
      content: (
        <div className="space-y-6">
          <Card>
            <h3 className="heading-3 text-text-primary mb-4 flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Health Status
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-success/10 border border-success/20 rounded-lg">
                <div>
                  <div className="font-medium text-success">Application Health</div>
                  <div className="text-sm text-text-secondary">Last checked: 2 minutes ago</div>
                </div>
                <div className="w-3 h-3 bg-success rounded-full"></div>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-success/10 border border-success/20 rounded-lg">
                <div>
                  <div className="font-medium text-success">Server Health</div>
                  <div className="text-sm text-text-secondary">Last checked: 1 minute ago</div>
                </div>
                <div className="w-3 h-3 bg-success rounded-full"></div>
              </div>
            </div>
          </Card>
          
          <Card>
            <h3 className="heading-3 text-text-primary mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-bg rounded-lg">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Health check passed</div>
                  <div className="text-xs text-text-secondary">2 minutes ago</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-bg rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Deployment completed</div>
                  <div className="text-xs text-text-secondary">1 hour ago</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-bg rounded-lg">
                <div className="w-2 h-2 bg-warning rounded-full"></div>
                <div className="flex-1">
                  <div className="text-sm font-medium">Build started</div>
                  <div className="text-xs text-text-secondary">1 hour ago</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )
    }
  ]
  
  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/dashboard')}
              >
                ← Back
              </Button>
            </div>
            <h1 className="heading-1 text-text-primary">{deployment.name}</h1>
            <div className="flex items-center space-x-4 mt-2">
              <div className="flex items-center space-x-2 text-text-secondary">
                <GitBranch className="w-4 h-4" />
                <span>{deployment.branch}</span>
              </div>
              <div className={`flex items-center space-x-1 ${
                deployment.status === 'deployed' ? 'text-success' :
                deployment.status === 'failed' ? 'text-danger' : 'text-warning'
              }`}>
                <div className="w-2 h-2 bg-current rounded-full"></div>
                <span className="text-sm font-medium capitalize">{deployment.status}</span>
              </div>
            </div>
          </div>
          
          {deployment.status === 'deployed' && (
            <Button
              variant="primary"
              onClick={() => window.open(deployment.liveUrl, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              View Live
            </Button>
          )}
        </div>
        
        {/* Tabs */}
        <Tabs tabs={tabs} />
      </div>
    </AppShell>
  )
}

export default DeploymentDetails