import React, { use, useContext } from "react";
import { DifficultyAndCuisineContext } from "../ContextAPI/DiffOrCui";
import { FiltaringContext } from "../ContextAPI/FiltaringItemcontext";

const SideBar = () => {
  const { item, setItem, handleAllBtnClick, setAll } =
    useContext(FiltaringContext);
  const { diff, cuis } = useContext(DifficultyAndCuisineContext);

  const handleBtnChange = (e) => {
    setItem(e.target.value);
    setAll(false);
  };

  return (
    <div className="">
      <div className="drawer lg:drawer-open">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col items-center justify-center">
          {/* Page content here */}
          <label
            htmlFor="my-drawer-2"
            className="btn btn-primary drawer-button lg:hidden absolute left-5 top-3"
          >
            Open drawer
          </label>
        </div>
        <div className="drawer-side">
          <label
            htmlFor="my-drawer-2"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <ul className="menu bg-gray-300 text-base-content min-h-full w-full p-4">
            {/* Sidebar content here */}
            <li>
              <button
                onClick={handleAllBtnClick}
                className="text-lg mb-4 bg-amber-200"
              >
                All
              </button>
            </li>
            <li>
              <select
                name=""
                onChange={handleBtnChange}
                defaultValue="Difficulty"
                className="border-2 mb-5 border-red-300 text-lg"
              >
                <option disabled={true}>Difficulty</option>
                {diff.map((ele, index) => (
                  <option value={ele} key={index}>
                    {ele}
                  </option>
                ))}
              </select>
            </li>
            <li>
              <select
                defaultValue="Cuisine"
                name=""
                onChange={handleBtnChange}
                className="border-2 mb-5 border-red-300 text-lg"
              >
                <option disabled={true}>Cuisine</option>
                {cuis.map((item, index) => (
                  <option value={item} key={index}>
                    {item}
                  </option>
                ))}
              </select>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
