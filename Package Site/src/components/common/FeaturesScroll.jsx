import React from 'react'
import scrollBg from '../../assets/images/scroll bg.jpeg'

export default function FeaturesScroll() {
  const marqueeRows = [
    ['Yucca Rewards', 'Yucca Direct (B2B)'],
    ['Quality', 'Branding'],
    ['Custom Packaging', 'Sustainable'],
    ['Innovation', 'Partnerships']
  ]

  return (
    <section className="section section-marquee relative flex items-center justify-center py-24 md:py-32 lg:py-40 overflow-hidden min-h-[600px] md:min-h-[700px] lg:min-h-[800px]" style={{ backgroundColor: 'rgb(223,218,198)' }}>
      <div className="s-marquee-wrapper relative w-full flex flex-col items-center justify-center">
        {/* Background Image */}
        <figure className="media-wrapper image-wrapper responsive absolute inset-0 flex items-center justify-center">
          <span className="media-inner image-inner flex items-center justify-center">
            <img
              width="1400"
              height="1400"
              className="media image object-contain w-auto h-auto max-w-full max-h-full opacity-30"
              alt="Plastic divider ready meal tray."
              src={scrollBg}
              decoding="async"
            />
          </span>
        </figure>

        {/* Desktop Marquees */}
        <div className="s-marquees desktop-only hidden lg:block relative z-10 space-y-8 w-full">
          {/* Top row - scrolls right */}
          <div className="s-marquee overflow-hidden">
            <div className="s-marquee-loop flex animate-scroll-right">
              {/* First set */}
              <div className="flex gap-8 whitespace-nowrap ">
                {['rewards', 'Yucca Direct (B2B)', 'Quality', 'Branding', 'Yucca Rewards', 'Packaging', 'Sustainable', 'Innovation', 'Partnerships', 'Custom Packaging'].map((item, index) => (
                  <span key={`top-first-${index}`} className="text-5xl text-gray-900">
                    {item}
                  </span>
                ))}
              </div>
              {/* Duplicate for seamless loop */}
              <div className="flex gap-8 whitespace-nowrap ml-8">
                {['rewards', 'Yucca Direct (B2B)', 'Quality', 'Branding', 'Yucca Rewards', 'Packaging', 'Sustainable', 'Innovation', 'Partnerships', 'Custom Packaging'].map((item, index) => (
                  <span key={`top-second-${index}`} className="text-5xl text-gray-900">
                    {item}
                  </span>
                ))}
              </div>
              {/* Third set for smoother loop */}
              <div className="flex gap-8 whitespace-nowrap ml-8">
                {['rewards', 'Yucca Direct (B2B)', 'Quality', 'Branding', 'Yucca Rewards', 'Packaging', 'Sustainable', 'Innovation', 'Partnerships', 'Custom Packaging'].map((item, index) => (
                  <span key={`top-third-${index}`} className="text-5xl text-gray-900">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom row - scrolls left */}
          <div className="s-marquee overflow-hidden">
            <div className="s-marquee-loop flex animate-scroll-left">
              {/* First set */}
              <div className="flex gap-8 whitespace-nowrap">
                {['rewards', 'Yucca Direct (B2B)', 'Quality', 'Branding', 'Yucca Rewards', 'Packaging', 'Sustainable', 'Innovation', 'Partnerships', 'Custom Packaging'].map((item, index) => (
                  <span key={`bottom-first-${index}`} className="text-5xl text-gray-900">
                    {item}
                  </span>
                ))}
              </div>
              {/* Duplicate for seamless loop */}
              <div className="flex gap-8 whitespace-nowrap ml-8">
                {['rewards', 'Yucca Direct (B2B)', 'Quality', 'Branding', 'Yucca Rewards', 'Packaging', 'Sustainable', 'Innovation', 'Partnerships', 'Custom Packaging'].map((item, index) => (
                  <span key={`bottom-second-${index}`} className="text-5xl text-gray-900">
                    {item}
                  </span>
                ))}
              </div>
              {/* Third set for smoother loop */}
              <div className="flex gap-8 whitespace-nowrap ml-8">
                {['rewards', 'Yucca Direct (B2B)', 'Quality', 'Branding', 'Yucca Rewards', 'Packaging', 'Sustainable', 'Innovation', 'Partnerships', 'Custom Packaging'].map((item, index) => (
                  <span key={`bottom-third-${index}`} className=" text-5xl text-gray-900">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Marquees */}
        <div className="s-marquees mobile-only lg:hidden relative z-10 space-y-4 w-full">
          {marqueeRows.map((row, rowIndex) => (
            <div key={rowIndex} className="s-marquee overflow-hidden">
              <div className="s-marquee-loop flex animate-scroll-left">
                {/* First set */}
                <div className="flex gap-6 whitespace-nowrap">
                  {row.map((item, index) => (
                    <span key={`mobile-${rowIndex}-first-${index}`} className="font-medium text-lg text-gray-900">
                      {item}
                    </span>
                  ))}
                </div>
                {/* Duplicate for seamless loop */}
                <div className="flex gap-6 whitespace-nowrap ml-6">
                  {row.map((item, index) => (
                    <span key={`mobile-${rowIndex}-second-${index}`} className="font-medium text-lg text-gray-900">
                      {item}
                    </span>
                  ))}
                </div>
                {/* Third set for smoother loop */}
                <div className="flex gap-6 whitespace-nowrap ml-6">
                  {row.map((item, index) => (
                    <span key={`mobile-${rowIndex}-third-${index}`} className="font-medium text-lg text-gray-900">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
