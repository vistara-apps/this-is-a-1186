import React from 'react'
import { Link } from 'react-router-dom'
import { 
  ExternalLink, 
  GitBranch, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Loader2
} from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'

const DeploymentCard = ({ deployment }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'deployed':
        return 'text-success'
      case 'deploying':
      case 'building':
        return 'text-warning'
      case 'failed':
        return 'text-danger'
      default:
        return 'text-text-secondary'
    }
  }
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'deployed':
        return <CheckCircle className="w-4 h-4" />
      case 'deploying':
      case 'building':
        return <Loader2 className="w-4 h-4 animate-spin" />
      case 'failed':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }
  
  return (
    <Card className="hover:shadow-medium transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="heading-3 text-text-primary mb-1">{deployment.name}</h3>
          <div className="flex items-center space-x-2 text-sm text-text-secondary">
            <GitBranch className="w-4 h-4" />
            <span>{deployment.branch}</span>
            <span>•</span>
            <span>{deployment.commitHash}</span>
          </div>
        </div>
        <div className={`flex items-center space-x-1 ${getStatusColor(deployment.status)}`}>
          {getStatusIcon(deployment.status)}
          <span className="text-sm font-medium capitalize">{deployment.status}</span>
        </div>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="text-sm">
          <span className="text-text-secondary">Repository:</span>
          <span className="ml-2 text-text-primary">{deployment.repositoryUrl}</span>
        </div>
        <div className="text-sm">
          <span className="text-text-secondary">Created:</span>
          <span className="ml-2 text-text-primary">{formatDate(deployment.createdAt)}</span>
        </div>
        <div className="text-sm">
          <span className="text-text-secondary">Config:</span>
          <span className="ml-2 text-text-primary capitalize">{deployment.serverConfigPreset}</span>
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          {deployment.status === 'deployed' && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.open(deployment.liveUrl, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              View Live
            </Button>
          )}
          <Link to={`/deployment/${deployment.deploymentId}`}>
            <Button variant="ghost" size="sm">
              Manage
            </Button>
          </Link>
        </div>
        {deployment.status === 'deployed' && (
          <div className="text-sm text-text-secondary">
            {deployment.liveUrl}
          </div>
        )}
      </div>
    </Card>
  )
}

export default DeploymentCard