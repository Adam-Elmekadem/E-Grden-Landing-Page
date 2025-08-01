import React from "react";

import CartContext from "./context/context";
import { useContext } from "react";
import { X } from "lucide-react";

import visa from "../assets/visa.svg"
import mastercard from "../assets/mastercard.svg";
import paypal from "../assets/paypal.svg";


export default function Chart() {
  const { cartItems, setCartItems } = useContext(CartContext);
  const [totalPrice, setTotalPrice] = React.useState(0);

  const handleRemove = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  React.useEffect(() => {
    const total = cartItems.reduce((acc, item) => acc + item.price, 0);
    setTotalPrice(total.toFixed(2));
  }, [cartItems]);

  return (
    <section className="h-screen flex flex-col justify-center px-12 text-gray-800">
        <h1 className="text-3xl font-bold mb-4">Your Cart</h1>
        <div className="flex justify-between gap-4">
            <div className="w-1/2 border border-gray-800 px-10 py-6 rounded-lg shadow-lg bg-gray-100">
                {cartItems.length === 0 ? (
                    <p>Your cart is empty</p>
                ) : (
                    <div>
                        <h2 className="text-2xl font-semibold text-green-900 mb-4">Items in Cart</h2>
                        <ul>
                            {cartItems.map((item) => (
                                <React.Fragment key={item.id}>
                                    <li className="mb-2 py-3 text-lg flex justify-between items-center">
                                        <div className="flex items-center gap-2">
                                            <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-700 p-1 rounded-full">
                                                <X className="w-5 h-5" />
                                            </button>
                                            <p>{item.name}</p>
                                        </div>
                                        <span className="font-semibold">${item.price}</span>
                                    </li>
                                    <hr className="my-2" />
                                </React.Fragment>
                            ))}
                        </ul>
                        <div className="mt-4">
                            <h3 className="text-xl font-semibold text-green-900">Total Price: ${totalPrice}</h3>
                        </div>
                    </div>
                )}
            </div>
            <div className="w-1/2 border border-gray-800 px-10 py-6 rounded-lg shadow-lg bg-gray-100 flex flex-col justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-green-900 mb-4">Checkout</h2>
                    <p className="mb-4">Please proceed to checkout to complete your purchase.</p>
                    <form className="flex flex-col gap-4">
                        <div className="flex gap-4 items-center mb-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="payment" value="visa" className="accent-green-700" defaultChecked />
                                <img src={visa} alt="Visa" className="h-8 w-auto" />
                                <span className="text-sm">Visa</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="payment" value="mastercard" className="accent-green-700" />
                                <img src={mastercard} alt="MasterCard" className="h-8 w-auto" />
                                <span className="text-sm">MasterCard</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="payment" value="paypal" className="accent-green-700" />
                                <img src={paypal} alt="PayPal" className="h-8 w-auto" />
                                <span className="text-sm">PayPal</span>
                            </label>
                        </div>
                        <div className="flex flex-col gap-2 mb-2">
                            <input type="text" placeholder="Cardholder Name" className="p-2 rounded border border-green-800 focus:outline-none focus:ring-2 focus:ring-green-500" required />
                            <input type="text" placeholder="Card Number" className="p-2 rounded border border-green-800 focus:outline-none focus:ring-2 focus:ring-green-500" required />
                            <div className="flex gap-2">
                                <input type="text" placeholder="MM/YY" className="p-2 rounded border border-green-800 w-1/2 focus:outline-none focus:ring-2 focus:ring-green-500" required />
                                <input type="text" placeholder="CVV" className="p-2 rounded border border-green-800 w-1/2 focus:outline-none focus:ring-2 focus:ring-green-500" required />
                            </div>
                        </div>
                        <button type="submit" className="bg-green-700 text-white px-6 py-2 rounded-full hover:bg-green-600 transition-all duration-300 font-semibold shadow">
                            Checkout
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  );
}
