import React from "react";
import { Link } from "react-router-dom";
// React Icons import
import { FaHamburger, FaSearch, FaShoppingBag } from "react-icons/fa";
import { IoReorderTwo } from "react-icons/io5";

const Header = () => {
  return (
    <header className="bg-[#316D62] text-white">
      <nav className="flex justify-between items-center px-10 py-6">
        {/* Logo with Burger Icon */}
        <div className="flex items-center gap-2 text-xl font-bold">
          <FaHamburger size={28} />
          Burger
        </div>

        {/* Menu Links */}
        <ul className="flex gap-8 text-lg font-medium">
  <li><Link to="/">Home</Link></li>
  <li><Link to="/all-recipes">Shop</Link></li>  {/* Shop opens AllRecipes */}
  <li><Link to="#">Manual</Link></li>
  <li><Link to="#">Order</Link></li>
</ul>

        {/* Right Side Icons */}
        <div className="flex gap-5 text-xl">
          <FaSearch className="cursor-pointer hover:text-gray-200" />
          <FaShoppingBag className="cursor-pointer hover:text-gray-200" />
          <IoReorderTwo className="cursor-pointer hover:text-gray-200" size={28} />
        </div>
      </nav>
    </header>
  );
};

export default Header;
