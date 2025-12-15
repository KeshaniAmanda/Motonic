import React from "react";
import heroImg from "../assets/images/car1.png";        
import helpImg from "../assets/images/hs3car.png";         

export default function HomeStyle3() {
  return (
    <>
      {/* ===================== SECTION 1 ===================== */}
      <section className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-snug text-gray-900 mb-6">
              We Ensure Your Safe & <br /> Happy Journey
            </h1>

            <p className="text-gray-500 text-lg mb-8 max-w-md">
              There are many variations of passages of Lorem Ipsum available, 
              but the majority have suffered.
            </p>

            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold px-8 py-3 rounded-full shadow hover:opacity-90 transition">
              Learn More
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <img 
              src={heroImg} 
              alt="Journey Illustration" 
              className="w-full max-w-lg md:max-w-xl"
            />
          </div>

        </div>
      </section>


      {/* ===================== SECTION 2 ===================== */}
      <section className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* LEFT IMAGE */}
          <div className="flex justify-center">
            <img 
              src={helpImg}
              alt="Help Illustration"
              className="w-full max-w-lg md:max-w-xl"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <p className="text-orange-500 font-medium mb-2">
              About Our Company
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How We Can Help You
            </h2>

            {/* Orange underline */}
            <div className="w-20 h-1 bg-orange-500 mb-6"></div>

            <p className="text-gray-500 leading-relaxed mb-8">
              There are many variations of passages of Lorem Ipsum available, 
              but the majority have suffered alteration in some form, by injected 
              humour, or randomised words which don't look even slightly believable. 
              If you are going to use a passage of Lorem Ipsum, you need to be sure 
              there isn't anything embarrassing hidden in the middle of text.
            </p>

            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold px-8 py-3 rounded-full shadow hover:opacity-90 transition">
              Learn More
            </button>
          </div>

        </div>
      </section>
    </>
  );
}
