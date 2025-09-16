import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  Rocket, 
  Zap, 
  Shield, 
  TrendingUp, 
  Github,
  CheckCircle,
  ArrowRight
} from 'lucide-react'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'

const LandingPage = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  
  const handleLogin = async (e) => {
    e.preventDefault()
    if (!email) return
    
    setLoading(true)
    try {
      await login(email)
      navigate('/dashboard')
    } catch (error) {
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }
  
  const features = [
    {
      icon: Zap,
      title: 'One-Click Deployment',
      description: 'Deploy your applications instantly from any Git repository with zero configuration required.'
    },
    {
      icon: Shield,
      title: 'Smart Health Monitoring',
      description: 'Automatic health checks and instant rollbacks ensure your applications stay online 24/7.'
    },
    {
      icon: TrendingUp,
      title: 'Effortless Scaling',
      description: 'Scale your resources up or down with a simple interface. Pay only for what you use.'
    }
  ]
  
  const pricing = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for trying out DeployBot',
      features: [
        '3 deployments per month',
        'Basic health monitoring',
        'Community support',
        'Standard scaling options'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Pro',
      price: '$15',
      period: '/month',
      description: 'For serious solo builders',
      features: [
        'Unlimited deployments',
        'Advanced health monitoring',
        'Priority support',
        'Auto-scaling',
        'Custom domains',
        'Team collaboration'
      ],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Business',
      price: '$49',
      period: '/month',
      description: 'For growing businesses',
      features: [
        'Everything in Pro',
        'Enterprise support',
        'Custom configurations',
        'SLA guarantees',
        'Advanced analytics',
        'Multi-region deployments'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ]
  
  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Rocket className="w-8 h-8 text-primary" />
              <span className="heading-3 text-text-primary">DeployBot</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#features" className="text-text-secondary hover:text-text-primary">Features</a>
              <a href="#pricing" className="text-text-secondary hover:text-text-primary">Pricing</a>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-display text-text-primary mb-6 max-w-4xl mx-auto">
            Go from Code Commit straight to Live, 
            <span className="text-primary"> Instantly</span>
          </h1>
          <p className="body-text text-text-secondary mb-8 max-w-2xl mx-auto">
            The simplest deployment platform for solo builders. Connect your GitHub repository, 
            choose your configuration, and deploy with one click. No DevOps knowledge required.
          </p>
          
          {/* Login Form */}
          <div className="max-w-md mx-auto">
            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                type="email"
                placeholder="Enter your email to get started"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button 
                type="submit" 
                variant="accent" 
                size="lg" 
                loading={loading}
                className="w-full"
              >
                <Github className="w-5 h-5 mr-2" />
                Start with GitHub
              </Button>
            </form>
            <p className="caption text-text-secondary mt-4">
              No credit card required • Free tier available
            </p>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="features" className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-1 text-text-primary mb-4">
              Everything you need to deploy with confidence
            </h2>
            <p className="body-text text-text-secondary max-w-2xl mx-auto">
              Focus on building your product while DeployBot handles the infrastructure complexity
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="heading-3 text-text-primary mb-2">{feature.title}</h3>
                <p className="body-text text-text-secondary">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="heading-1 text-text-primary mb-4">
              Simple, transparent pricing
            </h2>
            <p className="body-text text-text-secondary max-w-2xl mx-auto">
              Start free and scale as you grow. No hidden fees or surprise charges.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <Card 
                key={index} 
                className={`relative ${plan.popular ? 'border-primary shadow-medium' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="heading-2 text-text-primary mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                    <span className="text-text-secondary ml-1">{plan.period}</span>
                  </div>
                  <p className="caption text-text-secondary mt-2">{plan.description}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                      <span className="text-sm text-text-primary">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.popular ? 'primary' : 'outline'} 
                  className="w-full"
                  onClick={() => {
                    if (plan.name === 'Free') {
                      document.querySelector('input[type="email"]')?.focus()
                    }
                  }}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-surface border-t border-border py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Rocket className="w-6 h-6 text-primary" />
            <span className="heading-3 text-text-primary">DeployBot</span>
          </div>
          <p className="caption text-text-secondary">
            © 2024 DeployBot. Built for solo builders who ship fast.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage