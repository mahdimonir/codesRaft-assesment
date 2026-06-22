import React from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "@/assets/assets";

const SpecialOffers = () => {
  const navigate = useNavigate();

  return (
    <div className="mt-20">
      <div className="flex flex-col items-center mb-10">
        <p className="text-3xl font-medium text-gray-800">
          Special <span className="font-semibold text-blue-600">Offers</span>
        </p>
        <div className="w-28 h-0.5 bg-blue-600 mt-2 rounded"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:px-14 px-4">
        {}
        <div className="flex flex-col sm:flex-row items-center justify-between p-8 rounded-xl bg-[#E6E9F2] text-gray-800 hover:shadow-md transition duration-300 group overflow-hidden">
          <div className="space-y-3 z-10">
            <span className="bg-blue-600/10 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              Limited Time
            </span>
            <h3 className="text-2xl font-bold leading-tight text-gray-900">
              Save 30% on Bose QC 45
            </h3>
            <p className="text-gray-600 text-sm max-w-xs leading-relaxed">
              Experience unparalleled active noise cancellation and comfort.
            </p>
            <button
              onClick={() => navigate("/product/2")}
              className="mt-2 bg-blue-600 text-white font-medium px-6 py-2.5 rounded shadow hover:bg-blue-700 transition"
            >
              Shop Deal
            </button>
          </div>
          <img
            className="w-36 h-36 object-contain drop-shadow-md group-hover:scale-105 transition duration-300 mt-6 sm:mt-0 mix-blend-multiply"
            src={assets.bose_headphone_image}
            alt="Bose QC45"
          />
        </div>

        {}
        <div className="flex flex-col sm:flex-row items-center justify-between p-8 rounded-xl bg-[#EBEFFA] text-gray-800 hover:shadow-md transition duration-300 group overflow-hidden">
          <div className="space-y-3 z-10">
            <span className="bg-blue-600/10 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
              Hot Deal
            </span>
            <h3 className="text-2xl font-bold leading-tight text-gray-900">
              4K Samsung Projector Sale
            </h3>
            <p className="text-gray-600 text-sm max-w-xs leading-relaxed">
              Bring the theater experience home with realistic color details.
            </p>
            <button
              onClick={() => navigate("/product/9")}
              className="mt-2 bg-blue-600 text-white font-medium px-6 py-2.5 rounded shadow hover:bg-blue-700 transition"
            >
              Shop Deal
            </button>
          </div>
          <img
            className="w-36 h-36 object-contain drop-shadow-md group-hover:scale-105 transition duration-300 mt-6 sm:mt-0 mix-blend-multiply"
            src={assets.projector_image}
            alt="Projector"
          />
        </div>
      </div>
    </div>
  );
};

export default SpecialOffers;
