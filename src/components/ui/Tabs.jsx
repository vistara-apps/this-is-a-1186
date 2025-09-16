import React, { useState } from 'react'

const Tabs = ({ 
  tabs, 
  defaultTab = 0, 
  onTabChange,
  className = '' 
}) => {
  const [activeTab, setActiveTab] = useState(defaultTab)
  
  const handleTabChange = (index) => {
    setActiveTab(index)
    onTabChange?.(index)
  }
  
  return (
    <div className={className}>
      <div className="border-b border-border">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => handleTabChange(index)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === index
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-border'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-6">
        {tabs[activeTab]?.content}
      </div>
    </div>
  )
}

export default Tabs