import React from "react";
import { Trash } from "lucide-react";
const Card = (props) => {
  return (
    <div className="Card p-4 bg-white flex items-center  rounded-2xl flex w-[550px]  ">
      <img
        className="h-36 w-36  ml-4 object-cover rounded-3xl"
        src={props.image}
        alt=""
      />
      <div className="flex flex-col gap-2 px-6 ">
        <h1 className="text-black text-2xl font-semibold ">{props.name}</h1>
        <p className="text-sm text-gray-400">
         {props.description}
        </p>
        <div className="flex flex-row  ">
          <h1 className="text-xl text-purple-900">{props.price}</h1>
        </div>
      </div>
      <div className="flex flex-col gap-10 justify-between items-center">
        <h1 className="bg-gray-100 p-1.5 text-green-500 rounded-2xl ">
         {props.stockStatus}: <span> {props.stock}</span>
        </h1>
        <div className="bg-blue-600 text-white p-2 ml-20 rounded-full ">
          <Trash />
        </div>
      </div>
    </div>
  );
};

export default Card;
