import React from "react";

const products = [
  { name: "Shampoo & Conditioner", color: "from-blue-400 to-blue-600" },
  { name: "Brush & Comb", color: "from-green-400 to-teal-500" },
  { name: "Nail Cutter & Grooming Tools", color: "from-yellow-400 to-orange-400" },
  { name: "Dental Care (Toothbrush & Toothpaste)", color: "from-pink-400 to-rose-500" },
  { name: "Flea & Tick Treatment", color: "from-purple-400 to-indigo-500" },
  { name: "Vitamins & Supplements", color: "from-orange-400 to-red-500" },
];

const PetCare = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-green-700">
        Pet Care Products
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${item.color} rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center text-white transform transition duration-300 hover:scale-105 hover:shadow-2xl`}
          >
            {/* Placeholder icon (first letter) */}
            <div className="w-16 h-16 rounded-full bg-white text-gray-700 font-bold flex items-center justify-center mb-4 text-xl">
              {item.name[0]}
            </div>
            <h2 className="text-xl font-bold text-center">{item.name}</h2>
            <p className="text-sm text-white/90 mt-2 text-center">
              High-quality {item.name.toLowerCase()} for your pets.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetCare;
