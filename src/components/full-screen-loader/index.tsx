import React from "react";
import Lottie from "lottie-react";
import loaderAnimation from "../../../public/assets/loader.json";

const FullScreenLoader = () => {
  return (
    <div className="bg-white fixed inset-0 z-55 flex items-center justify-center">
      <div className="bg-white rounded-full p-12 flex flex-col items-center justify-center">
        <Lottie
          animationData={loaderAnimation}
          loop={true}
          className="w-20 h-20"
        />
        <span className="mt-4 font-semibold text-lg text-primary animate-[gradient-x_2s_linear_infinite]">
          Loading...
        </span>
      </div>
    </div>
  );
};

export default FullScreenLoader;
