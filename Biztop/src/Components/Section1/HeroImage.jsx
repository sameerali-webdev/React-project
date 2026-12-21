import React from "react";
import Navbar from "./Navbar";
import HeroText from "./HeroText";

const HeroImage = () => {
  return (
    <div>
      <div className="relative">
        <img
          className="  h-full w-full object-cover"
          src="./src/assets/heroimage.webp"
          alt=""
        />
        <div className="   backdrop-blur-md top-0 left-0  h-full pointer-events-none absolute inset-y-0 right-0 w-[35%] bg-linear-to-l from-[#07302e] via-[#07302e]/70 to-transparent"></div>

        <Navbar />
        <HeroText />
      </div>
    </div>
  );
};

export default HeroImage;
