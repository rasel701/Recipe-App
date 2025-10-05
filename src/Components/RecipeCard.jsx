import React, { useContext } from "react";
import { useNavigate } from "react-router";
import { FiltaringContext } from "../ContextAPI/FiltaringItemcontext";

const RecipeCard = ({ recipe }) => {
  const { favorites, setFavorites } = useContext(FiltaringContext);
  const { image, name, cuisine, difficulty, rating } = recipe;
  const navigate = useNavigate();

  const handleAddBtn = () => {
    const item = [...favorites, recipe];
    setFavorites(item);
    localStorage.setItem("favorites", JSON.stringify(item));
  };

  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{name}</h2>
          <p>Cuision: {cuisine}</p>
          <p>Difficulty:{difficulty}</p>
          <p>Raing:{rating}</p>
        </div>
        <div className="p-3 flex justify-between">
          <button
            onClick={() => navigate("/recipes/details", { state: recipe })}
            className="bg-blue-500 p-2 rounded-lg text-white cursor-pointer "
          >
            views more...
          </button>
          <button
            onClick={handleAddBtn}
            className="bg-amber-300 p-2 rounded-lg cursor-pointer"
          >
            Favorites
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
