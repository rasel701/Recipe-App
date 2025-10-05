import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Layout/Root.jsx";
import Home from "./Pages/Home.jsx";
import Recipes from "./Pages/Recipes.jsx";
import axios from "axios";
import MealType from "./Pages/MealType.jsx";
import Details from "./Pages/Details.jsx";
import Favorites from "./Pages/Favorites.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
        loader: async () => await axios("/pro.json"),
      },
      {
        path: "/recipes",
        Component: Recipes,
        loader: async () => await axios("/pro.json"),
      },
      {
        path: "/meal/:meal",
        Component: MealType,
        loader: async () => {
          return await axios(`/pro.json`);
        },
      },
      {
        path: "/recipes/details",
        Component: Details,
      },
      {
        path: "/favorites",
        Component: Favorites,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

// https://dummyjson.com/recipes
