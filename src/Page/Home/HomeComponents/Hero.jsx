import React from "react";
import bg from "../../../assets/image/HERO-COVER.jpg";
import { Link } from "react-router";
const Hero = () => {
  return (
    <div>
      <div
        style={{ backgroundImage: `url(${bg})` }}
        className="container bg-cover h-[70vh]  px-24 mx-auto my-10"
      >
        <div className="flex flex-col justify-center items-start h-full gap-3">
          <h3 className="cp text-2xl font-semibold">70% off This Winter</h3>
          <h1 className="text-5xl font-semibold ct">
            Biggest Sale for Winter
            <br /> Man & Woman
          </h1>
          <Link to="/shop">
            <button className="btn bgp hover:scale-110 duration-500 transition-all text-gray-100">
              Shop Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
