import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
        <div className="bg-gray-100 h-48 flex items-center justify-center relative">
          <span className="text-gray-400">Product Image</span>
          {product.isNew && (
            <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
              New
            </span>
          )}
        </div>
        <div className="p-4">
          {product.sizes && (
            <div className="flex gap-2 mb-2 flex-wrap">
              {product.sizes.map((size, index) => (
                <span key={index} className="text-xs text-gray-500">
                  {size}
                </span>
              ))}
            </div>
          )}
          <h4 className="font-semibold text-gray-900 mb-2">{product.name}</h4>
          <p className="text-gray-600">From {product.price} incl. vat</p>
        </div>
      </div>
    </Link>
  )
}
