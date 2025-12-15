import React from "react";

/* ========= ICONS ========= */
import { FaFacebookF, FaTwitter, FaGooglePlusG } from "react-icons/fa";

/* ========= IMAGES ========= */
import team1 from "../assets/images/team1.jpg";
import team2 from "../assets/images/team2.jpg";
import team3 from "../assets/images/team3.jpg";
import team4 from "../assets/images/team4.jpg";

import b1 from "../assets/images/blog1.jpg";
import b2 from "../assets/images/blog2.jpg";
import b3 from "../assets/images/blog3.jpg";
import author from "../assets/images/author1.jpg";

import appointmentCar from "../assets/images/appointment-car.png";

import c1 from "../assets/images/client1.png";
import c2 from "../assets/images/client2.png";
import c3 from "../assets/images/client3.png";
import c4 from "../assets/images/client4.png";

/* ========= TEAM DATA ========= */
const teamMembers = [
  { name: "Riccardo Cavallo", role: "Founder", image: team1 },
  { name: "Angelina Grey", role: "Manager", image: team2 },
  { name: "William Henry", role: "Engineer", image: team3 },
  { name: "Sophia Brown", role: "Designer", image: team4 },
];

/* ========= BLOG DATA ========= */
const blogPosts = [
  { title: "Important tips for your favorite car.", image: b1, author: "Lily Anne", authorImg: author, date: "October 12, 2018" },
  { title: "Important tips for your favorite car.", image: b2, author: "Lily Anne", authorImg: author, date: "October 12, 2018" },
  { title: "Important tips for your favorite car.", image: b3, author: "Lily Anne", authorImg: author, date: "October 12, 2018" },
];

/* ========= CLIENT LOGO DATA ========= */
const clients = [c1, c2, c3, c4];

export default function HomeStyle() {
  return (
    <>
      {/* ========================================================
                        TEAM SECTION
      ======================================================== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <p className="text-orange-500 font-medium mb-2">Meet Our Expertise</p>
          <h2 className="text-4xl font-bold mb-4">Our Awesome Team</h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto mb-14"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="rounded-xl overflow-hidden bg-orange-50">

                <div className="relative group overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-[340px] object-cover" />

                  <div className="absolute inset-0 bg-orange-500/90 opacity-0 
                                  group-hover:opacity-100 transition duration-500
                                  flex flex-col justify-center items-start px-6">

                    {/* Hover Social Icons */}
                    <div className="flex flex-col gap-3 mb-6">
                      <div className="bg-white p-3 rounded hover:bg-black hover:text-white transition"><FaFacebookF /></div>
                      <div className="bg-white p-3 rounded hover:bg-black hover:text-white transition"><FaTwitter /></div>
                      <div className="bg-white p-3 rounded hover:bg-black hover:text-white transition"><FaGooglePlusG /></div>
                    </div>

                    {/* Name */}
                    <div className="bg-white px-4 py-2">
                      <h3 className="font-semibold text-gray-800 text-sm">{member.name}</h3>
                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
                        BLOG SECTION
      ======================================================== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <p className="text-orange-500 font-medium mb-2">Our Blog</p>
          <h2 className="text-4xl font-bold mb-4">Latest News</h2>
          <div className="w-16 h-1 bg-orange-500 mx-auto mb-14"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {blogPosts.map((post, index) => (
              <div key={index} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">

                <img src={post.image} alt={post.title} className="w-full h-[220px] object-cover" />

                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-4 hover:text-orange-500 transition">
                    {post.title}
                  </h3>

                  <div className="flex items-center gap-3">
                    <img src={post.authorImg} alt={post.author} className="w-10 h-10 rounded-full object-cover" />
                    <p className="text-sm text-gray-500">
                      By <span className="text-orange-500">{post.author}</span> | {post.date}
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================
                     BOOK APPOINTMENT FORM
      ======================================================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          <div>
            <h2 className="text-4xl font-bold mb-10">Book An Appointment</h2>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <input type="text" placeholder="Your Name" className="border bg-gray-100 px-4 py-3 outline-none" />
              <input type="text" placeholder="Phone" className="border bg-gray-100 px-4 py-3 outline-none" />
              <input type="email" placeholder="Email" className="border bg-gray-100 px-4 py-3 outline-none" />

              <select className="border bg-gray-100 px-4 py-3 outline-none text-gray-600">
                <option>Tires Replacement</option>
                <option>Engine Repair</option>
                <option>Car Wash</option>
                <option>Oil Change</option>
              </select>

              <textarea placeholder="Description..." rows="5"
                className="border bg-gray-100 px-4 py-3 outline-none md:col-span-2"></textarea>

              <div className="md:col-span-2">
                <button type="submit"
                  className="bg-orange-500 text-white px-8 py-3 font-semibold hover:bg-orange-600 transition">
                  Send Message
                </button>
              </div>

            </form>
          </div>

          <div className="flex justify-center">
            <img src={appointmentCar} alt="Appointment" className="max-w-full" />
          </div>

        </div>
      </section>

      {/* ========================================================
                        CLIENT LOGOS
      ======================================================== */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-center justify-center">
            {clients.map((logo, index) => (
              <div key={index} className="flex items-center justify-center opacity-60 hover:opacity-100 transition">
                <img src={logo} alt="client" className="h-16 md:h-20 lg:h-24 w-auto object-contain" />
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
