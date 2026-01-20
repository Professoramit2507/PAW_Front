// import React from 'react';
// import { Link } from 'react-router';

// const SinglePet = ({ singlePet }) => {

//   return (
//     <div className="max-w-sm mx-auto bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
//       <div className="overflow-hidden">
//         <img
//           src={singlePet.image}
//           alt={singlePet.name}
//           className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-300"
//         />
//       </div>

//       <div className="p-5">
//         <h2 className="text-2xl font-bold text-blue-600 mb-2">{singlePet.name}</h2>

//         <p className="text-gray-700 mb-1">
//           <span className="font-semibold">Category:</span> {singlePet.category}
//         </p>

//         <p className="text-gray-700 mb-1">
//           <span className="font-semibold">Price:</span> {singlePet.price === 0 ? "Free for Adoption" : `${singlePet.price}`}
//         </p>

//         <p className="text-gray-700 mb-1">
//           <span className="font-semibold">Location:</span> {singlePet.location}
//         </p>

//         <p className="text-gray-600 mb-4">{singlePet.description}</p>

//          <Link to={`/cardDetails/${singlePet._id}`}>
//           <button className="bg-blue-600 hover:bg-blue-700 text-white
//           font-semibold
//           py-2 px-4 rounded w-full transition-colors duration-300">
//             See Details
//           </button>
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default SinglePet;

import React from "react";
import Link from "next/link";

const SinglePet = ({ singlePet }) => {
  return (
    <div
      className="max-w-sm mx-auto bg-white rounded-2xl overflow-hidden 
      shadow-md hover:shadow-2xl transition duration-300 flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={singlePet.image}
          alt={singlePet.name}
          className="w-full h-72 object-cover 
          transform hover:scale-110 transition duration-500"
        />

        {/* Category Badge */}
        <span
          className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold 
          rounded-full text-white bg-gradient-to-r from-green-500 to-emerald-600"
        >
          {singlePet.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <h2 className="text-2xl font-bold text-green-700 mb-2">
          {singlePet.name}
        </h2>

        <div className="space-y-1 text-gray-700 text-sm">
          <p>
            <span className="font-semibold">📍 Location:</span>{" "}
            {singlePet.location}
          </p>

          <p>
            <span className="font-semibold">💰 Price:</span>{" "}
            {singlePet.price === 0 ? (
              <span className="text-green-600 font-semibold">
                Free for Adoption
              </span>
            ) : (
              `${singlePet.price}`
            )}
          </p>
        </div>

        {/* Description */}
        <p className="text-gray-600 text-sm mt-3 line-clamp-3">
          {singlePet.description}
        </p>

        {/* Button */}
        <Link href={`/cardDetails/${singlePet._id}`} className="mt-auto">
          {singlePet?._id && (
            <Link href={`/cardDetails/${singlePet._id}`} className="mt-auto">
              <button
                className="w-full mt-5 py-2.5 rounded-full text-white font-semibold
      bg-gradient-to-r from-green-500 to-emerald-600
      hover:from-green-600 hover:to-emerald-700
      transition duration-300 shadow-md hover:shadow-lg"
              >
                See Details
              </button>
            </Link>
          )}
        </Link>
      </div>
    </div>
  );
};

export default SinglePet;
