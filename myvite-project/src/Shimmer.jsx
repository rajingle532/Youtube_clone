import React from "react";

function Shimmer() {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-300 h-40 w-full rounded-lg"></div>

      <div className="flex mt-4 space-x-3">
        <div className="bg-gray-300 h-10 w-10 rounded-full"></div>

        <div className="flex-1 space-y-2">
          <div className="bg-gray-300 h-4 w-3/4 rounded"></div>
          <div className="bg-gray-300 h-4 w-1/2 rounded"></div>
        </div>
      </div>
    </div>
  );
}

export default Shimmer;
