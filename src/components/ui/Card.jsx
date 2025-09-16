import React from 'react'

const Card = ({ 
  children, 
  variant = 'default', 
  className = '', 
  ...props 
}) => {
  const variants = {
    default: 'bg-surface border border-border shadow-card',
    elevated: 'bg-surface border border-border shadow-medium'
  }
  
  const classes = `rounded-lg p-6 ${variants[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card