import React from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";

const Checkout = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id.toString() === id);

  if (!product) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center text-white bg-gray-900">
        <h1>Product not found</h1>
      </div>
    );
  }

  const handlePayment = () => {
    alert(`Redirecting to payment for ${product.name} (₹${product.price})`);
    // later: integrate Razorpay or Stripe here
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-900 text-gray-100 flex justify-center items-center">
      <div className="bg-gray-800 p-10 rounded-2xl shadow-lg w-[90%] md:w-[500px]">
        <h1 className="text-3xl font-bold mb-6 text-center">Checkout</h1>
        <div className="flex flex-col items-center mb-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-64 h-64 object-cover rounded-lg mb-4"
          />
          <h2 className="text-xl font-semibold">{product.name}</h2>
          <p className="text-lg mt-2">₹{product.price}</p>
        </div>

        <button
          onClick={handlePayment}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Proceed to Pay
        </button>
      </div>
    </div>
  );
};

export default Checkout;
