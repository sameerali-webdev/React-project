import "remixicon/fonts/remixicon.css";
import Feedback from "./Feedback";
import MainText from "./MainText";

import ContactBtn from "./ContactBtn";

const HeroText = () => {
  return (
    <div className="absolute flex flex-col justify-center top-1/4 left-10 py-10">
      <Feedback />
      <MainText />
      <ContactBtn />
    </div>
  );
};

export default HeroText;
