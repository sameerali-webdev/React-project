import axios from "axios";
import React, { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=15",
    );
    setUserData(response.data);
  };
  useEffect(() => {
    getData();
  }, []);

  let PrintUserData = (
    <h3 className="text-gray-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
      Loading...
    </h3>
  );
  if (userData.length > 0) {
    PrintUserData = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <a href={elem.url}>
            <div className="h-45 overflow-hidden bg-white ">
              <img
                className="h-full w-full rounded-2xl object-cover"
                src={elem.download_url}
                alt=""
              />
            </div>
          </a>
        </div>
      );
    });
  }

  return (
    <div className="p-4">
      <div className="flex flex-wrap justify-center items-center gap-5 ">
        {PrintUserData}
      </div>
      <div className="flex gap-5 justify-center items-center mt-5">
        <button className="bg-amber-300 text-black font-semibold px-4 py-2 rounded cursor-pointer active:scale-95">
          prev
        </button>
        <button className="bg-amber-300 text-black font-semibold px-4 py-2 rounded cursor-pointer active:scale-95">
          next
        </button>
      </div>
    </div>
  );
};

export default App;
