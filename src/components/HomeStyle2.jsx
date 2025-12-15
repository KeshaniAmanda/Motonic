import React, { useEffect, useState } from "react";

// IMAGES
import heroImg from "../assets/images/wheel.jpg";
import aboutImg from "../assets/images/man.jpg";

// TESTIMONIAL IMAGES
import t1 from "../assets/images/jimmy.jpg";
import t2 from "../assets/images/jimmy2.jpg";
import t3 from "../assets/images/jimmy3.jpg";

// ICONS
import {
  FaCarCrash,
  FaTools,
  FaCarBattery,
  FaCogs,
  FaCar,
  FaUserTie,
  FaUsers,
} from "react-icons/fa";
import { GiFlatTire } from "react-icons/gi";

/* --------------------- TOP SERVICES --------------------- */
const topServices = [
  {
    title: "Engine Repair",
    desc: "There are many variations of passages of Lorem Ipsum available,but the majority have",
    color: "bg-orange-500",
  },
  {
    title: "Tires Replacement",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have",
    color: "bg-green-500",
  },
  {
    title: "Transmission",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have",
    color: "bg-purple-500",
  },
];

/* ---------------- SVG Gear Icon ---------------- */
const GearIcon = () => (
  <svg
    width="30"
    height="30"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#ffffff"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a0.5 0.5 0 0 1-.35.85h-2.1a0.5 0.5 0 0 0-.46.3l-.4 1.2a0.5 0.5 0 0 1-.48.34h-1.8a0.5 0.5 0 0 1-.48-.34l-.4-1.2a0.5 0.5 0 0 0-.46-.3H8.1a0.5 0.5 0 0 0-.46.3l-.4 1.2A0.5 0.5 0 0 1 6.7 20H4.9a0.5 0.5 0 0 1-.35-.85l.06-.06A1.65 1.65 0 0 0 4.9 17.7l-1.2-.4a0.5 0.5 0 0 1-.34-.48V14.2c0-.2.12-.38.3-.46l1.2-.4c.1-.04.2-.12.26-.22.1-.17.14-.36.1-.55L4.6 10.5a0.5 0.5 0 0 1 .35-.85h2.1c.2 0 .38-.12.46-.3l.4-1.2A0.5 0.5 0 0 1 9.6 6h1.8c.2 0 .38.12.46.3l.4 1.2c.07.18.22.32.41.38l1.2.4c.19.06.36.17.49.33.07.08.15.15.26.2l1.2.4c.19.06.32.2.39.38l.4 1.2c.08.18.26.3.46.3h2.1a0.5 0.5 0 0 1 .35.85l-1.2.4c-.12.34-.06.73.18 1.02z" />
  </svg>
);

/* ------------------- OUR SERVICES GRID ------------------- */
const services2 = [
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

/* ------------------- STATS ------------------- */
const stats = [
  { value: "300+", title: "Expert Technicians", icon: <FaUserTie />, bg: "bg-blue-100" },
  { value: "1,026", title: "Satisfied Clients", icon: <FaUsers />, bg: "bg-orange-100" },
  { value: "25+", title: "Years Experience", icon: <FaTools />, bg: "bg-purple-100" },
  { value: "3,215", title: "Completed Projects", icon: <FaCar />, bg: "bg-red-100" },
];

/* ------------------- TESTIMONIAL DATA ------------------- */
const testimonials = [
  { text: "If you are going to use a passage of Lorem Ipsum...", name: "Jimmy Alex", role: "CEO of Northy", image: t1 },
  { text: "If you are going to use a passage of Lorem Ipsum...", name: "Jimmy Alex", role: "CEO of Northy", image: t2 },
  { text: "If you are going to use a passage of Lorem Ipsum...", name: "Jimmy Alex", role: "CEO of Northy", image: t3 },
];

/* --------------------------------------------------------
      MAIN PAGE
--------------------------------------------------------- */
const HomeStyle2 = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative w-full bg-white overflow-hidden py-28">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-16">
          <div>
            <h1 className="text-5xl font-semibold text-gray-800 leading-tight">
              Best Car Repairing <br /> Services
            </h1>

            <p className="text-gray-600 mt-6 text-lg max-w-md">
              There are many variations of passages of Lorem Ipsum available.
            </p>

            <button className="mt-8 px-8 py-3 bg-orange-500 text-white rounded-full shadow-lg hover:bg-orange-600 transition font-medium">
              Learn More
            </button>
          </div>

          <div className="relative flex justify-center">
            <div className="rounded-full overflow-hidden w-[480px] h-[480px] shadow-xl">
              <img src={heroImg} alt="Car" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* TOP SERVICES */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {topServices.map((item, index) => (
            <div key={index} className="bg-white p-10 rounded-xl shadow-md text-center">
              <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center ${item.color}`}>
                <GearIcon />
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="relative w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img src={aboutImg} alt="About" className="w-80 h-80 md:w-[380px] md:h-[380px] object-cover rounded-full shadow-xl" />
          </div>

          <div>
            <p className="text-orange-500 font-semibold mb-2">About Our Company</p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">How We Can Help You</h2>
            <p className="text-gray-600 mb-6">There are many variations of passages of Lorem Ipsum available.</p>
            <button className="px-6 py-3 bg-orange-600 text-white rounded-full">Learn More</button>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <section className="w-full py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold mb-2">What We Do</p>
            <h2 className="text-4xl font-bold text-gray-900">Our Services</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {services2.map((service, index) => (
              <div key={index} className="bg-white p-10 rounded-2xl shadow text-center hover:shadow-xl transition">
                <div className={`w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full ${service.bg}`}>
                  <div className={`text-3xl ${service.color}`}>{service.icon}</div>
                </div>

                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">There are many variations of passages of Lorem Ipsum available.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">
          {stats.map((item, index) => (
            <div key={index} className={`rounded-full w-64 h-64 mx-auto flex flex-col items-center justify-center ${item.bg}`}>
              <div className="text-4xl text-gray-700 mb-3">{item.icon}</div>
              <h3 className="text-4xl font-bold text-gray-900">{item.value}</h3>
              <div className="w-10 h-1 bg-orange-500 my-3"></div>
              <p className="font-semibold text-gray-700">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="w-full py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <div className="text-orange-500 text-6xl mb-8">“</div>

          <p key={activeIndex} className="text-gray-600 text-lg leading-8 mb-10 transition-opacity duration-500">
            {testimonials[activeIndex].text}
          </p>

          <div className="flex justify-center mb-4">
            <img
              src={testimonials[activeIndex].image}
              alt="testimonial"
              className="w-24 h-24 rounded-full object-cover shadow transition-all duration-500"
            />
          </div>

          <h3 className="text-xl font-bold text-gray-900">
            {testimonials[activeIndex].name}
          </h3>

          <p className="text-orange-500 font-medium mt-1">
            {testimonials[activeIndex].role}
          </p>

          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "bg-gray-700 scale-125" : "bg-gray-300"
                }`}
              ></button>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default HomeStyle2;
