import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('deploybot_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email) => {
    // Simulate GitHub OAuth login
    const mockUser = {
      userId: 'user_' + Date.now(),
      email,
      subscriptionTier: 'free',
      gitProviderAccessToken: 'mock_github_token_' + Date.now(),
      name: email.split('@')[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    }
    
    setUser(mockUser)
    localStorage.setItem('deploybot_user', JSON.stringify(mockUser))
    return mockUser
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('deploybot_user')
  }

  const updateSubscription = (tier) => {
    const updatedUser = { ...user, subscriptionTier: tier }
    setUser(updatedUser)
    localStorage.setItem('deploybot_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      logout,
      updateSubscription,
      isAuthenticated: !!user
    }}>
      {children}
    </AuthContext.Provider>
  )
}