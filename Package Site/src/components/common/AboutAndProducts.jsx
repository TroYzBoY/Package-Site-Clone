import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import coffeeCupImg from '../../assets/images/coffee cup.jpg'
import cupHolderImg from '../../assets/images/cup holder.jpg'
import dessertCupImg from '../../assets/images/dessert cup.jpg'
import flatLidImg from '../../assets/images/flat lid.jpg'

export default function AboutAndProducts() {
  const aboutRef = useRef(null)
  const missionRef = useRef(null)
  const visionRef = useRef(null)
  const productsRef = useRef(null)
  const isAboutInView = useInView(aboutRef, { once: true, amount: 0.3 })
  const isMissionInView = useInView(missionRef, { once: true, amount: 0.3 })
  const isVisionInView = useInView(visionRef, { once: true, amount: 0.3 })
  const isProductsInView = useInView(productsRef, { once: true, amount: 0.2 })
  const products = [
    {
      id: 1,
      name: 'Single Wall Matte Black Coffee Cup',
      price: 'R1.09',
      sizes: ['250ml', '350ml'],
      image: coffeeCupImg
    },
    {
      id: 2,
      name: 'Paper Pulp Cup Holder',
      price: 'R1.55',
      sizes: ['2-Holder', '4-Holder'],
      image: cupHolderImg
    },
    {
      id: 3,
      name: 'Dessert Cup (90mm)',
      price: 'R1.38',
      sizes: ['250ml', '350ml'],
      image: dessertCupImg
    },
    {
      id: 4,
      name: 'Dessert Cup Flat Lid (90mm)',
      price: 'R0.63',
      sizes: ['90mm'],
      image: flatLidImg
    }
  ]

  return (
    <div style={{ backgroundColor: 'rgb(255,253,245)' }}>
      {/* About Section */}
      <section ref={aboutRef} className="py-16 border-b border-gray-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                animate={isAboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight"
              >
                Committed to Excellence,<br />always Innovating
              </motion.h2>
            </div>
            <div>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={isAboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-lg text-gray-700 mb-6"
              >
                Remarkable packaging is our promise to you. What doesn't meet Yucca standards is refined until it does.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isAboutInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <Link
                  to="/about"
                  className="inline-block bg-black text-white px-8 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors"
                >
                  About us
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section>
        <div className="space-y-0">
          {/* Mission */}
          <div ref={missionRef} className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-start py-12">
              <div>
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  animate={isMissionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                  className="text-xl font-semibold text-gray-900"
                >
                  Our Mission
                </motion.h3>
              </div>
              <div>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={isMissionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                  className="text-gray-700"
                >
                  We provide world-class, compliant packaging from trusted global partners to food service, food processing, and agricultural businesses across the globe.
                </motion.p>
              </div>
            </div>
          </div>
          {/* Full width border below Mission */}
          <div className="w-full border-b border-gray-500"></div>

          {/* Vision */}
          <div ref={visionRef} className="max-w-7xl mx-auto px-6 ">
            <div className="grid md:grid-cols-2 gap-12 items-start py-12">
              <div>
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                  className="text-xl font-semibold text-gray-900"
                >
                  Our Vision
                </motion.h3>
              </div>
              <div>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisionInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
                  className="text-gray-700"
                >
                  To be the trusted, industry-leading packaging supplier, known for ethical practices, reliable supply and dedication to sustainable innovation.
                </motion.p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Products Section */}
      <section ref={productsRef} className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isProductsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex justify-between items-center mb-8"
          >
            <h2 className="text-4xl font-bold text-gray-900">New Products</h2>
            <Link
              to="/shop"
              className="border-2 border-black text-black px-6 py-2 rounded-md font-medium hover:bg-black hover:text-white transition-colors"
            >
              Shop now
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="group flex flex-col"
              >
                {/* Product Box */}
                <div className="bg-white rounded-lg overflow-hidden hover: transition-shadow relative">
                  <div className="h-68 flex items-center justify-center relative overflow-hidden" style={{ backgroundColor: 'rgb(247,244,235)' }}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <span className="absolute top-2 right-2 bg-gray-600 text-white text-xs px-2 py-1 rounded rotate-90 origin-center z-10">
                      NEW
                    </span>
                    {/* Size boxes - appear on hover */}
                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      {product.sizes.map((size, index) => (
                        <span
                          key={index}
                          className="border border-black bg-transparent text-gray-900 text-xs px-3 py-1.5 rounded-md font-medium"
                        >
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Description - Outside box, below */}
                <div className="mt-3">
                  <h4 className="font-semibold text-gray-900 mb-1">{product.name}</h4>
                  <p className="text-gray-600 text-sm">From {product.price} incl. vat</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
