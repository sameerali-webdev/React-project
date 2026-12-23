import { Check } from "lucide-react";

const LeftDown = () => {
  return (
    <div>
      <div className="flex gap-4">
        <div className="bg-lime-500 h-50 w-40 rounded-3xl gap-3 flex flex-col items-center justify-center ">
          <div className="bg-[#073231] text-white p-2 rounded-full ">
            <Check />
          </div>
          <h1 className="text-3xl">10k + </h1>
          <p className=" p-2 text-center">Our Total Completed Works</p>
        </div>
        <div>
          <img
            className="h-50 object-cover rounded-3xl"
            src="https://images.unsplash.com/photo-1630673324664-a93769bdfc11?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default LeftDown;
