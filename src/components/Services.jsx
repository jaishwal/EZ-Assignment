import React from "react";
import Navbar from "./Navbar";

const Services = () => {
  return (
    <div className="bg-[#FFF7F5]">
      <Navbar />

      {/* Section */}
      <section className="flex flex-col justify-center items-center text-center py-20">
        {/* Heading */}
        <h2 className="font-[halant] text-3xl md:text-2xl text-[#1F1F1F]">
          The storyboard reveals the breadth of our craft.
        </h2>

        {/* Brush underline */}
        <img
          src="/Vector5.svg"
          alt="underline"
          className="w-48 md:w-xl"
        />

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 md:gap-14 justify-center">
          {/* Card 1 */}
          <div className="flex flex-col items-center">
            <img
              src="/FilmProduction.png"
              alt="Film Production"
              className="w-72 md:w-80 h-auto object-cover rounded-md"
            />
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center">
            <img
              src="/Branding.png"
              alt="Branding"
              className="w-72 md:w-80 h-auto object-cover rounded-md"
            />
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center">
            <img
              src="/ArtCuration.png"
              alt="Art Curation"
              className="w-72 md:w-80 h-auto object-cover rounded-md"
            />
          </div>
        </div>
      </section>

      {/* Lace Pattern at Bottom */}
      <div className="w-full mt-auto">
        <img
          src="/Frame33.svg"
          alt="lace pattern"
          className="w-full object-cover"
        />
      </div>
    </div>
  );
};

export default Services;
