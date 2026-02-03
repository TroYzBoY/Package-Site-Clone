import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function MobileMenu({ isOpen, onClose }) {
  const [openSubmenu, setOpenSubmenu] = useState(null)

  const shopItems = [
    { label: "Promotions Coming Soon", href: "/shop/promotions" },
    { label: "Coffee", href: "/shop/coffee" },
    { label: "Smoothies", href: "/shop/smoothies" },
    { label: "Deli", href: "/shop/deli" },
    { label: "Takeout", href: "/shop/takeout" },
    { label: "Cutlery", href: "/shop/cutlery" },
    { label: "Bags", href: "/shop/bags" },
    { label: "Extras", href: "/shop/extras" },
    { label: "Shop all products", href: "/shop" },
  ]

  const navItems = [
    { label: "Packaging Solutions", href: "/packaging-solutions" },
    { label: "Company", href: "/company" },
    { label: "Resources", href: "/resources" },
    { label: "Contact Us", href: "/contact" },
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-xl overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-md"
              aria-label="Close menu"
            >
              <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="space-y-2">
            {/* Shop with submenu */}
            <div>
              <button
                onClick={() => setOpenSubmenu(openSubmenu === 'shop' ? null : 'shop')}
                className="w-full flex justify-between items-center px-4 py-3 text-left font-medium text-gray-900 hover:bg-gray-100 rounded-md"
              >
                Shop
                <svg
                  className={`size-5 transition-transform ${openSubmenu === 'shop' ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openSubmenu === 'shop' && (
                <div className="pl-4 mt-2 space-y-1">
                  {shopItems.map((item, index) => (
                    <Link
                      key={index}
                      to={item.href}
                      onClick={onClose}
                      className="block px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Other nav items */}
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                onClick={onClose}
                className="block px-4 py-3 font-medium text-gray-900 hover:bg-gray-100 rounded-md"
              >
                {item.label}
              </Link>
            ))}

            {/* Additional links */}
            <div className="pt-4 border-t border-gray-200 space-y-2">
              <Link
                to="/credit-application"
                onClick={onClose}
                className="block px-4 py-3 font-medium text-gray-900 hover:bg-gray-100 rounded-md"
              >
                Credit Application
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </div>
  )
}
