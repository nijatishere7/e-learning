// Hooks
import React, { useState } from "react";

// Data
import { navItems } from "../constant/data";

// Icons
import { RiCloseLine, RiMenuLine } from "@remixicon/react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleClick = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full py-5">
      <div className="container flex items-center justify-between border-b border-b-white-95 pb-5">
        <a href="#">
          <img src="/images/logo.png" alt="logo" width={170} height={50} />
        </a>

        <nav className={`navbar ${isMenuOpen ? "active" : ""}`}>
          <button className="absolute top-8 right-8" onClick={handleClick}>
            <RiCloseLine size={30} />
          </button>

          <ul className="space-y-5 text-center">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href="#"
                  className="text-lg font-medium hover:text-orange-50 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button className="primary-btn mt-8 max-w-40 w-full">Login</button>
        </nav>

        <button className="lg:hidden" onClick={handleClick}>
          <RiMenuLine />
        </button>

        <div className="hidden lg:flex items-center gap-10">
          <ul className="flex gap-10">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href="#"
                  className="text-lg font-medium hover:text-orange-50 transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button className="hidden lg:block primary-btn">Login</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
