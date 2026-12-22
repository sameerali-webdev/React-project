import React from "react";
import Approach from "./Approach";
import Cards from "./Cards";

const Section2 = (props) => {
  return (
    <div className="h-screen relative  w-full bg-amber-100 flex flex-col items-center pt-30 justify-start">
      <Approach />
     <Cards cardsData={props.cardsData} />
      
    </div>
  );
};

export default Section2;
