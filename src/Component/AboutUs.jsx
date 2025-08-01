import { FaFacebook } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaTwitter } from "react-icons/fa"
import { FaLinkedin } from "react-icons/fa"
import { Sprout } from "lucide-react"
import React from 'react';

export default function AboutUS() {
    return (
        <section className="px-12 sm:px-12 pt-32 min-h-screen w-full flex flex-col items-center justify-center bg-gray-100 text-gray-800" id="about">
            <div className="flex flex-col sm:flex-row w-full sm:justify-between items-center gap-12 sm:gap-x-32">
                <div className="w-full sm:w-[28rem] flex flex-col mb-10 sm:mb-0">
                    <h1 className="text-3xl sm:text-5xl font-bold">About Us</h1>
                    <p className="mt-4 text-base sm:text-lg">We are a leading e-commerce platform for agricultural products. 
                        Our mission is to connect farmers and consumers directly, ensuring fair prices and fresh produce.
                    </p>
                    <button className="w-40 mt-6 bg-green-700 shadow-green-500/60 shadow-xl text-white px-6 py-2 rounded-full hover:bg-green-600 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-2xl hover:shadow-green-500 active:scale-95 active:shadow-xl active:shadow-green-500/60">
                    Read more
                    </button>

                    <div className="flex justify-center space-x-8 mt-8">
                        <span className="border-b-2 border-b-transparent hover:border-b-green-700 transition-all duration-300 leading-none inline-flex pb-2">
                        <FaFacebook className="text-2xl text-gray-800 hover:text-gray-700 align-bottom" />
                        </span>
                        <span className="border-b-2 border-b-transparent hover:border-b-green-700 transition-all duration-300 leading-none inline-flex pb-1">
                        <FaInstagram className="text-2xl text-gray-800 hover:text-gray-700 align-bottom" />
                        </span>
                    </div>
                </div>
                <div className="w-full sm:w-[28rem] flex flex-col">
                    <h1 className="text-3xl sm:text-5xl font-bold">Our Vision</h1>
                    <p className="mt-4 text-base sm:text-lg">To be the most customer-centric platform, where farmers and consumers can interact directly.
                        We aim to empower farmers with best prooducts.
                    </p>
                    <button className="w-40 mt-6 bg-green-700 shadow-green-500/60 shadow-xl text-white px-6 py-2 rounded-full hover:bg-green-600 transition-all duration-300 hover:-translate-y-0.5 hover:scale-102 hover:shadow-2xl hover:shadow-green-500 active:scale-95 active:shadow-xl active:shadow-green-500/60">
                    Read more
                    </button>

                    <div className="flex justify-center space-x-8 mt-8 mx-0">
                        <span className="border-b-2 border-b-transparent hover:border-b-green-700 transition-all duration-300 leading-none inline-flex pb-2">
                        <FaTwitter className="text-2xl text-gray-800 hover:text-gray-700 align-bottom" />
                        </span>
                        <span className="border-b-2 border-b-transparent hover:border-b-green-700 transition-all duration-300 leading-none inline-flex pb-2">
                        <FaLinkedin className="text-2xl text-gray-800 hover:text-gray-700 align-bottom" />
                        </span>
                    </div>
                </div>
            </div>
            <div className="mt-12 text-center">
                <div className="flex justify-center items-center gap-2">
                    <Sprout className="w-8 h-8 text-green-700" />
                    <h2 className="text-lg sm:text-xl font-semibold">Growing Together & Helping Nature</h2>
                </div>
            </div>
        </section>
    )
}