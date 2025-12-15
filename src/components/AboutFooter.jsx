import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram, FaGooglePlusG } from "react-icons/fa";

import f1 from "../assets/images/footer-post1.jpg";
import f2 from "../assets/images/footer-post2.jpg";
import logo from "../assets/images/motonic-logo.png"; // Logo Import

const Footer = () => {
  return (
    <footer className="bg-pink-50 text-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          {/* Column 1: Logo & About */}
          <div>
            <img 
              src={logo} 
              alt="Motonic Logo" 
              className="h-10 mb-4"
            />

            <p className="text-gray-600 mb-6">
              Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever.
            </p>
            
            <div className="flex space-x-4 text-gray-600">
              <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
              <FaTwitter className="hover:text-orange-500 cursor-pointer" />
              <FaInstagram className="hover:text-orange-500 cursor-pointer" />
              <FaGooglePlusG className="hover:text-orange-500 cursor-pointer" />
            </div>
          </div>

          {/* Column 2: Recent Posts */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-orange-500">
              Recent Post
            </h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <img src={f1} className="w-16 h-16 object-cover" alt="post" />
                <div>
                  <p className="font-medium text-gray-800">Most Important Issue For your car.</p>
                  <p className="text-orange-500 text-sm">18 Feb 2019</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <img src={f2} className="w-16 h-16 object-cover" alt="post" />
                <div>
                  <p className="font-medium text-gray-800">Most Important Issue For your car.</p>
                  <p className="text-orange-500 text-sm">18 Feb 2019</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Address */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-orange-500">
              Address
            </h3>

            <p className="font-medium text-gray-800">Head Office Address</p>
            <p className="text-gray-600 mb-4">121 King Street, Melbourne West, Australia</p>

            <p className="text-orange-500">
              <span className="text-gray-800 font-medium">Phone:</span> 888 123-4587
            </p>
            <p className="text-orange-500">
              <span className="text-gray-800 font-medium">Email:</span> info@example.com
            </p>
          </div>

          {/* Column 4: Services */}
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-orange-500">
              Services
            </h3>

            <ul className="space-y-2">
              {['Engine Repair', 'Tire Replacement', 'Transmission', 'Diagnostic', 'Batteries', 'Break Repair'].map((service) => (
                <li key={service} className="flex items-center text-gray-600">
                  <span className="text-orange-500 mr-2">•</span>
                  {service}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-300 pt-8 text-center">
          <p className="text-gray-600">
            Privacy Policy | © 2019{" "}
            <span className="text-orange-500 font-semibold">Motonic</span>{" "}
            All rights reserved
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
