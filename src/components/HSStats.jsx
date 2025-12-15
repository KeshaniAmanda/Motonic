import React from "react";

const AchievementsSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

        {/* ==== LEFT TEXT ==== */}
        <div>
          <h2  className="text-4xl font-extrabold text-[#1b2440] leading-snug mb-6">
            — Here’s Our Achivement.
          </h2>

          <h3 className="text-4xl font-extrabold text-[#1b2440] leading-snug mb-6">
            Lets Check it Out
          </h3>

          <p className="text-gray-600 leading-relaxed text-lg">
            There are many variations of passages of Lorem Ipsum available,
            but the majority have suffered alteration in some form, by injected
            humour, or randomised words which don't look even slightly believable.
          </p>
        </div>

        {/* ==== RIGHT BUBBLES ==== */}
        <div className="relative flex items-center justify-center min-h-[450px]">

          {/* Blue bubble */}
          <div className="absolute -top-20 right-6 w-64 h-64 rounded-full backdrop-blur bg-blue-300/80 
          flex flex-col items-center justify-center text-white shadow-xl">
            <span className="text-3xl font-extrabold">300+</span>
            <span className="text-sm font-normal mt-1 opacity-90">Expert Technicians</span>
          </div>

          {/* Purple bubble */}
          <div className="absolute top-24 -left-6 w-72 h-72 rounded-full backdrop-blur bg-purple-300/80
          flex flex-col items-center justify-center text-white shadow-xl">
            <span className="text-3xl font-extrabold">25+</span>
            <span className="text-sm font-normal mt-1 opacity-90">Years Experience</span>
          </div>

          {/* Yellow bubble */}
          <div className="absolute top-20 right-0 w-72 h-72 rounded-full backdrop-blur bg-yellow-300/80 
          flex flex-col items-center justify-center text-white shadow-xl">
            <span className="text-3xl font-extrabold">1,026</span>
            <span className="text-sm font-normal mt-1 opacity-90">Satisfied Client</span>
          </div>

          {/* Orange bubble */}
          <div className="absolute bottom-0 left-20 w-72 h-72 rounded-full backdrop-blur bg-orange-300/75 
          flex flex-col items-center justify-center text-white shadow-xl">
            <span className="text-3xl font-extrabold">3,215</span>
            <span className="text-sm font-normal mt-1 opacity-90">Complete Project</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
