// =======================
// 🔹 IMPORTS
// =======================
import breadcrumb from "../assets/images/breadcrumb.jpg";
import aboutImg from "../assets/images/about-pic.png";

import {
  FaUserTie,
  FaUsers,
  FaTools,
  FaCar,
  FaCarCrash,
  FaCarBattery,
  FaCogs,
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
} from "react-icons/fa";

import { GiFlatTire } from "react-icons/gi";

import img1 from "../assets/images/team1.jpg";
import img2 from "../assets/images/team2.jpg";
import img3 from "../assets/images/team3.jpg";
import img4 from "../assets/images/team4.jpg";


// =======================
// 🔹 STATS DATA
// =======================
const stats = [
  {
    value: "300+",
    title: "Expert Technicians",
    icon: <FaUserTie />,
    bg: "bg-blue-100",
  },
  {
    value: "1,026",
    title: "Satisfied Client",
    icon: <FaUsers />,
    bg: "bg-orange-100",
  },
  {
    value: "25+",
    title: "Years Experience",
    icon: <FaTools />,
    bg: "bg-purple-100",
  },
  {
    value: "3,215",
    title: "Complete Project",
    icon: <FaCar />,
    bg: "bg-red-100",
  },
];

// =======================
// 🔹 SERVICES DATA
// =======================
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

// =======================
// 🔹 TEAM DATA
// =======================
const teamMembers = [
  { name: "Riccardo Cavallo", role: "Founder", image: img1 },
  { name: "Angelina Grey", role: "Manager", image: img2 },
  { name: "William Henry", role: "Engineer", image: img3 },
  { name: "Sophia Brown", role: "Designer", image: img4 },
];


// =======================
// 🔹 SERVICES COMPONENT
// =======================
const OurServices = () => {
  return (
    <section className="w-full py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-orange-500 font-semibold mb-2">What We Do</p>
          <h2 className="text-4xl font-bold text-gray-900">Our Services</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-2xl shadow text-center hover:shadow-xl transition"
            >
              <div className={`w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full ${service.bg}`}>
                <div className={`text-3xl ${service.color}`}>{service.icon}</div>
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


// =======================
// 🔹 TEAM COMPONENT
// =======================
const Team = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">

        <p className="text-orange-500 font-medium mb-2">Meet Our Expertise</p>

        <h2 className="text-4xl font-bold mb-4">Our Awesome Team</h2>

        <div className="w-16 h-1 bg-orange-500 mx-auto mb-14"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="rounded-xl overflow-hidden bg-orange-50">

              <div className="relative group overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[340px] object-cover"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-orange-500/90 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center items-start px-6">
                  
                  {/* ICONS */}
                  <div className="flex flex-col gap-3 mb-6">
                    <div className="bg-white p-3 rounded hover:bg-black hover:text-white transition">
                      <FaFacebookF />
                    </div>
                    <div className="bg-white p-3 rounded hover:bg-black hover:text-white transition">
                      <FaTwitter />
                    </div>
                    <div className="bg-white p-3 rounded hover:bg-black hover:text-white transition">
                      <FaGooglePlusG />
                    </div>
                  </div>

                  {/* NAME */}
                  <div className="bg-white px-4 py-2">
                    <h3 className="font-semibold text-gray-800 text-sm">
                      {member.name}
                    </h3>
                  </div>

                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};


// =======================
// 🔹 MAIN ABOUT PAGE COMPONENT
// =======================
const AboutSection = () => {
  return (
    <div className="w-full bg-white">

      {/* TOP BANNER */}
      <div
        className="relative w-full h-72 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${breadcrumb})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white">
          <h1 className="text-4xl font-bold">About Us</h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-gray-200">Home</span>
            <span>/</span>
            <span className="text-orange-500 font-semibold">About Us</span>
          </div>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div className="flex justify-center">
            <img src={aboutImg} alt="About Car" className="w-full max-w-md" />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-snug">
              Over 25 Years Of Experience & <br /> Reputation
            </h2>

            <div className="w-16 h-1 bg-orange-500 mt-4 mb-6"></div>

            <p className="text-gray-600 leading-7 mb-4">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form.
            </p>

            <p className="text-gray-600 leading-7">
              If you are going to use a passage of Lorem Ipsum, ensure there is
              no embarrassing hidden text.
            </p>
          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`rounded-full w-64 h-64 mx-auto flex flex-col items-center justify-center ${item.bg}`}
            >
              <div className="text-4xl text-gray-700 mb-3">{item.icon}</div>
              <h3 className="text-4xl font-bold text-gray-900">{item.value}</h3>
              <div className="w-10 h-1 bg-orange-500 my-3"></div>
              <p className="font-semibold text-gray-700">{item.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <OurServices />

      {/* TEAM */}
      <Team />

    </div>
  );
};

export default AboutSection;
