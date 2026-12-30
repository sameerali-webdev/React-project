import { Trash } from "lucide-react";



const Cards = (props) => {
  return (
    <div>
      <div>
        <div className="bg-white flex flex-col gap-4 w-2xs h-48 p-4 rounded-2xl">
          <h1 className="text-black font-semibold  text-lg">{props.title}</h1>
          <p className="text-xs text-gray-600 mt-3 ">{props.details}</p>
          <button
            onClick={() => {
              deleteNote(idx);
            }}
            className="flex items-center gap-2 w-fit bg-red-400 text-red-700 p-2 rounded cursor-pointer mt-4 text-sm "
          >
            <Trash size={20} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;
