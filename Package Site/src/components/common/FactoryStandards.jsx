import React from 'react'

export default function FactoryStandards() {
  const leftStandards = [
    'FDA',
    'BRCGS',
    'GRS',
    'DIN CERTCO',
    'TÜV OK Compost Industrial',
    'ISO 14001'
  ]

  const rightStandards = [
    'EU 10/2011',
    'FSC',
    'BPI',
    'TÜV OK Compost Home',
    'ISO 9001',
    'ISO 22000'
  ]

  return (
    <section className="py-16" style={{ backgroundColor: 'rgb(255,253,245)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">
              Factory & Product Standards
            </h2>
          </div>
          <div>
            <p className="text-lg text-gray-700">
              Our partners share our commitment to responsible practices, so you can trust that every product is held to the highest standards.
            </p>
          </div>
        </div>

        {/* Standards List */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div>
            {leftStandards.map((standard, index) => (
              <div key={index}>
                <div className="py-4 border-b border-gray-300 flex items-center gap-4">
                  <div className="w-3 h-3 bg-black rounded-full flex-shrink-0"></div>
                  <p className="text-gray-900 font-medium text-lg md:text-xl">{standard}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div>
            {rightStandards.map((standard, index) => (
              <div key={index}>
                <div className="py-4 border-b border-gray-300 flex items-center gap-4">
                  <div className="w-3 h-3 bg-black rounded-full flex-shrink-0"></div>
                  <p className="text-gray-900 font-medium text-lg md:text-xl">{standard}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
