import React from "react";
import "remixicon/fonts/remixicon.css";

const Footer = () => {
  return (
    <div className="flex items-end mx-auto gap-40 p-8">
      <div className="">
        <h1 className="text-[#38C7C3] font-semibold text-lg">
          Up<span className="text-black">rankly</span>
        </h1>
      </div>
      <div className="flex gap-6">
        <a href="#">Terms</a>
        <a href="#">Privacy</a>
        <a href="#">Cookies</a>
      </div>
      <div className="flex gap-6">
        <i className="ri-linkedin-fill"></i>
        <i className="ri-facebook-fill"></i>
        <i className="ri-twitter-x-line"></i>
      </div>
    </div>
  );
};

export default Footer;
