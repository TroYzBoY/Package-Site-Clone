import React from 'react'
import ProductCard from '../components/product/ProductCard'

export default function Shop() {
  const products = [
    {
      id: 1,
      name: "Single Wall Matte Black Coffee Cup",
      price: "R1.09",
      image: "/placeholder",
      isNew: true,
      sizes: ["250ml", "350ml"]
    },
    {
      id: 2,
      name: "Paper Pulp Cup Holder",
      price: "R1.55",
      image: "/placeholder",
      isNew: true,
      sizes: ["2-Holder", "4-Holder"]
    },
    {
      id: 3,
      name: "Dessert Cup (90mm)",
      price: "R1.38",
      image: "/placeholder",
      isNew: true,
      sizes: ["250ml", "350ml"]
    },
    {
      id: 4,
      name: "Dessert Cup Flat Lid (90mm)",
      price: "R0.63",
      image: "/placeholder",
      isNew: true,
      sizes: ["90mm"]
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop</h1>
        <p className="text-gray-600">Looking for something specific?</p>
      </div>

      {/* Filters */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-4">
          <a href="/shop/promotions" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Promotions Coming Soon</a>
          <a href="/shop/coffee" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Coffee</a>
          <a href="/shop/smoothies" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Smoothies</a>
          <a href="/shop/deli" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Deli</a>
          <a href="/shop/takeout" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Takeout</a>
          <a href="/shop/cutlery" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Cutlery</a>
          <a href="/shop/bags" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Bags</a>
          <a href="/shop/extras" className="px-4 py-2 bg-gray-100 rounded-md hover:bg-gray-200">Extras</a>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
