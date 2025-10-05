import React from "react";
import { RingLoader } from "react-spinners";
const LoaderComponent = () => {
  return (
    <div className="flex justify-center items-center mt-48">
      <RingLoader size={100} color="#f25c15" />
    </div>
  );
};

export default LoaderComponent;
