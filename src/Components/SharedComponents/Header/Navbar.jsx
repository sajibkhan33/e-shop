import React from "react";
import { BiCategory } from "react-icons/bi";
import { LuShoppingCart } from "react-icons/lu";
import { NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="border-y py-2 border-gray-200">
      <div className="flex items-center justify-between container mx-auto px-24 ">
        <div className="flex items-center gap-2 bgp text-white py-2 px-6 rounded-md cursor-pointer hover:scale-110 duration-500 transition-all">
          <BiCategory />
          <p>All Categories</p>
        </div>
        <div className="flex gap-12">
          <NavLink className={({ isActive }) => (isActive ? `cp` : ``)} to="/">
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? `cp` : ``)}
            to="/shop"
          >
            ShopNow
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? `cp` : ``)}
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? `cp` : ``)}
            to="/blog"
          >
            Blog
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? `cp` : ``)}
            to="/contact"
          >
            Contact
          </NavLink>
        </div>
        <div className="flex items-center gap-2 bgp text-white py-2 px-6 rounded-md cursor-pointer hover:scale-110 duration-500 transition-all">
          <LuShoppingCart />
          <p>Shop Now</p>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
