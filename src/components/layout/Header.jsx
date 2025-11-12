 import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  // Function to handle active link style
  const getNavLinkActive = ({ isActive }) =>
    isActive
      ? "text-red-500 font-semibold"
      : "text-yellow-700  ";

  return (
    <header className="w-full sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200 dark:bg-neutral-900 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16 px-4">
        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={getNavLinkActive}>
            Home
          </NavLink>
          <NavLink to="/movie" className={getNavLinkActive}>
            Movies
          </NavLink>
          <NavLink to="/about" className={getNavLinkActive}>
            About
          </NavLink>
          <NavLink to="/contact" className={getNavLinkActive}>
            Contact
          </NavLink>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden border-t border-gray-200 dark:border-neutral-800 px-4 py-2 flex flex-wrap gap-4 justify-center bg-white dark:bg-neutral-900">
        <NavLink to="/" className={getNavLinkActive}>
          Home
        </NavLink>
        <NavLink to="/movie" className={getNavLinkActive}>
          Movies
        </NavLink>
        <NavLink to="/about" className={getNavLinkActive}>
          About
        </NavLink>
        <NavLink to="/contact" className={getNavLinkActive}>
          Contact
        </NavLink>
      </div>
    </header>
  );
};

export default Header;
