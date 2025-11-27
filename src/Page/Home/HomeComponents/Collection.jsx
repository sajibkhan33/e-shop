import React from "react";
import img01 from "../../../assets/image/12.jpg";
import img02 from "../../../assets/image/13.jpg";
import img03 from "../../../assets/image/14.jpg";
import { Link } from "react-router";

const Collection = () => {
  return (
    <div>
      <div className="container mx-auto px-24 flex  justify-between my-24 gap-4">
        <div
          className="flex flex-col w-107 items-end px-8 py-8"
          style={{ backgroundImage: `url(${img01})` }}
        >
          <h3 className="text-end text-white text-4xl font-semibold">
            Women's <br /> Collection
          </h3>
          <Link to="/shop">
            <button className="btn shadow-none bgp">Shop Now</button>
          </Link>
        </div>
        <div
          className="flex flex-col w-107 items-end px-8 py-8"
          style={{ backgroundImage: `url(${img02})` }}
        >
          <h3 className="text-end text-white text-4xl font-semibold">
            Children's <br /> Collection
          </h3>
          <Link to="/shop">
            <button className="btn shadow-none bgp">Shop Now</button>
          </Link>
        </div>
        <div
          className="flex flex-col w-107 items-end px-8 py-8"
          style={{ backgroundImage: `url(${img03})` }}
        >
          <h3 className="text-end text-white text-4xl font-semibold">
            Men's <br /> Collection
          </h3>
          <Link to="/shop">
            <button className="btn shadow-none bgp">Shop Now</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Collection;
