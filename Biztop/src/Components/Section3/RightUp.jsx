import { ChevronsRight } from "lucide-react";

const RightUp = () => {
  return (
    <div>
      <div className="flex flex-col gap-4">
        <h3 className="bg-gray-300 w-fit py-1 px-3 rounded-full  flex  gap-2 items-center justify-center">
          <span>
            <i className="ri-star-fill"></i>
          </span>
          who we are ?
        </h3>
        <h1 className="text-5xl text-[#073231] font-semibold">
          Comprehensive solution for <br /> business excellence
        </h1>
        <p className="text-gray-500">
          Discover innovative consulting strategies that help business improve
          <br /> operations, increase profitability, achieve long-term growth in{" "}
          <br /> competetive digital markets all over the worlds.
        </p>

        <div className="flex gap-6 items-center">
          <div className="bg-lime-400 w-50 h-14 p-3 rounded-full flex justify-between items-center">
            <div className="  py-1 px-2 rounded-full bg-white text-black ">
              <button>More About Us</button>
            </div>
            <ChevronsRight />
          </div>
          <div className="flex gap-4">
            <img
              className="h-14 w-14 object-cover rounded-full"
              src="https://plus.unsplash.com/premium_photo-1689530775582-83b8abdb5020?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt=""
            />
            <div>
              <h1>Moris S. Barbar</h1>
              <h2 className="text-sm text-gray-500">CEO at Biztop</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightUp;
