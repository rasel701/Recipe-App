import React from "react";
import SideBar from "../Components/SideBar";
import SearchComponent from "../Components/SearchComponent";
import FiltaringItem from "../Components/FiltaringItem";

const Recipes = () => {
  return (
    <div>
      <div className="flex flex-col md:flex-row">
        <div className="w-[15%]">
          <SideBar />
        </div>
        <div className="mt-3  lg:mt-16 w-[80%]">
          <SearchComponent />
          <div className="mt-12 ">
            <FiltaringItem />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recipes;
