import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

import sunFlower from '../assets/sunfolwer.png';

export default function ContactSection() {
  return (
    <section id="contact" className=" relative min-h-[100vh] flex flex-col justify-center items-center bg-gradient-to-br from-green-700 via-green-800 to-green-900 text-white py-12 px-4">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 tracking-tight">Contact Us</h2>
      <div className="flex flex-col sm:flex-row gap-8 mb-8 w-full max-w-3xl justify-center items-center">
        <div className="flex flex-col items-center gap-2">
          <FaPhone className="w-6 h-6 mb-1 text-white" />
          <span className="text-sm">+1 234 567 890</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <FaEnvelope className="w-6 h-6 mb-1 text-white" />
          <span className="text-sm">info@eshop.com</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <FaMapMarkerAlt className="w-6 h-6 mb-1 text-white" />
          <span className="text-sm">123 Green St, City, Country</span>
        </div>
      </div>
      <form className="bg-white/90 rounded-xl shadow-lg p-6 w-full max-w-md mx-auto flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <input type="text" placeholder="Your Name" className="w-full p-3 bg-green-800 rounded-md border border-green-800 focus:outline-none focus:ring-2 focus:ring-green-500" required />
        </div>
        <div className="flex items-center gap-2">
          <input type="email" placeholder="Your Email" className="w-full p-3 bg-green-800 rounded-md border border-green-800 focus:outline-none focus:ring-2 focus:ring-green-500" required />
        </div>
        <div className="flex items-center gap-2">
          <textarea placeholder="Your Message" className="w-full p-3 bg-green-800 rounded-md border border-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 h-32 resize-none" required></textarea>
        </div>
        <button type="submit" className="bg-green-700 text-white px-6 py-2 rounded-md hover:bg-green-600 transition-all duration-300 font-semibold shadow">Send Message</button>
      </form>

      {/* Sunflower image at the bottom center, always fully visible */}
      <div className="hidden sm:block absolute bottom-0 right-10 w-full mt-8 pointer-events-none">
        <img src={sunFlower} alt="Sunflower" className="w-100 h-100 object-contain " />
      </div>
    </section>
  );
}
