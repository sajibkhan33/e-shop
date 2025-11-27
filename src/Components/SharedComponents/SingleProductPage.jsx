import React from "react";
import useData from "../../Hooks/useData";
import { useParams } from "react-router";
import { FaStar } from "react-icons/fa";
import ProductCard from "./ProductCard";
import SectionHeading from "./SectionHeading";

const SingleProductPage = () => {
  const { id } = useParams();
  const { products } = useData();
  const findProduct = products?.find((p) => p.id === parseInt(id));
  return (
    <div>
      <div>
        <div className="flex items-center justify-center gap-8 my-12 container mx-auto px-24">
          <img className="w-120 rounded-md" src={findProduct?.image} alt="" />
          <div>
            <p className="ts">{findProduct?.categoryName}</p>
            <h3 className="text-3xl font-semibold">{findProduct?.name}</h3>
            <div className="flex items-center gap-12">
              <div className="flex gap-1 py-2 text-orange-500">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <div>
                <p className="ts">Total Rating : {findProduct?.ratings}</p>
              </div>
            </div>

            <div className="flex  gap-4 text-2xl">
              <p>Price : ${findProduct?.price}</p>
              <p className="line-through text-gray-400">${findProduct?.mrp}</p>
            </div>
            <div>
              <p className="ts mb-2">{findProduct?.description}</p>
              <p className="font-semibold">
                SKU :
                <span className="font-normal text-gray-600">
                  {findProduct?.sku}
                </span>
              </p>
              <p className="font-semibold">
                Stock :
                <span className="font-normal text-gray-600">
                  {findProduct?.stock}
                </span>
              </p>
              <p className="font-semibold">
                Closure :
                <span className="font-normal text-gray-600">
                  {findProduct?.closure}
                </span>
              </p>
            </div>
            <div className="flex gap-2 items-center">
              <p className="font-semibold mr-3 my-4">Size :</p>
              {findProduct?.weightOptions?.map((w, index) => (
                <div key={index}>
                  <p>
                    <span className="font-normal text-gray-600 btn btn-xs">
                      {w}
                    </span>
                  </p>
                </div>
              ))}
            </div>
            <div className="flex gap-4 my-4">
              <div className="flex gap-4 border border-gray-200 px-8 py-2 rounded-md ">
                <p>-</p>
                <p>1</p>
                <p>+</p>
              </div>
              <div>
                <button className="btn bgp text-gray-200">ADD TO CART</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-24">
        <SectionHeading
          heading={"Top Rated"}
          colorHeading={"Selling Product"}
          description={
            "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1990."
          }
        ></SectionHeading>
        <div className="grid grid-cols-4 gap-3 my-12">
          {products.slice(0, 4).map((p, index) => (
            <ProductCard key={index} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingleProductPage;
