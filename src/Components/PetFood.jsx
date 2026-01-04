import React from "react";

// List of 6 pet food types
const foods = [
  { name: "Dog Food", color: "from-red-400 to-pink-500" },
  { name: "Cat Food", color: "from-blue-400 to-cyan-500" },
  { name: "Bird Food", color: "from-yellow-400 to-orange-500" },
  { name: "Fish Food", color: "from-green-400 to-teal-500" },
  { name: "Rabbit Food", color: "from-purple-400 to-indigo-500" },
  { name: "Hamster Food", color: "from-pink-400 to-rose-500" },
];

const PetFood = () => {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-6">
        Pet Food
      </h1>
      <p className="text-center text-gray-600 mb-8">
        Browse our delicious and nutritious food for your beloved pets.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((item, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${item.color} text-white p-6 rounded-2xl shadow-lg transform transition-transform hover:scale-105 hover:shadow-2xl flex flex-col items-center`}
          >
            {/* Placeholder icon */}
            <div className="w-16 h-16 mb-4 bg-white rounded-full flex items-center justify-center text-xl font-bold text-gray-700">
              {item.name[0]}
            </div>

            <h2 className="text-xl font-bold mb-2">{item.name}</h2>
            <p className="text-sm text-white/90 text-center">
              Nutritious and tasty {item.name.toLowerCase()} for your furry friends.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PetFood;
