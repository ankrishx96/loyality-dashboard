import React from "react";
import Lottie from "lottie-react";
import loaderAnimation from "../../../public/assets/loader.json";
import { cn } from "@/lib/utils";

interface LoadingProps {
  message?: string;
  className?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  message = "Loading...",
  className,
}) => {
  return (
    <div
      className={cn("flex items-center justify-center gap-2 h-full", className)}
    >
      <Lottie animationData={loaderAnimation} loop={true} className="w-8 h-8" />
      <span className="font-semibold text-md text-primary animate-[gradient-x_2s_linear_infinite]">
        {message}
      </span>
    </div>
  );
};
