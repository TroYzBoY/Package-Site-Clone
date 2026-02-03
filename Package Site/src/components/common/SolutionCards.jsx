import React from 'react'
import { Link } from 'react-router-dom'

export default function SolutionCards() {
  const solutions = [
    {
      id: 'food-service',
      title: 'Food Service',
      description: 'Your food service packaging is an extension of your brand experience. Have functional and on-brand items like cups, tubs, bowls, and more readily available for takeout, catering, and deli food. Choose standard containers, customised or designed from scratch.',
      link: '/food-service',
      image: '/images/food-service-bg.jpg' // Placeholder - will be replaced with actual image
    },
    {
      id: 'food-processing',
      title: 'Food Processing',
      description: 'Work with Yucca to take the complexity out of food processing. We can help local and international businesses streamline production and maintain product quality.',
      link: '/food-processing',
      image: '/images/food-processing-bg.jpg' // Placeholder - will be replaced with actual image
    },
    {
      id: 'agriculture',
      title: 'Agriculture',
      description: 'Ensure that your produce remains crisp and fresh from the harvesting phase to the moment it hits store shelves. Growers, packhouses, exporters, and retailers trust Yucca Packaging to match shape, size, and material to their needs.',
      link: '/agriculture',
      image: '/images/agriculture-bg.jpg' // Placeholder - will be replaced with actual image
    }
  ]

  return (
    <section className="relative py-16 bg-white min-h-[500px]">
      {/* Background image with meat products */}
      <div className="absolute inset-0">
        <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: 'url(/images/meat-products-bg.jpg)' }}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((solution, index) => {
            const isMiddle = index === 1
            return (
              <div
                key={solution.id}
                className="group relative h-96 rounded-lg overflow-hidden transition-all duration-300 cursor-pointer"
              >
                {/* Overlay - translucent for side cards, white for middle card */}
                <div className={`absolute inset-0 transition-all duration-300 ${
                  isMiddle ? 'bg-white' : 'bg-black/60 group-hover:bg-white'
                }`}></div>
                
                {/* Content */}
                <div className="relative h-full p-8 flex flex-col justify-between">
                  <div className={`transition-all duration-300 ${
                    isMiddle ? 'text-gray-900' : 'text-white group-hover:text-gray-900'
                  }`}>
                    <h3 className="text-3xl font-bold mb-4">{solution.title}</h3>
                    
                    {/* Description - always visible for middle, visible on hover for others */}
                    <div className={`transition-all duration-300 ${
                      isMiddle ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}>
                      <p className={`text-base mb-4 ${
                        isMiddle ? 'text-gray-600' : 'group-hover:text-gray-600'
                      }`}>
                        {solution.description}
                      </p>
                      <Link 
                        to={solution.link} 
                        className="inline-block text-sm font-medium border-b border-current pb-1 hover:opacity-80 transition-opacity"
                      >
                        Tell me more →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
