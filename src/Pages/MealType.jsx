import React from "react";
import { useLoaderData, useParams } from "react-router";
import RecipeCard from "../Components/RecipeCard";

const MealType = () => {
  const { meal } = useParams();
  const { data } = useLoaderData();
  const recipes = data.recipes;
  let x = "Dinner";
  //   x.includes()

  const mealItems = recipes.filter((recipe) => {
    return recipe.mealType.includes(meal);
  });

  const showRecipes = mealItems.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));
  return (
    <div className="mt-12 grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 justify-items-center items-center gap-12">
      {showRecipes}
    </div>
  );
};

export default MealType;
