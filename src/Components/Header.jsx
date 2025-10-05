import React, { useContext } from "react";
import { Link, NavLink } from "react-router";
import { DifficultyAndCuisineContext } from "../ContextAPI/DiffOrCui";
import { FiltaringContext } from "../ContextAPI/FiltaringItemcontext";

const Header = () => {
  const { flatMealType } = useContext(DifficultyAndCuisineContext);
  const { favorites } = useContext(FiltaringContext);

  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Item 1</a>
              </li>
              <li>
                <a>Parent</a>
                <ul className="p-2">
                  <li>
                    <a>Submenu 1</a>
                  </li>
                  <li>
                    <a>Submenu 2</a>
                  </li>
                </ul>
              </li>
              <li>
                <a>Item 3</a>
              </li>
            </ul>
          </div>
          <a>
            <img
              className="w-[60px] h-[60px] rounded-full"
              src="https://images.pexels.com/photos/2696064/pexels-photo-2696064.jpeg?_gl=1*11iu7hv*_ga*MTI2NDQyNzU1MC4xNzU1ODc0NjIz*_ga_8JE65Q40S6*czE3NTk1NDgyNzIkbzMkZzEkdDE3NTk1NDg2MjQkajYwJGwwJGgw"
              alt=""
            />
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/recipes">Recipes</Link>
            </li>
            <li>
              <details>
                <summary>Meal Type</summary>
                <ul className="p-2 bg-base-100 z-10">
                  {flatMealType.map((meal, index) => (
                    <li key={index}>
                      <NavLink to={`/meal/${meal}`}>{meal}</NavLink>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
            <li>
              <Link to="/favorites">Favorites({favorites.length})</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Button</a>
        </div>
      </div>
    </div>
  );
};

export default Header;
