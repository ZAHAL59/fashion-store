import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartItems } = useCart();

  return (
    <nav className="fixed top-0 left-0 w-full bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-semibold">FASHIONHUB</h1>

        <ul className="flex space-x-6 text-gray-300 items-center">
          <li><a href="/" className="hover:text-white">Home</a></li>
          <li><a href="/shop" className="hover:text-white">Shop</a></li>
          <li><a href="/about" className="hover:text-white">About</a></li>
          <li><a href="/contact" className="hover:text-white">Contact</a></li>
          
          <li className="relative">
            🛒
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-1.5 rounded-full">
              {cartItems.length}
            </span>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

