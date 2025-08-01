import React from 'react'; 

//hooks
import { useContext } from 'react';
import CartContext from './context/context';

//icons
import { FaShoppingCart } from "react-icons/fa";
import { AlignJustify } from "lucide-react";
import {X} from "lucide-react";

//link
import { Link } from 'react-router-dom';

function Navbar() {
    const brandName = "E-Garden"; 
    const { cartItems } = useContext(CartContext);

    const [isMobile, setIsMobile] = React.useState(false);
    const [isOpen, setIsOpen] = React.useState(false);

    const toggleMobileMenu = () => {
        setIsMobile(!isMobile);
        setIsOpen(!isOpen);
    }

    const isOpenHandler = () => {
        setIsOpen(!isOpen);
    }

    return (
        <header className="fixed w-full bg-gray-100 shadow-2xl text-gray-950 px-12 py-4 z-200">
            <nav className="flex justify-between items-center">
                <div className="text-xl font-bold">{brandName}</div>

                {/* //Desktop Navigation */}
                <ul className={`space-x-4 sm:flex hidden`}>
                    <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300"><Link to="/">Home</Link></li>
                    <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300"><a href="#products">Products</a></li>
                    <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300"><a href="#about">About</a></li>
                    <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300"><a href="#contact">Contact</a></li>
                </ul>

                <button className='bg-white  px-4 py-2 rounded-full flex items-center gap-2 hover:cursor-pointer'>
                    <Link to="/chart"><FaShoppingCart className='relative hover:text-green-500 transition-all duration-300' /></Link>
                    <span className='sm:absolute w-10 sm:w-7 sm:h-7 h-7 flex justify-center items-center sm:top-4.5 sm:right-6 bg-green-500 text-white rounded-full px-1'>{cartItems.length}</span>
                </button>

                <div className="sm:hidden">
                    <button onClick={toggleMobileMenu}>
                        <span className="relative w-6 h-6 block">
                            <AlignJustify
                                className={`absolute transition-all duration-300 w-6 h-6 hover:cursor-pointer ${isOpen ? 'opacity-0 scale-90' : 'opacity-100 scale-100'}`}
                                onClick={isOpenHandler}
                            />
                            <X
                                className={`absolute transition-all duration-300 w-6 h-6 hover:cursor-pointer ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                                onClick={isOpenHandler}
                            />
                        </span>
                    </button>
                </div>

                {isMobile && (
                    <ul className="flex gap-4 rounded-2xl fixed left-1/2 -translate-x-1/2 top-23 justify-center items-center w-[90vw] max-w-md py-6 z-50 sm:hidden shadow-xl bg-gray-100">
                        <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300" onClick={toggleMobileMenu}><Link to="/">Home</Link></li>
                        <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300" onClick={toggleMobileMenu}><a href="#products">Products</a></li>
                        <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300" onClick={toggleMobileMenu}><a href="#about">About</a></li>
                        <li className="hover:cursor-pointer hover:text-green-500 transition-all duration-300" onClick={toggleMobileMenu}><a href="#contact">Contact</a></li>
                    </ul>
                )}
            </nav>
        </header>
    )
}

export default React.memo(Navbar);