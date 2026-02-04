import React, { useRef } from 'react'
import InfiniteScroll from './InfiniteScroll'
import { motion, useInView } from 'framer-motion'

export default function StandardsScroll() {
  const textRef = useRef(null)
  const titleRef = useRef(null)
  const listRef = useRef(null)
  const isTextInView = useInView(textRef, { once: true, amount: 0.3 })
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.3 })
  const isListInView = useInView(listRef, { once: true, amount: 0.2 })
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
        <motion.div 
          ref={textRef}
          initial={{ opacity: 0, y: 20 }}
          animate={isTextInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex justify-end mb-8"
        >
          <p className="text-gray-600 max-w-md text-right text-sm">
            Our partners share our commitment to responsible practices, so you can trust that every product is held to the highest standards.
          </p>
        </motion.div>
        
        <motion.h2 
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-4xl font-bold text-gray-900 mb-12"
        >
          Factory & Product Standards
        </motion.h2>
        
        {/* Static two-column layout */}
        <div ref={listRef} className="grid md:grid-cols-2 gap-8 mb-8 max-w-4xl">
          <div className="space-y-4">
            {leftColumn.map((standard, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isListInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex items-center gap-3 border-b border-gray-200 pb-3"
              >
                <div className="w-2 h-2 bg-black rounded-full flex-shrink-0"></div>
                <span className="text-gray-900 font-medium">{standard}</span>
              </motion.div>
            ))}
          </div>
          <div className="space-y-4">
            {rightColumn.map((standard, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isListInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: (index + leftColumn.length) * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
                className="flex items-center gap-3 border-b border-gray-200 pb-3"
              >
                <div className="w-2 h-2 bg-black rounded-full flex-shrink-0"></div>
                <span className="text-gray-900 font-medium">{standard}</span>
              </motion.div>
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
