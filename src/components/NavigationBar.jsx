import React from "react";
import logoColor from "../assets/logo-color.png";

const NavigationBar = () => {
  return (
    <nav className="text-black sticky top-0 z-50 bg-white ">
      <div className="max-w-360 mx-auto flex items-center justify-between px-12 py-2">
        <div className="flex gap-2 items-center">
          <img
            className="h-10 w-10 md:h-12 md:w-12 "
            src={logoColor}
            alt="CareerSnap Logo"
          />
          <h1 className="text-xl md:text-2xl lg:text-xl xl:text-3xl font-bold text-primary">
            CareerSnap
          </h1>
        </div>
        {/* nav menu */}
        <div className="hidden md:block">
          <ul className="flex space-x-6 text-sm md:text-base xl:text-lg">
            <li>
              <a href="#" className="hover:text-primary">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary">
                Templates
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar;
