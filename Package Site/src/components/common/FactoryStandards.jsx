import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function FactoryStandards() {
  const headerRef = useRef(null)
  const standardsRef = useRef(null)
  const isHeaderInView = useInView(headerRef, { once: true, amount: 0.3 })
  const isStandardsInView = useInView(standardsRef, { once: true, amount: 0.2 })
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
        <div ref={headerRef} className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-4xl md:text-5xl text-gray-900 mb-6"
            >
              Factory & Product Standards
            </motion.h2>
          </div>
          <div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-lg text-gray-700"
            >
              Our partners share our commitment to responsible practices, so you can trust that every product is held to the highest standards.
            </motion.p>
          </div>
        </div>

        {/* Standards List */}
        <div ref={standardsRef} className="grid md:grid-cols-2 gap-12">
          {/* Left Column */}
          <div>
            {leftStandards.map((standard, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isStandardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="py-4 border-b border-gray-300 flex items-center gap-4">
                  <div className="w-3 h-3 bg-black rounded-full flex-shrink-0"></div>
                  <p className="text-gray-900 font-medium text-lg md:text-xl">{standard}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column */}
          <div>
            {rightStandards.map((standard, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isStandardsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: (index + leftStandards.length) * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="py-4 border-b border-gray-300 flex items-center gap-4">
                  <div className="w-3 h-3 bg-black rounded-full flex-shrink-0"></div>
                  <p className="text-gray-900 font-medium text-lg md:text-xl">{standard}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
