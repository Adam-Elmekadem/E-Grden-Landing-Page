import React, { useState, useEffect } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

import CartContext from './Component/context/context'

import './App.css'

import Navbar from './Component/navbar'
import HeroSection from './Component/HeroSection'
import AboutUS from './Component/AboutUs'
import Products from './Component/Products'
import FeedBacks from './Component/feedBacks.jsx'
import ContactSection from './Component/Contact.jsx'
import Footer from './Component/footer.jsx'

import Chart from './Component/Chart.jsx'

function App() {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cartItems');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <CartContext.Provider value={{ cartItems, setCartItems }}>
      <BrowserRouter>
        <Navbar cartItems={cartItems} />
        <Routes>
          <Route path="/" element={
              <>
                <HeroSection />
                <AboutUS />
                <Products />
                <FeedBacks />
                <ContactSection />
              </>
            }
          />
          <Route path="/chart" element={<Chart />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CartContext.Provider>
  )
}

export default App
