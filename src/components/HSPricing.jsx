import React from "react";
import {
  FaCarCrash,
  FaOilCan,
  FaToolbox,
  FaClipboardCheck,
  FaBatteryHalf,
  FaCog,
} from "react-icons/fa";
import carImg from "../assets/images/car.png";

const HSPricing = () => {
  return (
    <section className="w-full bg-white py-24 relative">

      {/* Title */}
      <div className="text-center mb-20">
        <h3 className="text-orange-500 font-semibold text-lg tracking-wide">
          Best Pricing Plan
        </h3>
        <h1 className="text-4xl font-bold text-gray-900 mt-2">
          Services Packages
        </h1>
        <div className="w-24 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
      </div>

      {/* 🔥 FIXED: FULL WIDTH CONTAINER */}
      <div className="w-full mx-auto grid grid-cols-12 gap-10 px-6 relative">

        {/* LEFT ICONS */}
        <div className="col-span-12 md:col-span-3 flex flex-col gap-12">

          <div className="flex gap-8 justify-center">
            <div className="w-24 h-24 bg-orange-100 flex items-center justify-center rounded-full shadow">
              <FaCarCrash className="text-orange-400 text-4xl" />
            </div>
            <div className="w-24 h-24 bg-green-100 flex items-center justify-center rounded-full shadow">
              <FaOilCan className="text-green-400 text-4xl" />
            </div>
          </div>

          <div className="flex gap-8 justify-center">
            <div className="w-24 h-24 bg-purple-100 flex items-center justify-center rounded-full shadow">
              <FaToolbox className="text-purple-400 text-4xl" />
            </div>
            <div className="w-24 h-24 bg-blue-100 flex items-center justify-center rounded-full shadow">
              <FaClipboardCheck className="text-blue-400 text-4xl" />
            </div>
          </div>

          <div className="flex gap-8 justify-center">
            <div className="w-24 h-24 bg-yellow-100 flex items-center justify-center rounded-full shadow">
              <FaBatteryHalf className="text-yellow-400 text-4xl" />
            </div>
            <div className="w-24 h-24 bg-pink-100 flex items-center justify-center rounded-full shadow">
              <FaCog className="text-pink-400 text-4xl" />
            </div>
          </div>

        </div>

        {/* PRICE BOX */}
        <div className="col-span-12 md:col-span-4 flex justify-center md:justify-start">
          <div className="bg-[#fcdacb] p-10 w-[280px] rounded-xl shadow-md translate-y-5">
            <h2 className="text-4xl font-bold text-orange-600">$25</h2>
            <h3 className="text-2xl font-semibold text-gray-800 mt-2">
              Engine Repair
            </h3>
            <p className="text-gray-600 mt-3">Full Services</p>
          </div>
        </div>

        {/* CAR IMAGE */}
        <div className="col-span-12 md:col-span-5 flex justify-center md:justify-end relative w-full">
          <img
            src={carImg}
            alt="Car"
            className="w-[3000px] max-w-none object-contain"
          />
        </div>

        {/* RED DOT */}
        <div className="absolute top-[120px] left-[40px]">
          <span className="relative flex h-8 w-8">
            <span className="animate-ping absolute h-full w-full rounded-full bg-red-400 opacity-60"></span>
            <span className="relative h-8 w-8 bg-red-500 rounded-full border-4 border-white"></span>
          </span>
        </div>

      </div>
    </section>
  );
};

export default HSPricing;
