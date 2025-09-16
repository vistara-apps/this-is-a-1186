import React, { createContext, useContext, useState, useEffect } from 'react'

const DeploymentContext = createContext()

export const useDeployments = () => {
  const context = useContext(DeploymentContext)
  if (!context) {
    throw new Error('useDeployments must be used within a DeploymentProvider')
  }
  return context
}

export const DeploymentProvider = ({ children }) => {
  const [deployments, setDeployments] = useState([])
  const [serverConfigs] = useState([
    {
      configId: 'nodejs',
      name: 'Node.js',
      cpuCores: 1,
      memoryGB: 1,
      osImage: 'ubuntu-20.04'
    },
    {
      configId: 'python',
      name: 'Python/Flask',
      cpuCores: 1,
      memoryGB: 1,
      osImage: 'ubuntu-20.04'
    },
    {
      configId: 'static',
      name: 'Static Site',
      cpuCores: 0.5,
      memoryGB: 0.5,
      osImage: 'nginx'
    },
    {
      configId: 'react',
      name: 'React/SPA',
      cpuCores: 0.5,
      memoryGB: 0.5,
      osImage: 'nginx'
    }
  ])

  useEffect(() => {
    const savedDeployments = localStorage.getItem('deploybot_deployments')
    if (savedDeployments) {
      setDeployments(JSON.parse(savedDeployments))
    }
  }, [])

  const saveDeployments = (newDeployments) => {
    setDeployments(newDeployments)
    localStorage.setItem('deploybot_deployments', JSON.stringify(newDeployments))
  }

  const createDeployment = async (deploymentData) => {
    const newDeployment = {
      deploymentId: 'deploy_' + Date.now(),
      userId: deploymentData.userId,
      repositoryUrl: deploymentData.repositoryUrl,
      branch: deploymentData.branch,
      commitHash: 'abc123' + Math.random().toString(36).substr(2, 6),
      status: 'deploying',
      createdAt: new Date().toISOString(),
      liveUrl: `https://${deploymentData.repositoryUrl.split('/').pop()}-${Date.now()}.deploybot.app`,
      serverConfigPreset: deploymentData.serverConfigPreset,
      healthCheckUrl: deploymentData.healthCheckUrl || '/health',
      name: deploymentData.name || deploymentData.repositoryUrl.split('/').pop()
    }

    const updatedDeployments = [...deployments, newDeployment]
    saveDeployments(updatedDeployments)

    // Simulate deployment process
    setTimeout(() => {
      updateDeploymentStatus(newDeployment.deploymentId, 'building')
    }, 1000)

    setTimeout(() => {
      updateDeploymentStatus(newDeployment.deploymentId, 'deployed')
    }, 5000)

    return newDeployment
  }

  const updateDeploymentStatus = (deploymentId, status) => {
    const updatedDeployments = deployments.map(deployment =>
      deployment.deploymentId === deploymentId
        ? { ...deployment, status }
        : deployment
    )
    saveDeployments(updatedDeployments)
  }

  const triggerRedeployment = async (deploymentId) => {
    updateDeploymentStatus(deploymentId, 'deploying')
    
    setTimeout(() => {
      updateDeploymentStatus(deploymentId, 'building')
    }, 1000)

    setTimeout(() => {
      updateDeploymentStatus(deploymentId, 'deployed')
    }, 4000)
  }

  const rollbackDeployment = async (deploymentId) => {
    updateDeploymentStatus(deploymentId, 'rolling-back')
    
    setTimeout(() => {
      updateDeploymentStatus(deploymentId, 'deployed')
    }, 2000)
  }

  const scaleDeployment = async (deploymentId, newConfig) => {
    const updatedDeployments = deployments.map(deployment =>
      deployment.deploymentId === deploymentId
        ? { ...deployment, serverConfigPreset: newConfig }
        : deployment
    )
    saveDeployments(updatedDeployments)
  }

  return (
    <DeploymentContext.Provider value={{
      deployments,
      serverConfigs,
      createDeployment,
      updateDeploymentStatus,
      triggerRedeployment,
      rollbackDeployment,
      scaleDeployment
    }}>
      {children}
    </DeploymentContext.Provider>
  )
}