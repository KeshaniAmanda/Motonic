import React from "react";
import breadcrumb from "../assets/images/breadcrumb.jpg";
import contactImg from "../assets/images/contact-img.png"; // cartoon/contact image

const Contact = () => {
  return (
    <div className="w-full bg-white">

      {/* 🔶 TOP BANNER */}
      <div
        className="relative w-full h-72 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${breadcrumb})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-white">
          <h1 className="text-4xl font-bold">Contact Us</h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-gray-200">Home</span>
            <span>/</span>
            <span className="text-orange-500 font-semibold">Contact</span>
          </div>
        </div>
      </div>

      {/* 🔶 CONTACT FORM SECTION */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* LEFT IMAGE */}
        <div className="flex items-center justify-center">
          <img
            src={contactImg}
            alt="Contact Illustration"
            className="w-full max-w-md"
          />
        </div>

        {/* RIGHT FORM */}
        <div>
          <h2 className="text-3xl font-semibold text-gray-800">Get In Touch</h2>
          <div className="w-20 h-1 bg-orange-500 mt-2 mb-8"></div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="p-4 bg-gray-100 border border-gray-300 rounded-lg w-full"
              />
              <input
                type="text"
                placeholder="Phone"
                className="p-4 bg-gray-100 border border-gray-300 rounded-lg w-full"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="email"
                placeholder="Email"
                className="p-4 bg-gray-100 border border-gray-300 rounded-lg w-full"
              />
              <input
                type="text"
                placeholder="Subject"
                className="p-4 bg-gray-100 border border-gray-300 rounded-lg w-full"
              />
            </div>

            <textarea
              rows="5"
              placeholder="Message"
              className="w-full p-4 bg-gray-100 border border-gray-300 rounded-lg"
            />

            <button className="bg-orange-500 text-white px-8 py-3 rounded-full hover:bg-orange-600 transition">
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* 🔶 CONTACT DETAILS (3 CARDS) */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* CALL */}
          <div className="bg-white p-8 border border-gray-200 rounded-xl shadow-sm flex flex-col items-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <i className="fa fa-phone text-orange-500 text-2xl"></i>
            </div>
            <h3 className="text-xl font-semibold mt-4">Call Us Now</h3>
            <p className="text-gray-600 mt-2">+94 71 234 5678</p>
          </div>

          {/* MAIL */}
          <div className="bg-white p-8 border border-gray-200 rounded-xl shadow-sm flex flex-col items-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <i className="fa fa-envelope text-orange-500 text-2xl"></i>
            </div>
            <h3 className="text-xl font-semibold mt-4">Mail Us Today</h3>
            <p className="text-gray-600 mt-2">support@example.com</p>
          </div>

          {/* LOCATION */}
          <div className="bg-white p-8 border border-gray-200 rounded-xl shadow-sm flex flex-col items-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <i className="fa fa-map-marker text-orange-500 text-2xl"></i>
            </div>
            <h3 className="text-xl font-semibold mt-4">Our Location</h3>
            <p className="text-gray-600 mt-2">Colombo, Sri Lanka</p>
          </div>
        </div>
      </div>

     {/* 🔶 GOOGLE MAP — WIDER NEW YORK MAP */}
<div className="w-full flex justify-center py-16 px-2">
  <iframe
    title="map"
    className="w-full max-w-6xl   /* ⬅ bigger width */
               h-96 sm:h-[420px] md:h-[450px] lg:h-[500px]  /* ⬅ bigger height */
               rounded-xl shadow-lg border-none"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193571.4386370201!2d-74.118086!3d40.705825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2508e4df93343%3A0xb6b41e49b2fcac9e!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1700000000000"
    allowFullScreen=""
    loading="lazy"
  ></iframe>
</div>




      </div>
    
  );
};

export default Contact;
