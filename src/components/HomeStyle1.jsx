import React from "react";

/* IMAGES */
import heroImg from "../assets/images/blue-car.jpeg";
import helpImg from "../assets/images/about-pic.png";
import carImg from "../assets/images/car.png";

/* ICONS */
import {
  FaCarCrash,
  FaTools,
  FaCarBattery,
  FaCogs,
  FaCar,
  FaToolbox,
  FaOilCan,
  FaClipboardCheck,
  FaCog,
} from "react-icons/fa";
import { GiFlatTire } from "react-icons/gi";

/* SERVICE CARD DATA */
const services = [
  {
    title: "Engine Repair",
    icon: <FaCogs />,
    bg: "bg-orange-100",
    color: "text-orange-500",
  },
  {
    title: "Tire Replacement",
    icon: <GiFlatTire />,
    bg: "bg-green-100",
    color: "text-green-500",
  },
  {
    title: "Transmission",
    icon: (
      <div className="relative w-8 h-8">
        <FaCar className="absolute inset-0 text-2xl" />
        <FaCogs className="absolute -right-2 -bottom-2 text-sm" />
      </div>
    ),
    bg: "bg-purple-100",
    color: "text-purple-500",
  },
  {
    title: "Diagnostic",
    icon: <FaTools />,
    bg: "bg-blue-100",
    color: "text-blue-500",
  },
  {
    title: "Batteries",
    icon: <FaCarBattery />,
    bg: "bg-yellow-100",
    color: "text-yellow-500",
  },
  {
    title: "Brakes",
    icon: <FaCarCrash />,
    bg: "bg-pink-100",
    color: "text-pink-500",
  },
];

const HomeStyle1 = () => {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="w-full bg-[#fff8f3]">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              We Ensure Your Safe & <br /> Happy Journey
            </h1>

            <p className="text-gray-600 mt-4">
              We stand behind every repair and service we provide.
              Our mission is to make sure you reach your destination safely.
            </p>

            <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition">
              Learn More
            </button>
          </div>

          <div className="flex justify-center">
            <img src={heroImg} alt="Hero Car" className="w-full max-w-lg" />
          </div>
        </div>
      </section>

      {/* ===== HOW WE HELP ===== */}
      <section className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img src={helpImg} alt="Help Section" className="w-full max-w-md" />
          </div>

          <div>
            <h3 className="text-orange-500 font-semibold text-lg">About Our Company</h3>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug mt-2">
              How We Can Help You
            </h2>

            <p className="text-gray-600 mt-4 leading-relaxed">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration.
            </p>

            <p className="text-gray-600 mt-4 leading-relaxed">
              All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks.
            </p>

            <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* ===== OUR SERVICES ===== */}
      <section className="w-full py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold mb-2">What We Do</p>
            <h2 className="text-4xl font-bold">Our Services</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-white p-10 rounded-2xl shadow hover:shadow-xl transition text-center"
              >
                <div
                  className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${service.bg}`}
                >
                  <div className={`text-3xl ${service.color}`}>{service.icon}</div>
                </div>

                <h3 className="text-xl font-bold mb-3">{service.title}</h3>

                <p className="text-gray-600">
                  There are many variations of passages of Lorem Ipsum available.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ACHIEVEMENTS ===== */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-[#1b2440] leading-snug mb-6">
              — Here’s Our Achievement.
            </h2>
            <h3 className="text-4xl font-extrabold text-[#1b2440] leading-snug mb-6">
              Lets Check it Out
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              There are many variations of passages of Lorem Ipsum available,
              but most have been altered in some form.
            </p>
          </div>

          <div className="relative flex items-center justify-center min-h-[450px]">
            <div className="absolute -top-20 right-6 w-64 h-64 rounded-full backdrop-blur bg-blue-300/80 flex flex-col items-center justify-center text-white shadow-xl">
              <span className="text-3xl font-extrabold">300+</span>
              <span className="text-sm mt-1 opacity-90">Expert Technicians</span>
            </div>

            <div className="absolute top-24 -left-6 w-72 h-72 rounded-full backdrop-blur bg-purple-300/80 flex flex-col items-center justify-center text-white shadow-xl">
              <span className="text-3xl font-extrabold">25+</span>
              <span className="text-sm mt-1 opacity-90">Years Experience</span>
            </div>

            <div className="absolute top-20 right-0 w-72 h-72 rounded-full backdrop-blur bg-yellow-300/80 flex flex-col items-center justify-center text-white shadow-xl">
              <span className="text-3xl font-extrabold">1,026</span>
              <span className="text-sm mt-1 opacity-90">Satisfied Client</span>
            </div>

            <div className="absolute bottom-0 left-20 w-72 h-72 rounded-full backdrop-blur bg-orange-300/75 flex flex-col items-center justify-center text-white shadow-xl">
              <span className="text-3xl font-extrabold">3,215</span>
              <span className="text-sm mt-1 opacity-90">Complete Project</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING SECTION ===== */}
      <section className="w-full bg-[#fafafa] py-20">
        {/* TITLE */}
        <div className="text-center mb-14">
          <h3 className="text-orange-500 font-semibold text-lg">Best Pricing Plan</h3>
          <h1 className="text-4xl font-bold text-gray-800 mt-2">Services Packages</h1>
          <div className="w-20 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* ICON ROW */}
        <div className="flex justify-center gap-14 mb-16">
          <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center shadow-sm">
            <FaCarCrash className="text-orange-400 text-4xl" />
          </div>

          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center shadow-sm">
            <FaOilCan className="text-green-400 text-4xl" />
          </div>

          <div className="w-24 h-24 rounded-full bg-purple-100 flex items-center justify-center shadow-sm">
            <FaToolbox className="text-purple-400 text-4xl" />
          </div>

          <div className="w-24 h-24 rounded-full bg-yellow-100 flex items-center justify-center shadow-sm">
            <FaClipboardCheck className="text-yellow-400 text-4xl" />
          </div>

          <div className="w-24 h-24 rounded-full bg-pink-100 flex items-center justify-center shadow-sm">
            <FaCog className="text-pink-400 text-4xl" />
          </div>
        </div>

        {/* CONTENT ROW */}
        <div className="container mx-auto flex items-center justify-center gap-16">
          {/* LEFT PRICE BOX */}
          <div className="bg-orange-100 p-10 rounded-xl shadow-md w-65">
            <h2 className="text-4xl font-bold text-orange-600">$25</h2>
            <h3 className="text-2xl font-semibold text-gray-800 mt-3">
              Engine Repair
            </h3>

            <p className="text-gray-600 mt-4">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered.
            </p>
          </div>

          {/* CAR IMAGE + PULSE */}
          <div className="relative">
            <img src={carImg} alt="Car" className="w-[850px] object-contain" />

            {/* Pulse animation */}
            <div className="absolute top-[90px] left-[180px]">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-red-600"></span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeStyle1;
