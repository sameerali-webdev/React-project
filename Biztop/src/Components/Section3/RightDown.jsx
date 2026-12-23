import React from "react";
import Ratings from "./Ratings";
import Skills from "./Skills";

const RightDown = () => {
  return (
    <div className="flex gap-4">
      <Ratings />
      <Skills />
    </div>
  );
};

export default RightDown;
