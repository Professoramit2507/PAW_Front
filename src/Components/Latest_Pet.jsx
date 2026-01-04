// import React, { use } from 'react';
// import SinglePet from './SinglePet';
// import imgg from '../assets/images.jpg'
// import i1 from '../assets/download (11).jpg'
// import i2 from '../assets/download (12).jpg'
// import i3 from '../assets/download (13).jpg'

// const Latest_Pet = ({latestPetPromise}) => {
//     const pet = use(latestPetPromise)
//     //console.log('6 pet:',pet)
//     return (
//        <div>
//         <h2 className='text-center text-2xl mt-6'>Latest Pet</h2>
//          <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 mt-4'>
            
//             {
//                 pet.map (singlePet => 
//                 <SinglePet key={singlePet._id} singlePet={singlePet}></SinglePet>)
//             }
//         </div>
//            <div>
     

//      <section id="why-adopt" className="py-16 bg-green-50">
//   <div className="max-w-5xl mx-auto px-4 text-center">
//     <h2 className="text-4xl font-bold text-green-700 mb-6">
//       Why Adopt from PawMart?
//     </h2>
//     <div className="bg-white shadow-lg rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-6">
//       <img
//         src={imgg}
//         className="w-50 h-50 rounded-xl object-cover shadow-md"
//       />
//       <div className="text-left md:text-left max-w-xl">
//         <p className="text-gray-700 mb-4">
//           Adopting a pet saves a life and gives a loving home to an animal in need. 
//           By choosing adoption, you also help reduce overcrowding in shelters and support responsible pet ownership.
//         </p>
//         <ul className="list-disc list-inside text-gray-700 space-y-2">
//           <li>Give a forever home to a rescued pet</li>
//           <li>Support animal welfare and rescue initiatives</li>
//           <li>Get a loving companion who’s grateful for a second chance</li>
//         </ul>
//       </div>
//     </div>
//   </div>
// </section>


//      <section id="pet-heroes" className="py-16 bg-gray-50">
//   <div className="max-w-6xl mx-auto px-4 text-center">
//     <h2 className="text-4xl font-bold text-green-700 mb-10">Meet Our Pet Heroes</h2>
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

//       {/* Card 1 */}
//       <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
//         <img
//           src={i1}
//           className="w-32 h-32 rounded-full object-cover mb-4 shadow-md"
//         />
//         <h3 className="text-xl font-semibold text-green-800">Sarah Khan</h3>
//         <p className="text-gray-600 mt-2 text-center">
//           Adopted Max and provides daily love and care, inspiring others to adopt pets.
//         </p>
//       </div>

//       {/* Card 2 */}
//       <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
//         <img
//           src={i2}
//           className="w-32 h-32 rounded-full object-cover mb-4 shadow-md"
//         />
//         <h3 className="text-xl font-semibold text-green-800">Rafiq Ahmed</h3>
//         <p className="text-gray-600 mt-2 text-center">
//           Rescued Bella from the streets and now shares her story to raise awareness.
//         </p>
//       </div>

//       {/* Card 3 */}
//       <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center">
//         <img
//           src={i3}
//           className="w-32 h-32 rounded-full object-cover mb-4 shadow-md"
//         />
//         <h3 className="text-xl font-semibold text-green-800">Nadia Rahman</h3>
//         <p className="text-gray-600 mt-2 text-center">
//           Dedicated to fostering pets until they find loving homes and families.
//         </p>
//       </div>

//     </div>
//   </div>
// </section>

//     </div>
//        </div>
//     );
// };

// export default Latest_Pet;


import React, { use } from "react";
import SinglePet from "./SinglePet";
import imgg from "../assets/images.jpg";
import i1 from "../assets/download (11).jpg";
import i2 from "../assets/download (12).jpg";
import i3 from "../assets/download (13).jpg";

const Latest_Pet = ({ latestPetPromise }) => {
  const pet = use(latestPetPromise);

  return (
    <div className="mt-14">

      {/* Latest Pets */}
      <h2 className="text-center text-3xl font-bold text-green-700 mb-8">
        🐾 Latest Pets
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {pet.map(singlePet => (
          <div
            key={singlePet._id}
            className="transform transition duration-300 hover:-translate-y-2"
          >
            <SinglePet singlePet={singlePet} />
          </div>
        ))}
      </div>

      {/* Why Adopt Section */}
      <section className="py-20 bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-green-700 mb-10">
            Why Adopt from PawMart?
          </h2>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
            <img
              src={imgg}
              className="w-72 h-72 rounded-2xl object-cover shadow-lg"
              alt="Adopt Pet"
            />

            <div className="text-left max-w-xl">
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                Adopting a pet saves a life and gives a loving home to an animal in need.
                It also helps reduce overcrowding in shelters and supports ethical pet care.
              </p>

              <ul className="space-y-3 text-gray-700 text-lg">
                <li>🐶 Give a forever home to a rescued pet</li>
                <li>🐾 Support animal welfare initiatives</li>
                <li>❤️ Gain a loyal and loving companion</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pet Heroes */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-green-700 mb-12">
            Meet Our Pet Heroes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[ 
              { img: i1, name: "Sarah Khan", text: "Adopted Max and inspires others to adopt pets." },
              { img: i2, name: "Rafiq Ahmed", text: "Rescued Bella and spreads adoption awareness." },
              { img: i3, name: "Nadia Rahman", text: "Fosters pets until they find loving families." }
            ].map((hero, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl shadow-lg p-8 
                flex flex-col items-center 
                hover:shadow-2xl hover:-translate-y-2 
                transition duration-300"
              >
                <img
                  src={hero.img}
                  className="w-36 h-36 rounded-full object-cover mb-5 shadow-md border-4 border-green-200"
                  alt={hero.name}
                />
                <h3 className="text-xl font-semibold text-green-800">
                  {hero.name}
                </h3>
                <p className="text-gray-600 mt-3 text-center">
                  {hero.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Latest_Pet;
