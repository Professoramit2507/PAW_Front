import React from "react";

const About = () => {
  return (
    <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent mb-4">
            About Pawmart
          </h1>
          <p className="text-gray-700 text-lg max-w-3xl mx-auto">
            Pawmart is your trusted online pet shop where love meets care.
            We bring happiness to pets and peace of mind to pet parents.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
            <div className="text-4xl mb-4">🐶</div>
            <h2 className="text-2xl font-bold text-pink-500 mb-3">
              Who We Are
            </h2>
            <p className="text-gray-600">
              Pawmart is built by pet lovers for pet lovers. We carefully select
              products that ensure comfort, safety, and joy for your pets.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-2xl font-bold text-purple-500 mb-3">
              Our Mission
            </h2>
            <p className="text-gray-600">
              Our mission is to provide high-quality pet essentials at affordable
              prices while delivering a smooth and friendly shopping experience.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg p-6 hover:scale-105 transition">
            <div className="text-4xl mb-4">✨</div>
            <h2 className="text-2xl font-bold text-blue-500 mb-3">
              Why Choose Us
            </h2>
            <ul className="text-gray-600 space-y-2">
              <li>✔ Premium pet products</li>
              <li>✔ Colorful & easy UI</li>
              <li>✔ Fast delivery</li>
              <li>✔ Trusted by pet parents</li>
            </ul>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-16">
          <p className="text-gray-700 text-lg">
            Because every pet deserves love, care, and the best 🐾
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
