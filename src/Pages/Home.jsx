import React from "react";
import { useLoaderData } from "react-router";
import RecipeCard from "../Components/RecipeCard";

const Home = () => {
  const { data } = useLoaderData();
  const { recipes } = data;

  const showRecipes = recipes.map((recipe) => (
    <RecipeCard key={recipe.id} recipe={recipe} />
  ));

  return (
    <div className="mt-12 grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 justify-items-center items-center gap-12">
      {showRecipes}
    </div>
  );
};

export default Home;
