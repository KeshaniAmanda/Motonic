import React from "react";

// Icons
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



/* ---------------- SERVICE CARD DATA ---------------- */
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

const ServicesPage = () => {
  return (
    <div className="w-full">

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


        
    

    </div>
  );
};

export default ServicesPage;
