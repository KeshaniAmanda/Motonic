import React from "react";
import heroImg from "../assets/images/wheel.jpg";

const HomeStyle2 = () => {
  return (
    <section className="relative w-full bg-white overflow-hidden py-28">

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center gap-16">

        {/* Left Section */}
        <div>
          <h1 className="text-5xl font-semibold text-gray-800 leading-tight">
            Best Car Repairing <br /> Services
          </h1>

          <p className="text-gray-600 mt-6 text-lg leading-relaxed max-w-md">
            There are many variations of passages of Lorem Ipsum available,
            but the majority have suffered.
          </p>

          <button className="mt-8 px-8 py-3 bg-orange-500 text-white rounded-full shadow-lg hover:bg-orange-600 transition font-medium">
            Learn More
          </button>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-center">
          <div className="rounded-full overflow-hidden w-[480px] h-[480px] shadow-xl">
            <img
              src={heroImg}
              alt="Car Service"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>

      {/* Floating Circles */}
      <span className="absolute top-32 left-[52%] w-7 h-7 bg-green-100 rounded-full"></span>
      <span className="absolute top-60 left-[60%] w-10 h-10 bg-purple-100 rounded-full"></span>
      <span className="absolute bottom-28 right-[10%] w-20 h-20 bg-yellow-100 rounded-full"></span>
      <span className="absolute bottom-10 left-[42%] w-16 h-16 bg-green-200 rounded-full"></span>
      <span className="absolute top-10 right-[14%] w-48 h-48 bg-amber-50 rounded-full"></span>

    </section>
  );
};

export default HomeStyle2;
