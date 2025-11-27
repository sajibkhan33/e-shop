import React from "react";
import logo from "../../../Assets/image/logo.png";
import { CiUser } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi";
const MidHeader = () => {
  return (
    <div>
      <div className="flex items-center py-2 justify-between container mx-auto px-24">
        <img className="w-22" src={logo} alt="" />
        <div>
          <label className="input w-120">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              className="pr-54"
              type="search"
              required
              placeholder="Search. . ."
            />
          </label>
        </div>
        <div className="flex gap-5">
          <div className="flex items-center gap-1">
            <CiUser className="text-3xl" />
            <div>
              <p className="ct text-xs">Account</p>
              <p className="ts">LOGIN</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <HiOutlineShoppingBag className="text-3xl" />
            <div>
              <p className="ct text-xs">Cart</p>
              <p className="ts">3-ITEMS</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MidHeader;
