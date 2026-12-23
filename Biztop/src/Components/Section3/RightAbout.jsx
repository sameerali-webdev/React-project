import RightDown from "./RightDown";
import RightUp from "./RightUp";

const RightAbout = () => {
  return (
    <div className="flex flex-col items-center justify-center  gap-4">
      <RightUp />
      <RightDown />
    </div>
  );
};

export default RightAbout;
