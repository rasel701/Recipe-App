import axios from "axios";
import React, { createContext, useEffect, useState } from "react";

export const DifficultyAndCuisineContext = createContext("");

const DiffOrCui = ({ children }) => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    axios("/pro.json").then((res) => setRecipes(res.data.recipes));
  }, []);
  const diff = [...new Set(recipes.map((recipe) => recipe.difficulty))];
  const cuis = [...new Set(recipes.map((recipe) => recipe.cuisine))];
  const mealTypes = recipes.map((recipe) => recipe.mealType);

  const flatMealType = [...new Set(mealTypes.flat(Infinity))];

  return (
    <DifficultyAndCuisineContext.Provider value={{ diff, cuis, flatMealType }}>
      {children}
    </DifficultyAndCuisineContext.Provider>
  );
};

export default DiffOrCui;
