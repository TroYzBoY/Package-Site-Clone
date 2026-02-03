import React from 'react'
import { Link } from 'react-router-dom'
import Hero from '../components/common/Hero'
import SectionTitle from '../components/common/SectionTitle'
import FeaturesScroll from '../components/common/FeaturesScroll'
import SolutionCards from '../components/common/SolutionCards'
import AboutAndProducts from '../components/common/AboutAndProducts'
import StandardsScroll from '../components/common/StandardsScroll'
import SolutionsWithBg from '../components/common/SolutionsWithBg'
import CustomSolutions from '../components/common/CustomSolutions'
import FactoryStandards from '../components/common/FactoryStandards'
import FAQ from '../components/common/FAQ'
import InnovatedSection from '../components/common/InnovatedSection'

export default function Home() {
  return (
    <div className="w-full">

      {/* Hero Section */}
      <Hero />



      {/* Features Scroll Section */}
      <FeaturesScroll />

      {/* Solution Cards with Hover Effect */}


      {/* CTA Section */}
      <section className="py-16" style={{ backgroundColor: 'rgb(223,218,198)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-lg text-gray-700 mb-6">
            Set the standard for packaging excellence in your industry. Let us help you make your products memorable.
          </p>
          <Link to="/shop" className="inline-block bg-black text-white px-8 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors">
            See products
          </Link>
        </div>
      </section>

      {/* Solutions with Background Image Section */}
      <SolutionsWithBg />

      <AboutAndProducts />

      {/* Custom Solutions Section */}
      <CustomSolutions />

      {/* Factory & Product Standards Section */}
      <FactoryStandards />

      {/* FAQ Section */}
      <FAQ />

      {/* Innovated Section - Last section before footer */}
      <InnovatedSection />


    </div>
  )
}
