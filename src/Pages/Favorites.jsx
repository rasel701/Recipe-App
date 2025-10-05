import React, { useContext } from "react";
import { FiltaringContext } from "../ContextAPI/FiltaringItemcontext";

const Favorites = () => {
  const { favorites, setFavorites } = useContext(FiltaringContext);

  const handleRemoveBtn = (id) => {
    // const findItem = favorites.find((ele) => ele.id === id);
    const item = favorites.filter((ele) => ele.id !== id);
    setFavorites(item);
    localStorage.setItem("favorites", JSON.stringify(item));
  };

  return (
    <div>
      <div>
        {favorites.map((ele, index) => (
          <div key={ele.id} className="flex gap-4 items-center my-5">
            <h1 className="text-4xl ">{index + 1}.</h1>
            <img className="w-[70px] rounded-full" src={ele.image} alt="" />
            <div className="bg-pink-300 p-4 flex gap-15 items-center">
              <h2 className="text-lg bg-cyan-200 p-2 rounded-lg">{ele.name}</h2>
              <h3 className="text-lg">Raing:{ele.rating}</h3>
              <p className="text-lg">Cuisine:{ele.cuisine}</p>
              <button
                onClick={() => handleRemoveBtn(ele.id)}
                className="bg-red-400 p-2 rounded-lg text-white cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
