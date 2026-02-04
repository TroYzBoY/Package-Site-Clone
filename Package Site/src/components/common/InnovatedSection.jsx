import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import footerImage1 from '../../assets/images/footer-image-1.jpg'
import footerImage2 from '../../assets/images/footer-image-2.jpg'
import footerImage3 from '../../assets/images/footer-image-3.jpg'
import logo from '../../assets/images/logo-icon.svg'

export default function InnovatedSection() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const contentRef = useRef(null)
  const faqTitleRef = useRef(null)
  const faqRef = useRef(null)
  const [openIndex, setOpenIndex] = useState(null)
  const [hoveredBox, setHoveredBox] = useState(null)

  const isSectionInView = useInView(sectionRef, { once: false, amount: 0.1 })
  const isTitleInView = useInView(titleRef, { once: false, amount: 0.3 })
  const isContentInView = useInView(contentRef, { once: false, amount: 0.2 })
  const isFaqTitleInView = useInView(faqTitleRef, { once: true, amount: 0.3 })
  const isFaqInView = useInView(faqRef, { once: true, amount: 0.2 })

  // Smooth slide-in based on scroll position
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  })

  // Transform y position based on scroll - slides in from bottom
  const sectionY = useTransform(scrollYProgress, [1, 0.5, 0], [250, 0, -250])

  const solutions = [
    { title: 'Food Service', link: '/food-service', image: footerImage1, bgColor: 'rgb(223,218,198)' },
    { title: 'Food Processing', link: '/food-processing', image: footerImage2, bgColor: 'rgb(223,218,198)' },
    { title: 'Agriculture', link: '/agriculture', image: footerImage3, bgColor: 'rgb(223,218,198)' }
  ]

  const faqs = [
    {
      question: "What types of packaging do you offer?",
      answer: "We offer a wide range of packaging solutions including food service, food processing, and agricultural packaging."
    },
    {
      question: "Do you deliver nationwide?",
      answer: "Yes, we deliver our products nationwide across the country."
    },
    {
      question: "Do you deliver globally?",
      answer: "Yes, we provide global delivery services to international customers."
    },
    {
      question: "How do I place an order?",
      answer: "You can place an order through our online shop or contact our sales team directly."
    },
    {
      question: "Do you offer sustainable packaging options?",
      answer: "Yes, we are committed to sustainable practices and offer eco-friendly packaging solutions."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.section
      ref={sectionRef}
      className="pt-16 relative z-0"
      style={{
        backgroundColor: 'rgb(223,218,198)',
        y: sectionY,
        opacity: 1
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div ref={titleRef} className="flex justify-between items-start mb-46">
          {/* Left - Title */}
          <div>
            <motion.h2
              className="text-4xl md:text-5xl lg:text-5xl"
              style={{ color: 'rgb(18,39,29)' }}
            >
              Innovated for Industry Leaders.
            </motion.h2>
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
        <div ref={contentRef} className="flex flex-col md:flex-row items-center md:items-stretch gap-12">
          {/* Left - Logo */}
          <motion.div
            className="flex-shrink-0 mb-8 md:mb-0"
          >
            <img
              src={logo}
              alt="Yucca logo"
              className="w-40 md:w-64 lg:w-72 h-auto object-contain"
            />
          </motion.div>

          {/* Right - Three Content Boxes (same hover style as footer 4 boxes) */}
          <div className="flex flex-col md:flex-row gap-6 flex-grow w-full">
            {solutions.map((solution, index) => (
              <motion.div key={index}>
                <Link
                  to={solution.link}
                  className="group relative w-40 h-40 md:w-64 md:h-64 lg:w-72 lg:h-72 flex items-center justify-center transition-all duration-300"
                  onMouseEnter={() => setHoveredBox(index)}
                  onMouseLeave={() => setHoveredBox(null)}
                >
                  <div
                    className="relative w-full h-full rounded-[25px] overflow-hidden border border-[rgb(18,39,29)] transition-all duration-300 group-hover:rounded-[100px] flex items-center justify-center"
                    style={{ backgroundColor: hoveredBox === index ? 'transparent' : solution.bgColor }}
                  >
                    {/* Background image - appears on hover */}
                    <img
                      src={solution.image}
                      alt={solution.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-300 ${hoveredBox === index ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
                        }`}
                    />

                    {/* Text label */}
                    <span className={`relative z-10 text-center font-medium transition-colors duration-300 ${hoveredBox === index ? 'text-white' : 'text-[rgb(18,39,29)]'
                      }`}>
                      {solution.title}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Section - Merged */}
      <footer className="relative pt-16" style={{ backgroundColor: 'rgb(223,218,198)' }}>
        <div className="border-t" style={{ borderColor: 'rgb(18,39,29)' }}>
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
              {/* Left Side - Copyright and Social Media */}
              <div className="flex flex-col md:flex-row items-center gap-4">
                <p className="text-sm" style={{ color: 'rgb(18,39,29)' }}>
                  © Yucca 2026. All Rights Reserved
                </p>
                <div className="flex gap-4 items-center">
                  {/* Facebook */}
                  <a href="#" className="hover:opacity-80 transition-opacity" style={{ color: 'rgb(18,39,29)' }}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a href="#" className="hover:opacity-80 transition-opacity" style={{ color: 'rgb(18,39,29)' }}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  {/* LinkedIn */}
                  <a href="#" className="hover:opacity-80 transition-opacity" style={{ color: 'rgb(18,39,29)' }}>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Right Side - Navigation Links */}
              <div className="flex items-center gap-4 text-sm">
                <Link to="/contact" className="hover:opacity-80 transition-opacity" style={{ color: 'rgb(18,39,29)' }}>
                  Contact Us
                </Link>
                <span style={{ color: 'rgb(18,39,29)' }}>•</span>
                <Link to="/privacy" className="hover:opacity-80 transition-opacity" style={{ color: 'rgb(18,39,29)' }}>
                  Privacy Policy
                </Link>
                <span style={{ color: 'rgb(18,39,29)' }}>•</span>
                <Link to="/terms" className="hover:opacity-80 transition-opacity" style={{ color: 'rgb(18,39,29)' }}>
                  Terms & Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </motion.section>
  )
}
