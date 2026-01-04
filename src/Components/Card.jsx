

import React from "react";
import Carousel from "react-bootstrap/Carousel";
import "bootstrap/dist/css/bootstrap.min.css";
import Catagories from "./Catagories";
import Latest_Pet from "./Latest_Pet";

const latestPetPromise = fetch("https://pawmartserver.vercel.app/latest_pet")
  .then(res => res.json());

function UncontrolledExample() {
  return (
    <div className="w-11/12 mx-auto">
      <Carousel className="mt-10 mb-14 rounded-2xl overflow-hidden shadow-xl">

        {/* Slide 1 */}
        <Carousel.Item>
          <div className="relative">
            <img
              className="w-full object-cover h-[220px] sm:h-[320px] md:h-[420px] lg:h-[500px]"
              src="https://plus.unsplash.com/premium_photo-1710406095492-7e62eba19745"
              alt="Golden Retriever Puppy"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/10"></div>

            <Carousel.Caption className="text-left">
              <h3 className="text-xl md:text-3xl font-bold text-white">
                Golden Retriever Puppy
              </h3>
              <p className="text-sm md:text-lg text-gray-200">
                Friendly and playful, perfect for your family.
              </p>
            </Carousel.Caption>
          </div>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <div className="relative">
            <img
              className="w-full object-cover h-[220px] sm:h-[320px] md:h-[420px] lg:h-[500px]"
              src="https://plus.unsplash.com/premium_photo-1718055460110-ef435437bed6"
              alt="Cute Beagle"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/10"></div>

            <Carousel.Caption className="text-left">
              <h3 className="text-xl md:text-3xl font-bold text-white">
                Cute Beagle
              </h3>
              <p className="text-sm md:text-lg text-gray-200">
                Loving and energetic companion for any home.
              </p>
            </Carousel.Caption>
          </div>
        </Carousel.Item>

        {/* Slide 3 */}
        <Carousel.Item>
          <div className="relative">
            <img
              className="w-full object-cover h-[220px] sm:h-[320px] md:h-[420px] lg:h-[500px]"
              src="https://plus.unsplash.com/premium_photo-1725408084509-f5b30c6f1b7a"
              alt="Playful Labrador"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/10"></div>

            <Carousel.Caption className="text-left">
              <h3 className="text-xl md:text-3xl font-bold text-white">
                Playful Labrador
              </h3>
              <p className="text-sm md:text-lg text-gray-200">
                Friendly, loyal, and loves to play outdoors.
              </p>
            </Carousel.Caption>
          </div>
        </Carousel.Item>
      </Carousel>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-11/12 mx-auto">
        <Catagories />
      </div>

      {/* Latest Pets */}
      <div className="mt-10">
        <Latest_Pet latestPetPromise={latestPetPromise} />
      </div>
    </div>
  );
}

export default UncontrolledExample;

