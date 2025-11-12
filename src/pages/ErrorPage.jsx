 import React from "react";
import { NavLink ,useNavigate} from "react-router-dom";

const ErrorCard = () => {
  const navigate=useNavigate()
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-gray-100 to-gray-300 dark:from-neutral-900 dark:to-neutral-950 overflow-hidden px-4 text-center">
      {/* Background 404 */}
      <div className="absolute flex justify-center items-center gap-16 opacity-10 text-[15rem] sm:text-[10rem] font-extrabold text-gray-800 dark:text-neutral-700 select-none">
        <span>4</span>
        <span>0</span>
        <span>4</span>
      </div>

      {/* Main content */}
      <div className="flex flex-col items-center justify-center z-10">
        {/* Antenna */}
        <div className="relative w-20 h-20 rounded-full border-2 border-black bg-orange-500 mb-[-6rem] z-0 shadow-inner">
          <div
            className="absolute bg-transparent rounded-[45%]"
            style={{
              width: "50px",
              height: "56px",
              left: "1.7em",
              transform: "rotate(140deg)",
              boxShadow:
                "inset 0px 16px #a85103, inset 0px 16px 1px 1px #a85103",
            }}
          ></div>
        </div>

        {/* TV Box */}
        <div className="relative w-72 sm:w-64 h-40 sm:h-36 mt-12 bg-orange-600 border-2 border-black rounded-xl shadow-inner flex flex-col items-center justify-center">
          {/* Screen */}
          <div className="w-[13em] h-[8em] sm:w-[11em] sm:h-[7em] border-2 border-black bg-black text-white flex items-center justify-center font-mono text-xs rounded-md animate-pulse">
            NOT FOUND
          </div>

          {/* Buttons + Speakers */}
          <div className="absolute right-[-4.5rem] top-[1.5rem] w-16 h-32 bg-yellow-600 border-2 border-black rounded-lg flex flex-col justify-center items-center gap-3 shadow-md">
            {/* Buttons */}
            <div className="w-7 h-7 rounded-full bg-stone-700 border-2 border-black shadow-inner relative">
              <div className="absolute w-[2px] h-6 bg-black rotate-45 left-3 top-1"></div>
            </div>
            <div className="w-7 h-7 rounded-full bg-stone-700 border-2 border-black shadow-inner relative">
              <div className="absolute w-[2px] h-6 bg-black -rotate-45 left-3 top-1"></div>
            </div>

            {/* Speakers */}
            <div className="flex flex-col items-center gap-1">
              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-stone-700 border-2 border-black shadow-inner"
                  ></div>
                ))}
              </div>
              <div className="w-6 h-[2px] bg-black"></div>
              <div className="w-6 h-[2px] bg-black"></div>
            </div>
          </div>
        </div>

        {/* Base */}
        <div className="flex justify-center items-center gap-24 mt-3 relative">
          <div className="w-8 h-4 bg-gray-600 border-2 border-black"></div>
          <div className="w-8 h-4 bg-gray-600 border-2 border-black"></div>
          <div className="absolute w-72 h-1 bg-black top-6"></div>
        </div>

        {/* Go Back Button */}
        <div className="mt-10">
          <button
            to="/"
            onClick={()=>navigate(-1)}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow transition-all duration-200"
          >
            Go back to Home Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorCard;
