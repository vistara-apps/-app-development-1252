import React from 'react'

const Card = ({ children, className = '', ...props }) => {
  return (
    <div 
      className={`bg-card border border-border rounded-xl shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card