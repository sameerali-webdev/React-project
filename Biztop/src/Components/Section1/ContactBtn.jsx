import React from "react";
import AppointmentBtn from "./AppointmentBtn";

const ContactBtn = () => {
  return (
    <div>
      <div className="flex gap-4 items-center mt-8">
        <AppointmentBtn />
        <div className="flex items-center gap-3">
          <div className="bg-lime-500 h-14 w-14 flex items-center justify-center rounded-full text-xl">
            <i className="ri-phone-fill"></i>
          </div>
          <div className="flex flex-col">
            <h1 className="text-gray-400">Call us</h1>
            <h2 className="text-white">+880 (4590) 053 </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactBtn;
