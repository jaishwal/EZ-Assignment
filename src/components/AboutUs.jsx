import React from "react";
import Navbar from "./Navbar";

const AboutUs = () => {
  return (
    <div className="relative bg-[#FFF7F5] min-h-screen overflow-x-hidden">
      <Navbar />

      <section className="relative grid md:grid-cols-2 gap-8 items-center justify-center md:px-16 px-6 pt-28 pb-0 min-h-screen">
        {/* LEFT SECTION */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-5 z-20">
          <h2 className="font-[halant] text-lg md:text-xl text-[#1F1F1F]">
            A montage of familiar faces and names.
          </h2>

          <p className="font-[instrument-sans] text-sm md:text-base text-[#333] leading-relaxed max-w-md">
            Some stories come from the biggest names. Others begin with bold, rising voices.
            We’ve been fortunate to walk alongside both – listening, creating,
            and building stories that matter.
          </p>

          {/* Stats Cards */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
            <img
              src="/Frame9.png"
              alt="Projects"
              className="w-28 sm:w-32 md:w-36 object-contain"
            />
            <img
              src="/Frame22.png"
              alt="Clients"
              className="w-28 sm:w-32 md:w-36 object-contain"
            />
            <img
              src="/Frame23.png"
              alt="Team"
              className="w-28 sm:w-32 md:w-36 object-contain"
            />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="relative flex flex-col items-center md:items-start justify-center gap-6 z-10 mb-24 md:mb-32 lg:mb-40">
          <p
            className="para text-[#1C2A3A]
                       text-base sm:text-xl md:text-3xl leading-snug 
                       text-center md:text-left max-w-xl z-20"
          >
            Every project is more than just a brief — it’s a new chapter waiting to be written.
            Together, we’ve crafted tales that inspire, connect, and endure.
          </p>
        </div>

        <div className="absolute bottom-0 right-0 w-full flex justify-end items-end pointer-events-none">
          {/* Orange Object behind */}
          <img
            src="/OBJECTS.png"
            alt="Decorative Overlay"
            className="absolute bottom-0 right-0 w-[50%] md:w-[38%] object-contain z-0"
          />
          {/* Mountain on top */}
          <img
            src="/Group10.png"
            alt="Mountain Illustration"
            className="relative z-10 w-[55%] md:w-[40%] object-contain"
          />
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
