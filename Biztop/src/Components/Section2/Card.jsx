import Explorebtn from "./Explorebtn";
import Explorebtn2 from "./Explorebtn2";
import Explorebtn3 from "./Explorebtn3";

const Card = (props) => {
  return (
    <div className="flex gap-3">
      <div
        style={{ backgroundColor: props.bgColor, color: props.textColor }}
        className=" relative flex flex-col  gap-4 p-8 h-80 w-80 rounded-3xl mt-20"
      >
        <img src={props.img} className="h-12 w-12" alt="" />
        <h1  className="text-lg font-semibold">
          {props.h1}
        </h1>
        <p className="text-sm ">{props.p}</p>
      </div>
      <Explorebtn />
      <Explorebtn2 />
      <Explorebtn3 />
    </div>
  );
};

export default Card;
