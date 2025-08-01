import React from 'react';
import Plant from "../assets/Hero-plant.png"
import Leaf from "../assets/Leaves-Mobile.png"
import { FaGoogle } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaAmazon } from "react-icons/fa";

export default function HeroSection() {

    return (
        <section className="relative flex-1 min-h-[80vh] flex flex-col justify-center items-center bg-gray-100 text-gray-800 pt-8 pb-4" id='home'>

            <div className='absolute z-10 top-0 -left-80'>
                <img src={Leaf} alt="Leaf" />
            </div>
            
            {/* Content Container */}
            <div className="relative  text-center max-w-4xl mx-auto">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                    Welcome to <span className="text-green-700">E-Garden</span>
                </h1>
                
                <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
                    Your one-stop shop for Agriculture things e-commerce.
                </p>
                
                <button className="bg-green-700 shadow-green-500/60 shadow-xl text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full hover:bg-green-600 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-2xl hover:shadow-green-500 active:scale-95 active:shadow-xl active:shadow-green-500/60 font-medium">
                    Start Shopping
                </button>
            </div>
            <div className="hidden sm:absolute sm:block sm:h-200 sm:top-50 z-100 pointer-events-none">
                <img src={Plant} alt="Plant" className='h-full object-cover' />
            </div>
            <div className="absolute left-0 right-0 bottom-2 sm:hidden flex flex-col items-center">
                <h2 className="text-lg font-semibold mb-8">Our Partners</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    <div className="p-2 border border-green-700 rounded-2xl shadow-xl">
                        <FaGoogle className="w-20 h-6 text-green-700" />
                    </div>
                    <div className="p-2 border border-green-700 rounded-2xl shadow-xl">
                        <FaYoutube className="w-20 h-6 text-green-700" />
                    </div>
                    <div className="p-2 border border-green-700 rounded-2xl shadow-xl">
                        <FaAmazon className="w-20 h-6 text-green-700" />
                    </div>
                </div>
            </div>
        </section>
    )
}