import React, { useContext } from "react";
import { FiltaringContext } from "../ContextAPI/FiltaringItemcontext";
import RecipeCard from "./RecipeCard";

const FiltaringItem = () => {
  const { recipes, filtaringItem, all, inputItem } =
    useContext(FiltaringContext);

  const items =
    all === true
      ? recipes
      : filtaringItem.length > 0
      ? filtaringItem
      : inputItem;

  const showRecipes = items.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));

  return (
    <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 justify-between items-center gap-12 ">
      {showRecipes}
    </div>
  );
};

export default FiltaringItem;
