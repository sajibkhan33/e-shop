import React from "react";
import { FaStar } from "react-icons/fa";

import { TbCurrencyTaka } from "react-icons/tb";
import { Link } from "react-router";

const ProductCard = ({ product }) => {
  return (
    <div>
      <div className="overflow-hidden flex flex-col justify-center items-center border border-gray-200 rounded-md h-full">
        <img
          className="w-64 h-48 cursor-pointer hover:scale-110 duration-500 transition-all"
          src={product.image}
          alt=""
        />
        <Link to={`/shop/${product.id}`}>
          <div className="p-3 pl-5">
            <p className="text-gray-400">{product.categoryName}</p>
            <h3 className="font-semibold text-gray-700 min-h-12">
              {product.name}
            </h3>
            <div className="flex gap-1 py-2 text-orange-500">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <div className="flex  gap-3">
              <p className="cp flex items-center gap-1 leading-none text-lg">
                {product.price}
                <TbCurrencyTaka />
              </p>
              <p className="line-through text-gray-400 flex items-center gap-1 leading-none text-lg">
                {product.mrp}
                <TbCurrencyTaka />
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
