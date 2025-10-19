import React from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";


const handleBuyNow = (product) => {
  // For now, just redirect to checkout
  window.location.href = `/checkout/${product.id}`;
};


const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return (
      <div className="pt-24 min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center">
        <h1 className="text-2xl">Product not found.</h1>
      </div>
    );
  }

  return (
    <div className="relative pt-24 min-h-screen bg-gray-900 text-gray-100">
      {/* Product content */}
      <div className="max-w-6xl mx-auto px-6 md:px-20 py-16 flex flex-col md:flex-row gap-10">
        {/* Product Image */}
        <div className="flex-1">
          <img
            src={product.image}  // use 'product' not 'products'
            alt={product.name}
            className="w-full object-cover rounded-2xl shadow-xl"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg">
              {product.name}  {/* use 'product' */}
            </h1>
            <p className="text-gray-300 mb-6 leading-relaxed drop-shadow">
              {product.description}
            </p>
            <p className="text-3xl md:text-4xl font-semibold mb-6 drop-shadow">
              ₹{product.price}
            </p>
          </div>




          <div className="flex flex-col md:flex-row gap-4">
  <button
    onClick={() => addToCart(product)}
    className="w-full md:w-auto bg-white text-gray-900 py-3 px-6 rounded-lg font-semibold hover:bg-gray-200 transition shadow-lg"
  >
    Add to Cart
  </button>

  <button
    onClick={() => handleBuyNow(product)}
    className="w-full md:w-auto bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
  >
    Buy Now
  </button>
</div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

