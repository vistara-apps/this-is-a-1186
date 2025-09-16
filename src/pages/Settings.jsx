import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Crown, CreditCard, User, Bell } from 'lucide-react'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import Alert from '../components/ui/Alert'

const Settings = () => {
  const { user, updateSubscription } = useAuth()
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || ''
  })
  const [notifications, setNotifications] = useState({
    deployments: true,
    health: true,
    billing: false
  })
  
  const handleProfileUpdate = (e) => {
    e.preventDefault()
    // Mock profile update
    console.log('Profile updated:', profile)
  }
  
  const handleSubscriptionChange = (tier) => {
    updateSubscription(tier)
  }
  
  const subscriptionTiers = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      features: ['3 deployments/month', 'Basic monitoring', 'Community support']
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: '/month',
      features: ['Unlimited deployments', 'Advanced monitoring', 'Priority support', 'Custom domains']
    },
    {
      id: 'business',
      name: 'Business',
      price: '$49',
      period: '/month',
      features: ['Everything in Pro', 'Enterprise support', 'SLA guarantees', 'Multi-region']
    }
  ]
  
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="heading-1 text-text-primary mb-2">Settings</h1>
          <p className="body-text text-text-secondary">
            Manage your account, subscription, and preferences
          </p>
        </div>
        
        {/* Profile Settings */}
        <Card>
          <div className="flex items-center space-x-2 mb-6">
            <User className="w-5 h-5 text-primary" />
            <h2 className="heading-3 text-text-primary">Profile</h2>
          </div>
          
          <form onSubmit={handleProfileUpdate} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input
                label="Name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
              <Input
                label="Email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <Button type="submit" variant="outline">
              Update Profile
            </Button>
          </form>
        </Card>
        
        {/* Subscription */}
        <Card>
          <div className="flex items-center space-x-2 mb-6">
            <Crown className="w-5 h-5 text-primary" />
            <h2 className="heading-3 text-text-primary">Subscription</h2>
          </div>
          
          <div className="mb-6">
            <Alert variant="info">
              <strong>Current Plan:</strong> You're on the {user?.subscriptionTier} plan.
            </Alert>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {subscriptionTiers.map((tier) => (
              <div
                key={tier.id}
                className={`border rounded-lg p-6 ${
                  user?.subscriptionTier === tier.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border'
                }`}
              >
                <div className="text-center mb-4">
                  <h3 className="heading-3 text-text-primary">{tier.name}</h3>
                  <div className="flex items-baseline justify-center mt-2">
                    <span className="text-2xl font-bold text-text-primary">{tier.price}</span>
                    <span className="text-text-secondary ml-1">{tier.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-2 mb-6">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="text-sm text-text-secondary">
                      • {feature}
                    </li>
                  ))}
                </ul>
                
                {user?.subscriptionTier === tier.id ? (
                  <Button variant="outline" size="sm" className="w-full" disabled>
                    Current Plan
                  </Button>
                ) : (
                  <Button
                    variant={tier.id === 'pro' ? 'primary' : 'outline'}
                    size="sm"
                    className="w-full"
                    onClick={() => handleSubscriptionChange(tier.id)}
                  >
                    {tier.id === 'free' ? 'Downgrade' : 'Upgrade'}
                  </Button>
                )}
              </div>
            ))}
          </div>
        </Card>
        
        {/* Billing */}
        <Card>
          <div className="flex items-center space-x-2 mb-6">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="heading-3 text-text-primary">Billing</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-bg rounded-lg">
              <div>
                <div className="font-medium text-text-primary">Next billing date</div>
                <div className="text-sm text-text-secondary">January 15, 2024</div>
              </div>
              <div className="text-right">
                <div className="font-medium text-text-primary">$15.00</div>
                <div className="text-sm text-text-secondary">Monthly</div>
              </div>
            </div>
            
            <Button variant="outline">
              Update Payment Method
            </Button>
          </div>
        </Card>
        
        {/* Notifications */}
        <Card>
          <div className="flex items-center space-x-2 mb-6">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="heading-3 text-text-primary">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-text-primary capitalize">
                    {key === 'health' ? 'Health Alerts' : key} Notifications
                  </div>
                  <div className="text-sm text-text-secondary">
                    Receive notifications about {key} events
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={value}
                    onChange={(e) => setNotifications({
                      ...notifications,
                      [key]: e.target.checked
                    })}
                  />
                  <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  )
}

export default Settings