import React, { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useScroll, useTransform, motion, useInView } from 'framer-motion'
import foodServiceBg from '../../assets/images/food-service-bg.jpg'
import foodProcessingBg from '../../assets/images/food-processing-bg.jpg'
import agricultureBg from '../../assets/images/agriculture-bg.jpg'

export default function SolutionsWithBg() {
    const [hoveredCard, setHoveredCard] = useState(null)
    const [hoveredCardIndex, setHoveredCardIndex] = useState(null)
    const [lastHoveredIndex, setLastHoveredIndex] = useState(null)
    const sectionRef = useRef(null)
    const cardsRef = useRef(null)
    const isInView = useInView(cardsRef, { once: true, amount: 0.3 })

    // Parallax effect for background - track scroll relative to this section
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    })
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])

    const solutions = [
        {
            id: 'food-service',
            title: 'Food Service',
            description: 'Your food service packaging is an extension of your brand experience. Have functional and on-brand items like cups, tubs, bowls, and more readily available for takeout, catering, and deli food.',
            link: '/food-service',
            bgImage: foodServiceBg
        },
        {
            id: 'food-processing',
            title: 'Food Processing',
            description: 'Work with Yucca to take the complexity out of food processing. We can help local and international businesses streamline production and maintain product quality.',
            link: '/food-processing',
            bgImage: foodProcessingBg
        },
        {
            id: 'agriculture',
            title: 'Agriculture',
            description: 'Ensure that your produce remains crisp and fresh from the harvesting phase to the moment it hits store shelves. Growers, packhouses, exporters, and retailers trust Yucca Packaging.',
            link: '/agriculture',
            bgImage: agricultureBg
        }
    ]

    // Default background image - use first solution's image as default
    const defaultBgImage = solutions[0].bgImage

    return (
        <section
            ref={sectionRef}
            className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
        >
            {/* Dynamic Background Image */}
            <div className="absolute inset-0 transition-all duration-500 ease-in-out z-0 overflow-hidden">
                <motion.div
                    className="h-[130%] w-full bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url(${hoveredCard || defaultBgImage})`,
                        opacity: 1,
                        transition: 'opacity 0.5s ease-in-out, background-image 0.5s ease-in-out',
                        y: bgY
                    }}
                ></motion.div>
            </div>



            {/* 3 Grid Cards */}
            <div ref={cardsRef} className="relative z-10 w-full max-w-7xl mx-auto px-6 flex items-center justify-center">
                <div className="grid md:grid-cols-3 gap-8 justify-items-center items-center">
                    {solutions.map((solution, index) => {
                        const isCurrentlyHovered = hoveredCardIndex === index
                        const isLastHovered = lastHoveredIndex === index
                        const isHovered = isCurrentlyHovered || (isLastHovered && hoveredCardIndex === null)

                        return (
                            <motion.div
                                key={solution.id}
                                initial={{ opacity: 0, y: 50 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.2,
                                    ease: [0.25, 0.1, 0.25, 1]
                                }}
                                className="group relative rounded-lg overflow-hidden transition-all duration-300 cursor-pointer flex items-center justify-center"
                                style={{
                                    width: isHovered ? "100%" : "300px",
                                    height: isHovered ? "384px" : "300px",
                                    backgroundColor: isHovered ? "white" : "rgba(234, 231, 223, 0.2)",
                                    backdropFilter: isHovered ? "blur(0px)" : "blur(24px)",
                                    transition: "width 0.3s ease, height 0.3s ease, background-color 0.3s ease, backdrop-filter 0.3s ease",
                                    justifyContent: isHovered ? "flex-start" : "center",
                                    alignItems: isHovered ? "flex-start" : "center",
                                }}
                                onMouseEnter={() => {
                                    setHoveredCard(solution.bgImage)
                                    setHoveredCardIndex(index)
                                    // Reset previous card to default when hovering a new card
                                    if (lastHoveredIndex !== null && lastHoveredIndex !== index) {
                                        setLastHoveredIndex(null)
                                    }
                                    setLastHoveredIndex(index)
                                }}
                                onMouseLeave={() => {
                                    setHoveredCardIndex(null)
                                    // Card stays hovered (lastHoveredIndex remains)
                                }}
                            >
                                {/* Default: Large centered title */}
                                <h3
                                    className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                                    style={{
                                        opacity: isHovered ? 0 : 1,
                                        pointerEvents: "none",
                                    }}
                                >
                                    <span className="text-2xl font-semibold text-white">
                                        {solution.title}
                                    </span>
                                </h3>

                                {/* Hover: Small title at top */}
                                <div className="relative h-full p-8 flex flex-col justify-between">
                                    <div>
                                        <h3
                                            className="text-base font-semibold text-gray-900 mb-1 transition-all duration-300"
                                            style={{
                                                opacity: isHovered ? 1 : 0,
                                                filter: isHovered ? "blur(0px)" : "blur(24px)",
                                                transitionDelay: isHovered ? "0s" : "0s",
                                            }}
                                        >
                                            {solution.title}
                                        </h3>

                                        {/* Description */}
                                        <p
                                            className="text-sm text-gray-600 mb-6 leading-tight transition-all duration-300"
                                            style={{
                                                opacity: isHovered ? 1 : 0,
                                                filter: isHovered ? "blur(0px)" : "blur(24px)",
                                                transitionDelay: isHovered ? "0.15s" : "0s",
                                            }}
                                        >
                                            {solution.description}
                                        </p>
                                    </div>

                                    {/* Border */}
                                    <span
                                        className="absolute bottom-16 left-8 right-8 h-px bg-gray-300 transition-opacity duration-300"
                                        style={{
                                            opacity: isHovered ? 1 : 0,
                                            transitionDelay: isHovered ? "0.3s" : "0s",
                                        }}
                                    ></span>

                                    {/* Link */}
                                    <Link
                                        to={solution.link}
                                        className="inline-block text-sm font-medium border-b-2 border-gray-900 pb-1 hover:opacity-80 transition-all duration-300 w-fit"
                                        style={{
                                            opacity: isHovered ? 1 : 0,
                                            transitionDelay: isHovered ? "0.45s" : "0s",
                                            pointerEvents: isHovered ? "auto" : "none",
                                        }}
                                    >
                                        Tell me more →
                                    </Link>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
