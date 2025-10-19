import React from "react";

const Contact = () => {
  return (
    <div className="pt-24 bg-gray-50 min-h-screen text-gray-900 px-10 md:px-20">
      <h1 className="text-4xl font-bold mb-6 text-center">Contact Us</h1>
      <p className="text-center text-lg mb-8">
        Have a question? Reach out and we’ll get back to you as soon as possible.
      </p>
      <form className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Name</label>
          <input type="text" className="w-full border px-4 py-2 rounded-lg" />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input type="email" className="w-full border px-4 py-2 rounded-lg" />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Message</label>
          <textarea className="w-full border px-4 py-2 rounded-lg" rows="5"></textarea>
        </div>
        <button className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-700 transition">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
