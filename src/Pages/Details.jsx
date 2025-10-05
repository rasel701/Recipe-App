import link from "daisyui/components/link";
import React from "react";
import {
  useLocation,
  useNavigate,
  useNavigation,
  useParams,
} from "react-router";

const Details = () => {
  const { state } = useLocation();
  const {
    name,
    image,
    rating,
    cuisine,
    difficulty,
    ingredients,
    instructions,
  } = state;

  const navigate = useNavigate();

  const ingredient = ingredients.map((ele, index) => (
    <li className="text-[16px] text-gray-500" key={index}>
      {index + 1}.{ele}
    </li>
  ));

  const instruction = instructions.map((ele, index) => (
    <li className="text-[16px] text-gray-500" key={index}>
      {index + 1}.{ele}
    </li>
  ));

  return (
    <div>
      <button
        onClick={() => navigate(-1)}
        className="bg-cyan-300 p-3 rounded-2xl mx-7 my-5 cursor-pointer"
      >
        Back
      </button>
      <div className="max-w-[80%] mx-auto p-3 bg-gray-100 my-6 rounded-lg">
        <img src={image} alt={name} />
        <h2 className="text-3xl text-purple-400 my-2 ">{name}</h2>
        <h3 className="text-gray-600 my-1">Rating:{rating}</h3>
        <h4 className="text-[17px] font-semibold text-gray-400 my-1">
          Cuisine:<span className="text-indigo-400">{cuisine}</span> &
          Difficulty:<span className="text-purple-500">{difficulty}</span>
        </h4>

        <div className="flex justify-between mt-6">
          <ul className="bg-cyan-200 p-3">
            <h2 className="text-lg font-bold text-gray-700">Ingredients</h2>
            {ingredient}
          </ul>
          <ul className="bg-emerald-200 p-3">
            <h2 className="text-lg font-bold text-gray-700">instruction</h2>
            {instruction}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Details;
