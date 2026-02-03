import React from 'react'
import InfiniteScroll from './InfiniteScroll'

export default function StandardsScroll() {
  const leftColumn = [
    'FDA',
    'BRCGS',
    'GRS',
    'DIN CERTCO',
    'TÜV OK Compost Industrial',
    'ISO 14001',
    'ISO 45001'
  ]

  const rightColumn = [
    'EU 10/2011',
    'FSC',
    'BPI',
    'TÜV OK Compost Home',
    'ISO 9001',
    'ISO 22000',
    'FSSC 22000'
  ]

  // Combine for scrolling
  const allStandards = [...leftColumn, ...rightColumn]

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-end mb-8">
          <p className="text-gray-600 max-w-md text-right text-sm">
            Our partners share our commitment to responsible practices, so you can trust that every product is held to the highest standards.
          </p>
        </div>
        
        <h2 className="text-4xl font-bold text-gray-900 mb-12">Factory & Product Standards</h2>
        
        {/* Static two-column layout */}
        <div className="grid md:grid-cols-2 gap-8 mb-8 max-w-4xl">
          <div className="space-y-4">
            {leftColumn.map((standard, index) => (
              <div key={index} className="flex items-center gap-3 border-b border-gray-200 pb-3">
                <div className="w-2 h-2 bg-black rounded-full flex-shrink-0"></div>
                <span className="text-gray-900 font-medium">{standard}</span>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {rightColumn.map((standard, index) => (
              <div key={index} className="flex items-center gap-3 border-b border-gray-200 pb-3">
                <div className="w-2 h-2 bg-black rounded-full flex-shrink-0"></div>
                <span className="text-gray-900 font-medium">{standard}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Scrolling Standards List at bottom */}
        <div className="overflow-hidden py-4 border-t border-gray-200">
          <InfiniteScroll items={allStandards} direction="left" />
        </div>
      </div>
    </section>
  )
}
