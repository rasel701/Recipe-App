import axios from "axios";
import React, { createContext, useEffect, useState } from "react";
export const FiltaringContext = createContext("");

const FiltaringItemcontext = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const [item, setItem] = useState("");

  const [input, setInput] = useState("");

  const [recipes, setRecipes] = useState([]);
  const [all, setAll] = useState(true);
  const handleAllBtnClick = () => {
    setAll(true);
  };

  useEffect(() => {
    axios("/pro.json").then((res) => setRecipes(res.data.recipes));
  }, []);

  const filtaringItem = recipes.filter((recipe) => {
    return recipe.difficulty === item || recipe.cuisine === item;
  });

  const inputItem = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <FiltaringContext.Provider
      value={{
        item,
        setItem,
        recipes,
        filtaringItem,
        handleAllBtnClick,
        all,
        setAll,
        input,
        setInput,
        inputItem,
        favorites,
        setFavorites,
      }}
    >
      {children}
    </FiltaringContext.Provider>
  );
};

export default FiltaringItemcontext;
