import { createContext, useState } from 'react'
import Navbar from './Component/navbar'
import HeroSection from './Component/HeroSection'
import AboutUS from './Component/AboutUs'
import './App.css'
import Products from './Component/Products'
import FeedBacks from './Component/feedBacks.jsx'
import CartContext from './Component/context/context'
import ContactSection from './Component/Contact.jsx'
import Footer from './Component/footer.jsx'

function App() {
  const [cartItems, setCartItems] = useState([])

  return (
    <CartContext.Provider value={{ cartItems, setCartItems }}>
      <Navbar cartItems={cartItems} />
      <HeroSection />
      <AboutUS />
      <Products />
      <FeedBacks />
      <ContactSection />
      <Footer />
    </CartContext.Provider>
  )
}

export default App
