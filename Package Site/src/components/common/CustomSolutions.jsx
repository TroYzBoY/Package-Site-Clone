import React from 'react'
import InfiniteScroll from './InfiniteScroll'
import containerImage from '../../assets/images/custom-container.png'

export default function CustomSolutions() {

  const scrollItems = [
    "Not sure what's possible? Get in touch to find out."
  ]

  return (
    <section className="relative border-t border-b border-white/20" style={{ backgroundColor: 'rgb(18,39,29)' }}>
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Left Side - Text */}
          <div className="w-full md:w-[70%]">
            <p className="text-white text-sm mb-4">Custom Solutions</p>
            <h2 className="text-5xl md:text-6xl lg:text-6xl text-white mb-6 leading-tight">
              Brands that thrive invest in custom-designed packaging. Let us help bring your vision to life.
            </h2>
          </div>

          {/* Right Side - Image */}
          <div className="absolute right-0 w-full md:w-[30%] justify-end items-center">
            <img
              src={containerImage}
              alt="Custom packaging container"
              className="w-full max-w-md h-auto object-contain"
            />
          </div>
        </div>
      </div>


      {/* Endless Scroll at Bottom */}
      <div className="border-t border-b border-white py-12 md:py-16 mb-16">
        <InfiniteScroll items={scrollItems} direction="left" className="text-white text-2xl md:text-3xl lg:text-5xl" />
      </div>
    </section>
  )
}
