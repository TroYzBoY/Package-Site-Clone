import React from 'react'

export default function InfiniteScroll({ items, direction = 'left', className = '' }) {
  const defaultClasses = className || 'font-medium text-lg text-gray-900'
  
  return (
    <div className="overflow-hidden relative">
      <div className={`flex ${direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right'}`}>
        {/* First set */}
        <div className="flex gap-8 whitespace-nowrap">
          {items.map((item, index) => (
            <span key={`first-${index}`} className={defaultClasses}>
              {item}
            </span>
          ))}
        </div>
        {/* Duplicate for seamless loop */}
        <div className="flex gap-8 whitespace-nowrap ml-8">
          {items.map((item, index) => (
            <span key={`second-${index}`} className={defaultClasses}>
              {item}
            </span>
          ))}
        </div>
        {/* Third set for smoother loop */}
        <div className="flex gap-8 whitespace-nowrap ml-8">
          {items.map((item, index) => (
            <span key={`third-${index}`} className={defaultClasses}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
