import React, { useState } from "react";
import useData from "../../Hooks/useData";
import ProductCard from "../../Components/SharedComponents/ProductCard";

const ShopNow = () => {
  const { products, categorys } = useData();
  const [id, setId] = useState();
  const [width] = useState();
  // const [width, setWidth] = useState();
  const handleClick = (id) => {
    setId(id);
  };
  const handleClickWidth = (w) => {
    setId(w);
  };

  const filterData = products.filter((p) => {
    const matchCategory = id ? p.categoryId === id : products;
    const matchWidth = width ? p.width === width : products;
    return matchCategory && matchWidth;
  });
  // const filterData = id
  //   ? products.filter((p) => p.categoryId === id)
  //   : products;

  return (
    <div>
      <div className="grid grid-cols-12 container mx-auto px-24 mt-12 gap-6">
        <div className="col-span-3">
          <div className="border border-gray-200 p-3 ">
            <p className="border-b border-gray-200 pb-3 mb-4">Category</p>
            {categorys.map((category) => (
              <div key={category.id} className="flex items-center gap-2 mb-2">
                <input type="checkbox" />
                <p
                  className="cursor-pointer"
                  onClick={() => handleClick(category.id)}
                >
                  {category.name}
                </p>
              </div>
            ))}
            <div className="mt-12">
              <p className="border-b border-gray-200 pb-3 mb-4">Width</p>
              {[...new Set(products.map((p) => p.width))].map((p, index) => (
                <div key={index} className="flex items-center gap-2 mb-2">
                  <input type="checkbox" />
                  <p
                    onClick={() => handleClickWidth(p)}
                    className="cursor-pointer"
                  >
                    {p}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-span-9">
          <div></div>
          <div className="grid grid-cols-4 gap-4">
            {filterData.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopNow;
