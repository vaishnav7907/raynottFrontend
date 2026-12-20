
import React from "react";
import { NavLink } from "react-router-dom";
import { FaGraduationCap } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

const PagesNavbar = () => {
  const navbarpages = [
    {
      name: "Home",
      path: "/home",
    },
    {
      name: "About Us",
      path: "/home/aboutUs",
    },
    {
      name: "Admissions",
      path: "/home/admission",
    },
  ];

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="flex items-center justify-between h-20 lg:h-24">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-[#102B46] flex items-center justify-center">
              <FaGraduationCap className="text-[#D6B56D] text-2xl lg:text-3xl" />
            </div>

            <div>
              <h1 className="text-[#102B46] font-bold text-xl lg:text-2xl tracking-wide">
                ROYNOT
              </h1>
              <p className="text-gray-500 text-[9px] lg:text-[10px] tracking-[0.25em] uppercase">
                International School
              </p>
            </div>
          </div>

          
          <nav className="hidden md:flex items-center gap-8 lg:gap-12">
            {navbarpages.map((pages) => (
              <NavLink
                key={pages.path}
                to={pages.path}
                end={pages.path === "/home"}
                className={({ isActive }) =>
                  `relative py-2 text-xs lg:text-sm font-semibold tracking-wider uppercase transition-colors duration-300
                  ${
                    isActive
                      ? "text-[#B18B43]"
                      : "text-[#102B46] hover:text-[#B18B43]"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {pages.name}

                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-[#B18B43] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          
          <NavLink
            to="/home/admission"
            className="hidden md:flex items-center gap-2 bg-[#102B46] text-white px-5 lg:px-7 py-3 text-xs lg:text-sm font-semibold tracking-wide hover:bg-[#B18B43] transition-all duration-300"
          >
            APPLY NOW
            <FiArrowUpRight className="text-lg" />
          </NavLink>

        </div>
      </div>
    </header>
  );
};

export default PagesNavbar;
