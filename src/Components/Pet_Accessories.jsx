import React from "react";

const accessories = [
  { name: "Collar & Leash", color: "from-pink-400 to-red-500" },
  { name: "Food Bowl", color: "from-green-400 to-teal-500" },
  { name: "Pet Bed", color: "from-yellow-400 to-orange-500" },
  { name: "Toys", color: "from-purple-400 to-indigo-500" },
  { name: "Grooming Brush", color: "from-blue-400 to-cyan-500" },
  { name: "Pet Clothes", color: "from-pink-300 to-purple-400" }, // New card
];

const Pet_Accessories = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-purple-700 mb-6">
        Pet Accessories
      </h1>
      <p className="text-center text-gray-600 mb-8">
        Find all the essential accessories for your beloved pets here.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {accessories.map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg transform transition-transform hover:scale-105 hover:shadow-2xl`}
          >
            <h2 className="text-xl font-bold mb-2">{item.name}</h2>
            <p className="text-sm">
              High quality {item.name.toLowerCase()} for your furry friends.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pet_Accessories;
