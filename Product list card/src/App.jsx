import React from "react";
import Card from "./components/Card";

const App = () => {
  const foodItems = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
      name: "Whole wheat loaf",
      description: "Nutritious, fiber-rich, and wholesome loaves.",
      price: "$4.5",
      stockStatus: "In Stock",
      stock: 40,
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
      name: "Butter Croissant",
      description: "Flaky, buttery, and freshly baked every morning.",
      price: "$3.25",
      stockStatus: "Low Stock",
      stock: 5,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
      name: "Chocolate Cake",
      description: "Rich, moist, and filled with delicious chocolate.",
      price: "$12.5",
      stockStatus: "In Stock",
      stock: 25,
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400",
      name: "Glazed Donuts",
      description: "Soft, fluffy donuts topped with sweet glaze.",
      price: "$2.75",
      stockStatus: "Low Stock",
      stock: 3,
    },
  ];

  return (
    <div className="parent flex gap-4 flex-wrap flex-col bg-gray-900 min-h-screen  items-center justify-center">
      {foodItems.map(function (elem) {
        return (
          <Card
            image={elem.image}
            name={elem.name}
            description={elem.description}
            price={elem.price}
            stockStatus={elem.stockStatus}
            stock={elem.stock}
          />
        );
      })}
    </div>
  );
};

export default App;
