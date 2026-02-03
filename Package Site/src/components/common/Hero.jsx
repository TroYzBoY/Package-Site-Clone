import React from 'react'
import { Link } from 'react-router-dom'
import navbarBg from '../../assets/images/yucca navbar.jpg'
import SolutionCard from './SolutionCard'

export default function Hero() {
  return (
    <section 
      className="relative py-20 md:py-32 bg-cover bg-center bg-no-repeat min-h-screen -mt-20"
      style={{ 
        backgroundImage: `url(${navbarBg})`
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-12 leading-tight">
              Packaging that Performs. Innovated for Industry Leaders.
            </h1>
            
            {/* Three Solution Cards Overlay */}
            <div className="grid grid-cols-3 gap-4 mb-8" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
              <SolutionCard
                title="Food Service"
                description="Your food service packaging is an extension of your brand experience. Have functional and on-brand items like cups, tubs, bowls, and more readily available for takeout, catering, and deli food. Choose standard containers, customised or designed from scratch."
                link="/food-service"
              />
              <SolutionCard
                title="Food Processing"
                description="Work with Yucca to take the complexity out of food processing. We can help local and international businesses streamline production and maintain product quality."
                link="/food-processing"
              />
              <SolutionCard
                title="Agriculture"
                description="Ensure that your produce remains crisp and fresh from the harvesting phase to the moment it hits store shelves. Growers, packhouses, exporters, and retailers trust Yucca Packaging to match shape, size, and material to their needs."
                link="/agriculture"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
