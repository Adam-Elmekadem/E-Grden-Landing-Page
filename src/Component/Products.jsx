import React, {useState} from 'react'
import { Star } from "lucide-react"
import Plant1 from '../assets/plant1.jpg'
import Plant2 from '../assets/plant2.jpg'
import Plant3 from '../assets/plant3.jpg'
import Plant4 from '../assets/plant4.jpg'
import Plant5 from '../assets/plant5.jpg'
import Plant6 from '../assets/pack-Plant.jpg'

import { useContext } from 'react';
import CartContext from './context/context'

export default function Products() {

    const { cartItems, setCartItems } = useContext(CartContext);

    function addToCart(product) {
        setCartItems([...cartItems, product])
    }

    const productsData = [
            {
                id: 1,
                name: "Organic Tomato Seeds",
                price: 12.99,
                originalPrice: 15.99,
                category: "seeds",
                rating: 4.8,
                reviews: 124,
                image: Plant1,
                description: "High-yield organic tomato seeds perfect for greenhouse or outdoor growing",
                inStock: true,
                stockCount: 45,
                featured: true
            },
            {
                id: 2,
                name: "Professional Garden Hoe",
                price: 34.50,
                originalPrice: null,
                category: "tools",
                rating: 4.6,
                reviews: 89,
                image: Plant2,
                description: "Durable steel hoe with ergonomic wooden handle for efficient soil cultivation",
                inStock: true,
                stockCount: 23,
                featured: false
            },
            {
                id: 3,
                name: "Organic Fertilizer Mix",
                price: 24.99,
                originalPrice: 29.99,
                category: "fertilizers",
                rating: 4.9,
                reviews: 203,
                image: Plant3,
                description: "All-natural organic fertilizer blend for vegetables and fruits",
                inStock: true,
                stockCount: 67,
                featured: true
            },
            {
                id: 4,
                name: "Drip Irrigation Kit",
                price: 89.99,
                originalPrice: 110.00,
                category: "irrigation",
                rating: 4.7,
                reviews: 156,
                image: Plant4,
                description: "Complete drip irrigation system for efficient water management",
                inStock: false,
                stockCount: 0,
                featured: true
            },
            {
                id: 5,
                name: "Pepper Seeds Variety Pack",
                price: 18.75,
                originalPrice: null,
                category: "seeds",
                rating: 4.5,
                reviews: 92,
                image: Plant5,
                description: "Mix of hot and sweet pepper varieties for diverse harvests",
                inStock: true,
                stockCount: 31,
                featured: false
            },
            {
                id: 6,
                name: "Pruning Shears Set",
                price: 42.00,
                originalPrice: 48.00,
                category: "tools",
                rating: 4.8,
                reviews: 167,
                image: Plant6,
                description: "Professional-grade pruning shears with titanium coating",
                inStock: true,
                stockCount: 19,
                featured: false
            }
]

    return (
        <section id='products'>
            <div className='container px-12 py-32'>
                <h2 className='text-3xl sm:text-5xl font-bold mb-8 text-gray-800'>Our Products</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8'>
                    {productsData.map((product) => (
                        <div key={product.id} className="bg-gray-100 p-6 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between min-h-[420px]">
                            <div>
                                <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-4 rounded-2xl" />
                                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                                <p className="text-gray-700 mb-2">{product.description}</p>
                                <div className="flex items-center mb-2">
                                    <span className="text-green-700 font-bold text-lg mr-2">${product.price.toFixed(2)}</span>
                                    {product.originalPrice && (
                                        <span className="text-gray-500 line-through">${product.originalPrice.toFixed(2)}</span>
                                    )}
                                </div>
                                <div className="flex gap-1 items-center text-sm text-yellow-600 mb-2">
                                    {product.rating >= 1 ? <Star className="w-4 h-4" /> : null}
                                    {product.rating >= 2 ? <Star className="w-4 h-4" /> : null}
                                    {product.rating >= 3 ? <Star className="w-4 h-4" /> : null}
                                    {product.rating >= 4 ? <Star className="w-4 h-4" /> : null}
                                    {product.rating >= 5 ? <Star className="w-4 h-4" /> : null}
                                    <span>{product.rating}</span>
                                    <span className="ml-2 text-gray-500">({product.reviews} reviews)</span>
                                </div>
                                <div className="text-sm mb-2">
                                    {product.inStock ? (
                                        <span className="text-green-900">In Stock ({product.stockCount})</span>
                                    ) : (
                                        <span className="text-red-400">Out of Stock</span>
                                    )}
                                </div>
                            </div>
                            <button onClick={() => addToCart(product)} className="bg-green-700 hover:cursor-pointer shadow-xl text-white px-6 py-2 rounded-full hover:bg-green-600 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-2xl hover:shadow-green-500/60 active:scale-95 active:shadow-xl active:shadow-green-500/60 mt-2 w-full">
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}