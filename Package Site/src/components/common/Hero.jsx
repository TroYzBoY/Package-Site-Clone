import React, { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import navbarBg from '../../assets/images/yucca navbar.jpg'
import SolutionCard from './SolutionCard'

export default function Hero() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const isTitleInView = useInView(titleRef, { once: true, amount: 0.3 })

  // Parallax effect for background - track scroll relative to this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })
  // Scroll down → bg moves up (negative), Scroll up → bg moves down (positive) - Faster effect
  const bgY = useTransform(scrollYProgress, [0, 1], ["20%", "-30%"])

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 min-h-screen -mt-20 overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          className="h-[150%] w-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${navbarBg})`,
            y: bgY
          }}
        ></motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <motion.h1
              ref={titleRef}
              initial={{ opacity: 0, y: 30 }}
              animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, -1] }}
              className="text-4xl md:text-5xl lg:text-6xl text-gray-900 mb-12 leading-tight"
            >
              Packaging that Performs. Innovated for Industry Leaders.
            </motion.h1>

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
