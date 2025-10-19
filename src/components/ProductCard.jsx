import React from "react";
import { useCart } from "../context/CartContext";

import { Link } from "react-router-dom";

const ProductCard = ({ products }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition">
      <Link to={`/products/${products.id}`}>
        <img src={products.image} alt={products.name} className="w-full object-cover" />
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-semibold">{products.name}</h3>
        <p className="text-gray-600">₹{products.price}</p>
        <button
          onClick={() => addToCart(products)}
          className="mt-3 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};


export default ProductCard;

