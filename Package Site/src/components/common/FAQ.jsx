import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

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

  return (
    <section className="py-16" style={{ backgroundColor: 'rgb(255,253,245)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side - Title */}
          <div>
            <h2
              className="text-gray-900"
              style={{
                fontSize: '3.2rem',
                display: 'block',
                marginBlockStart: '0.83em',
                marginBlockEnd: '0.83em',
                marginInlineStart: '0px',
                marginInlineEnd: '0px',
                unicodeBidi: 'isolate'
              }}
            >
              Frequently asked questions
            </h2>
            <Link
              to="/faq"
              className="inline-block bg-black text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors"
            >
              View all
            </Link>
          </div>

          {/* Right Side - FAQ List */}
          <div>
            {faqs.map((faq, index) => (
              <div key={index}>
                <button
                  onClick={() => toggleFAQ(index)}
                  className="group w-full flex items-center justify-between py-4 border-b border-gray-300 hover:opacity-80 transition-opacity text-left"
                >
                  <span className="text-gray-900 font-medium pr-4 transition-transform duration-300 group-hover:translate-x-2">{faq.question}</span>
                  <span className="text-black text-2xl font-bold flex-shrink-0">
                    {openIndex === index ? '−' : '+'}
                  </span>
                </button>
                {openIndex === index && (
                  <div className="py-4 text-gray-700">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
