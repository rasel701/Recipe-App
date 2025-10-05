import React, { useContext } from "react";
import { FiltaringContext } from "../ContextAPI/FiltaringItemcontext";

const SearchComponent = () => {
  const { input, setInput, setAll, setItem } = useContext(FiltaringContext);
  const inputChange = (e) => {
    setInput(e.target.value);
    setAll(false);
    setItem("");
  };
  return (
    <div className="flex justify-center mb-16">
      <input
        type="text"
        value={input}
        onChange={inputChange}
        placeholder="Search recipes..."
        className="border-3 w-[50%] p-2 border-gray-400 rounded-2xl outline-none text-gray-600"
      />
    </div>
  );
};

export default SearchComponent;
