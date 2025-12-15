import {
  FaCarCrash,
  FaTools,
  FaCarBattery,
  FaOilCan,
  FaCogs,
  FaCar,
} from "react-icons/fa";

import { GiFlatTire } from "react-icons/gi";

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

  // ✅ Transmission = car + gear overlay icon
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

const OurServices = () => {
  return (
    <section className="w-full py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-14">
          <p className="text-orange-500 font-semibold mb-2">What We Do</p>
          <h2 className="text-4xl font-bold text-gray-900">Our Services</h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-2xl shadow text-center hover:shadow-xl transition"
            >
              {/* ICON */}
              <div
                className={`w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full ${service.bg}`}
              >
                <div className={`text-3xl ${service.color}`}>
                  {service.icon}
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{service.title}</h3>

              <p className="text-gray-600">
                There are many variations of passages of Lorem Ipsum available,
                but the majority have.
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default OurServices;
