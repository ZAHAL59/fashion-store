import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="pt-20 bg-gray-950 text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-20">
        {/* Left Text */}
        <div className="max-w-xl space-y-6 z-10">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Redefine Your <span className="text-gray-400">Style</span>
          </h1>
          <p className="text-gray-300 text-lg">
            Discover the latest trends, premium fabrics, and timeless looks
            designed to make you stand out.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-white text-gray-900 px-8 py-3 font-semibold rounded-lg hover:bg-gray-200 transition"
          >
            Shop Now →
          </Link>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0 relative">
          <img
            src="https://wallpapers.com/images/hd/david-beckham-male-face-vtn5qoqi8y7an8w3.jpg"
            alt="Fashion Model"
            className="rounded-2xl shadow-2xl w-[350px] md:w-[500px] h-[800px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl"></div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="px-10 md:px-20 py-16 bg-gray-900">
        <h2 className="text-3xl font-bold text-center mb-10">Explore Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              name: "Men’s Collection",
              img: "https://images.unsplash.com/photo-1580657018950-c7f7d6a6d990?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVuJTIwZHJlc3MlMjBjb2xsZWN0aW9uc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
            },
            {
              name: "Women’s Collection",
              img: "https://images.unsplash.com/photo-1651335794520-fb1066d93a84?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d29tZW4lMjBkcmVzcyUyMGNvbGxlY3Rpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
            },
            {
              name: "Accessories",
              img: "https://images.unsplash.com/photo-1642208138920-1d7aa20630ff?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTA3fHxhY2Nlc3NvcmllcyUyMGNvbGxlY3Rpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
            },
          ].map((cat, i) => (
            <div
              key={i}
              className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>
              <h3 className="absolute bottom-6 left-6 text-2xl font-semibold">
                {cat.name}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

