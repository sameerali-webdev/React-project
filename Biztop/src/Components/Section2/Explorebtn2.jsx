import { ChevronsRight } from "lucide-react";

const Explorebtn2 = () => {
  return (
    <div>
      <div className="bg-amber-100 absolute top-[86%] left-[14.4%]  w-fit p-4 rounded-4xl flex items-end justify-end ">
        <button className="flex gap-2 bg-lime-500 p-2 rounded-full">
          Explore now <ChevronsRight />
        </button>
      </div>
    </div>
  );
};

export default Explorebtn2;
