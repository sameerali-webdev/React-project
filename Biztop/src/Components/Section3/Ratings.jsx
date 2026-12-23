import React from "react";

const Ratings = () => {
  return (
    <div className="h-51 w-70 rounded-3xl bg-gray-100 flex p-6  gap-6 flex-col">
      <span className="flex text-amber-300 items-center ">
        <i className="ri-star-fill"></i>
        <i className="ri-star-fill"></i>
        <i className="ri-star-fill"></i>
        <i className="ri-star-fill"></i>
        <i className="ri-star-fill"></i>
      </span>
      <h1 className="text-3xl text-[#073231]">
        4.9 <span className="text-lg">/5.0</span>
      </h1>
      <h3>Avg. clients ratings</h3>
    </div>
  );
};

export default Ratings;
