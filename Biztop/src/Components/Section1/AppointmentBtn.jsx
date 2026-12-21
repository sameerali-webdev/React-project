import { ChevronsRight } from "lucide-react";

const AppointmentBtn = () => {
  return (
    <div>
      <div className="bg-lime-400 w-50 h-14 p-3 rounded-full flex justify-between items-center">
        <div className=" text-white py-1 px-2 rounded-full bg-[#07302e] ">
          <button>Book Appointment</button>
        </div>
        <ChevronsRight />
      </div>
    </div>
  );
};

export default AppointmentBtn;
