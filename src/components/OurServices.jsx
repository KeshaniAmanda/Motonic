import React, { useEffect, useState } from "react";

/* ---------------- IMAGES ---------------- */
import breadcrumb from "../assets/images/breadcrumb.jpg";
import carImg from "../assets/images/car.png";
import t1 from "../assets/images/jimmy.jpg";
import t2 from "../assets/images/jimmy2.jpg";
import t3 from "../assets/images/jimmy3.jpg";

/* ---------------- ICONS ---------------- */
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

/* ---------------- SERVICE DATA ---------------- */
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

/* ---------------- TESTIMONIAL DATA ---------------- */
const testimonials = [
  {
    text: "If you are going to use a passage of Lorem Ipsum...",
    name: "Jimmy Alex",
    role: "SEO of Northy",
    image: t1,
  },
  {
    text: "If you are going to use a passage of Lorem Ipsum...",
    name: "Jimmy Alex",
    role: "SEO of Northy",
    image: t2,
  },
  {
    text: "If you are going to use a passage of Lorem Ipsum...",
    name: "Jimmy Alex",
    role: "SEO of Northy",
    image: t3,
  },
];

const ServicesPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  /* Auto Slider */
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* ============================================================
          🔶 TOP BANNER
      ============================================================ */}
      <div
        className="relative w-full h-72 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${breadcrumb})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-white">
          <h1 className="text-4xl font-bold">Our Services</h1>
          <div className="flex gap-2 mt-2">
            <span>Home</span>
            <span>/</span>
            <span className="text-orange-500 font-semibold">Services</span>
          </div>
        </div>
      </div>

      {/* ============================================================
          🔧 SERVICE CARDS
      ============================================================ */}
      <section className="w-full py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold mb-2">What We Do</p>
            <h2 className="text-4xl font-bold">Our Services</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-10 rounded-2xl shadow hover:shadow-xl transition text-center"
              >
                <div
                  className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${service.bg}`}
                >
                  <div className={`text-3xl ${service.color}`}>
                    {service.icon}
                  </div>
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

      {/* ============================================================
          💰 PRICING SECTION
      ============================================================ */}
      <section className="w-full bg-[#fafafa] py-20">
        <div className="text-center mb-14">
          <h3 className="text-orange-500 font-semibold text-lg">
            Best Pricing Plan
          </h3>
          <h1 className="text-4xl font-bold text-gray-800 mt-2">
            Services Packages
          </h1>
          <div className="w-20 h-1 bg-orange-500 mx-auto mt-3 rounded-full"></div>
        </div>

        {/* Icons Row */}
        <div className="flex justify-center gap-14 mb-16">
          <div className="w-24 h-24 bg-orange-100 flex items-center justify-center rounded-full">
            <FaCarCrash className="text-orange-400 text-4xl" />
          </div>
          <div className="w-24 h-24 bg-green-100 flex items-center justify-center rounded-full">
            <FaOilCan className="text-green-400 text-4xl" />
          </div>
          <div className="w-24 h-24 bg-purple-100 flex items-center justify-center rounded-full">
            <FaToolbox className="text-purple-400 text-4xl" />
          </div>
          <div className="w-24 h-24 bg-yellow-100 flex items-center justify-center rounded-full">
            <FaClipboardCheck className="text-yellow-400 text-4xl" />
          </div>
          <div className="w-24 h-24 bg-pink-100 flex items-center justify-center rounded-full">
            <FaCog className="text-pink-400 text-4xl" />
          </div>
        </div>

        {/* Pricing Content */}
        <div className="container mx-auto flex items-center justify-center gap-16">
          <div className="bg-orange-100 p-10 rounded-xl shadow-md w-65">
            <h2 className="text-4xl font-bold text-orange-600">$25</h2>
            <h3 className="text-2xl font-semibold mt-3">Engine Repair</h3>
            <p className="text-gray-600 mt-4">
              There are many variations of passages available.
            </p>
          </div>

          {/* Car Image */}
          <div className="relative">
            <img src={carImg} alt="Car" className="w-[850px]" />

            {/* Pulse Dot */}
            <div className="absolute top-[90px] left-[180px]">
              <span className="relative flex h-6 w-6">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-6 w-6 bg-red-600"></span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ⭐ TESTIMONIALS
      ============================================================ */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="text-orange-500 text-6xl mb-8">“</div>

          <p className="text-gray-600 text-lg mb-10">
            {testimonials[activeIndex].text}
          </p>

          <img
            src={testimonials[activeIndex].image}
            className="w-24 h-24 rounded-full mx-auto shadow mb-4"
          />

          <h3 className="text-xl font-bold">
            {testimonials[activeIndex].name}
          </h3>
          <p className="text-orange-500">{testimonials[activeIndex].role}</p>

          <div className="flex justify-center gap-3 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  activeIndex === index
                    ? "bg-gray-700 scale-125"
                    : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
