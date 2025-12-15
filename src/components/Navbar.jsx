import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import logo from "../assets/images/motonic-logo.png";


const Navbar = () => {
  const location = useLocation();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);

  // ⭐ Missing States FIXED
  const [activeSubItem, setActiveSubItem] = useState("");

  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");

  const isActive = (path) => location.pathname === path;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log("Search:", searchText);
    setShowSearch(false);
    setSearchText("");
  };

  // ⭐ Missing function FIXED
  const handleSubItemClick = (item) => {
    setActiveSubItem(item);
  };

  return (
    <nav className="bg-white shadow-lg py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center">

          {/* LOGO */}
      <Link to="/">
       <img
         src={logo}
        alt="Motonic Logo"
        className="h-14 w-auto"
       />
      </Link>


          {/* MENU */}
          <div className="hidden md:flex space-x-8 relative">

            {/* HOME */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("home")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`font-medium ${
                  ["/home-style-1", "/home-style-2", "/home-style-3"].includes(location.pathname)
                    ? "text-orange-500"
                    : "text-gray-700 hover:text-orange-500"
                }`}
              >
                Home
              </button>

              {activeDropdown === "home" && (
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg py-2 w-48 z-20 border">

                  <Link
                    to="/home-style-1"
                    className={`block px-4 py-2 text-sm ${
                      isActive("/home-style-1") ? "bg-orange-500 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    Home Style 1
                  </Link>

                  <Link
                    to="/home-style-2"
                    className={`block px-4 py-2 text-sm ${
                      isActive("/home-style-2") ? "bg-orange-500 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    Home Style 2
                  </Link>

                  <Link
                    to="/home-style-3"
                    className={`block px-4 py-2 text-sm ${
                      isActive("/home-style-3") ? "bg-orange-500 text-white" : "hover:bg-gray-100"
                    }`}
                  >
                    Home Style 3
                  </Link>

                  {/* Third Level */}
                  <div
                    className="relative"
                    onMouseEnter={() => setActiveSubDropdown("thirdLevel")}
                    onMouseLeave={() => setActiveSubDropdown(null)}
                  >
                    <a
                      href="#"
                      className={`block px-4 py-2 text-sm flex justify-between items-center ${
                        activeSubItem.startsWith("third")
                          ? "bg-orange-500 text-white"
                          : "hover:bg-gray-100"
                      }`}
                    >
                      Third Level <span className="text-lg font-bold">›</span>
                    </a>

                    {/* Third Level Sub Menu */}
                    {activeSubDropdown === "thirdLevel" && (
                      <div className="absolute left-full top-0 bg-white shadow-lg rounded-lg py-2 w-48 z-20 border grid grid-cols-1">
                        <a
                          href="#"
                          className={`block px-4 py-2 text-sm ${
                            activeSubItem === "level3-1"
                              ? "bg-orange-500 text-white"
                              : "hover:bg-gray-100"
                          }`}
                          onClick={() => handleSubItemClick("level3-1")}
                        >
                          Level 3
                        </a>

                        <a
                          href="#"
                          className={`block px-4 py-2 text-sm ${
                            activeSubItem === "level3-2"
                              ? "bg-orange-500 text-white"
                              : "hover:bg-gray-100"
                          }`}
                          onClick={() => handleSubItemClick("level3-2")}
                        >
                          Level 3
                        </a>

                        <a
                          href="#"
                          className={`block px-4 py-2 text-sm ${
                            activeSubItem === "level3-3"
                              ? "bg-orange-500 text-white"
                              : "hover:bg-gray-100"
                          }`}
                          onClick={() => handleSubItemClick("level3-3")}
                        >
                          Level 3
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* ABOUT */}
            <Link
              to="/about"
              className={`font-medium ${
                isActive("/about") ? "text-orange-500" : "text-gray-700 hover:text-orange-500"
              }`}
            >
              About
            </Link>

            {/* SERVICES */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("services")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`font-medium ${
                  ["/services", "/service-single"].includes(location.pathname)
                    ? "text-orange-500"
                    : "text-gray-700 hover:text-orange-500"
                }`}
              >
                Services
              </button>

              {activeDropdown === "services" && (
                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg py-2 border">
                  <Link
                    to="/services"
                    className={`block px-4 py-2 text-sm ${
                      isActive("/services")
                        ? "bg-orange-500 text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    Services
                  </Link>

                  <Link
                    to="/service-single"
                    className={`block px-4 py-2 text-sm ${
                      isActive("/service-single")
                        ? "bg-orange-500 text-white"
                        : "hover:bg-gray-100"
                    }`}
                  >
                    Service Single
                  </Link>
                </div>
              )}
            </div>

            {/* PAGES */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("pages")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`font-medium ${
                  ["/pricing", "/team", "/testimonials"].includes(location.pathname)
                    ? "text-orange-500"
                    : "text-gray-700 hover:text-orange-500"
                }`}
              >
                Pages
              </button>

              {activeDropdown === "pages" && (
                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg py-2 border">
                  <Link to="/pricing" className="block px-4 py-2 hover:bg-gray-100">
                    Pricing
                  </Link>
                  <Link to="/team" className="block px-4 py-2 hover:bg-gray-100">
                    Team
                  </Link>
                  <Link to="/testimonials" className="block px-4 py-2 hover:bg-gray-100">
                    Testimonials
                  </Link>
                  <Link to="/404" className="block px-4 py-2 hover:bg-gray-100">
                    404 Page
                  </Link>
                </div>
              )}
            </div>

            {/* BLOG */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown("blog")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`font-medium ${
                  ["/blog", "/blog-grid", "/blog-single"].includes(location.pathname)
                    ? "text-orange-500"
                    : "text-gray-700 hover:text-orange-500"
                }`}
              >
                Blog
              </button>

              {activeDropdown === "blog" && (
                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-lg py-2 border">
                  <Link to="/blog" className="block px-4 py-2 hover:bg-gray-100">
                    Blog
                  </Link>
                  <Link to="/blog-grid" className="block px-4 py-2 hover:bg-gray-100">
                    Blog Grid
                  </Link>
                  <Link to="/blog-single" className="block px-4 py-2 hover:bg-gray-100">
                    Blog Single
                  </Link>
                </div>
              )}
            </div>

            {/* CONTACT */}
            <Link
              to="/contact"
              className={`font-medium ${
                isActive("/contact")
                  ? "text-orange-500"
                  : "text-gray-700 hover:text-orange-500"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* SEARCH */}
          <div className="relative">
            <button
              className="text-gray-600 hover:text-orange-500"
              onClick={() => setShowSearch(!showSearch)}
            >
              <i className="fa fa-search text-xl"></i>
            </button>

            {showSearch && (
              <div className="absolute top-full right-0 mt-2 w-80 bg-black rounded-lg shadow-xl z-50">
                <form onSubmit={handleSearchSubmit} className="flex">
                  <input
                    type="text"
                    placeholder="Search here..."
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    className="flex-1 bg-gray-800 text-white px-4 py-3 rounded-l-lg"
                  />

                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-r-lg"
                  >
                    <i className="fa fa-search"></i>
                  </button>
                </form>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;