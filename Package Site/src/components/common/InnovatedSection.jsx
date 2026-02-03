import React from 'react'
import { Link } from 'react-router-dom'
import footerImage1 from '../../assets/images/footer-image-1.jpg'
import footerImage2 from '../../assets/images/footer-image-2.jpg'
import footerImage3 from '../../assets/images/footer-image-3.jpg'
import logo from '../../assets/images/logo-icon.svg'

export default function InnovatedSection() {
  const solutions = [
    { title: 'Food Service', link: '/food-service', image: footerImage1 },
    { title: 'Food Processing', link: '/food-processing', image: footerImage2 },
    { title: 'Agriculture', link: '/agriculture', image: footerImage3 }
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="py-16 relative" style={{ backgroundColor: 'rgb(255,253,245)' }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="flex justify-between items-start mb-16">
          {/* Left - Title */}
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-5xl" style={{ color: 'rgb(18,39,29)' }}>
              Innovated for Industry Leaders.
            </h2>
          </div>

          {/* Right - Scroll to Top Button */}
          <button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-lg border-2 flex items-center justify-center hover:opacity-80 transition-opacity"
            style={{ borderColor: 'rgb(18,39,29)' }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'rgb(18,39,29)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>

        {/* Middle Section - Logo and Boxes */}
        <div className="flex flex-col md:flex-row items-center md:items-stretch gap-12">
          {/* Left - Logo */}
          <div className="flex-shrink-0 mb-8 md:mb-0">
            <img
              src={logo}
              alt="Yucca logo"
              className="w-40 md:w-64 lg:w-72 h-auto object-contain"
            />
          </div>

          {/* Right - Three Content Boxes */}
          <div className="flex flex-col md:flex-row gap-6 flex-grow w-full">
            {solutions.map((solution, index) => (
              <Link
                key={index}
                to={solution.link}
                className="group relative flex-1 min-h-[260px] md:min-h-[280px] border-2 overflow-hidden flex items-center justify-center hover:opacity-80 transition-all duration-300 rounded-[24px] group-hover:rounded-[50px]"
                style={{ borderColor: 'rgb(18,39,29)', backgroundColor: 'rgba(18,39,29,0.0)' }}
              >
                {/* Background image - appears on hover */}
                <img
                  src={solution.image}
                  alt={solution.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Text label */}
                <span
                  className="relative z-10 text-center font-medium transition-colors duration-300 text-[rgb(18,39,29)] group-hover:text-white"
                >
                  {solution.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
