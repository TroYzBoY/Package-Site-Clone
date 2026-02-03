import React from 'react'
import { useParams, Link } from 'react-router-dom'

export default function ProductDetails() {
  const { id } = useParams()

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link to="/shop" className="text-blue-600 hover:underline mb-6 inline-block">
        ← Back to Shop
      </Link>
      
      <div className="grid md:grid-cols-2 gap-12">
        <div className="bg-gray-100 h-96 rounded-lg flex items-center justify-center">
          <span className="text-gray-400">Product Image</span>
        </div>
        
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product {id}</h1>
          <p className="text-2xl text-gray-600 mb-6">From R1.09 incl. vat</p>
          
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-2">Sizes Available:</h3>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">250ml</button>
              <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">350ml</button>
            </div>
          </div>
          
          <button className="w-full bg-blue-600 text-white px-8 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors mb-4">
            Add to Cart
          </button>
          
          <div className="prose max-w-none">
            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600">
              Product description goes here. This is a placeholder for the actual product details.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
