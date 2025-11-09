import React, { useState,useEffect } from "react";
import Navbar from "./Navbar";

const Hero = () => {
  return (
    <div className="bg-[#FFF7F5] min-h-screen">
      <Navbar/>
      <div className="relative flex flex-col md:flex-row items-center justify-center min-h-screen px-6">
        {/* Left Side (Mandala + Logo) */}
        <div className="relative flex justify-center items-center w-full md:w-1/2">
          <img
            src="/Mandala.png"
            alt="Mandala"
            className="w-[220px] md:w-[320px] opacity-80 mandala-spin"
          />
          <img
            src="/VFilms.png"
            alt="V Films Logo"
            className="absolute w-[200px] md:w-[260px]"
          />
        </div>

        {/* Right Side (Text) */}
        <div className="w-full md:w-1/2 text-center md:text-left flex flex-col justify-center items-center">
          <h1 className="para text-4xl md:text-6xl text-[#1F1F1F] leading-snug">
            Varnan is where stories find <br /> their voice and form
          </h1>
          <p className="font-[Halant] text-lg md:text-2xl text-[#F15D2B] mt-4">
            Films . Brands . Art
          </p>
          <p className="font-[Instrument Sans] text-xs md:text-sm text-[#333333] mt-6 leading-relaxed max-w-[400px] mx-auto md:mx-0">
            Since 2009, V’ve been telling stories – stories of people, their journeys, 
            and the places that shape them. Some begin in polished boardrooms, others 
            in humble village squares. But every story starts the same way – by listening 
            with intention. V believes it takes trust, patience, and an eye for the unseen 
            to capture what truly matters. V doesn’t just tell stories – V honors them.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
