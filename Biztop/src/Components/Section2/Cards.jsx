import React from "react";
import Card from "./Card";

const Cards = () => {
  const cardsData = [
    {
      id: 1,
      img: "./src/assets/bag.png",
      h1: "Brand strategy & positioning",
      p: "Build a clear identity that stands out and earns customer trust",
      bgColor: "#B7C1CB",
      btnBg: "#B7C1CB",
    },
    {
      id: 2,
      img: "./src/assets/upward bar.png",
      h1: "Marketing growth consulting",
      p: "Identify new opportunities and accelerate sustainable business growth",
      bgColor: "#9AE600",
      btnBg: "#9AE600",
    },
    {
      id: 3,
      img: "./src/assets/hand shake.png",
      h1: "Performance & analytics",
      p: "Track conversions, optimize funnels, and scale revenue faster",
      bgColor: "#073231",
      btnBg: "#073231",
      textColor: "#B7C1CB",
    },
  ];

  return (
    <div className="flex gap-4">
      {cardsData.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Card
              img={elem.img}
              h1={elem.h1}
              p={elem.p}
              bgColor={elem.bgColor}
              textColor={elem.textColor}
            />
          </div>
        );
      })}
    </div>
  );
};

export default Cards;
