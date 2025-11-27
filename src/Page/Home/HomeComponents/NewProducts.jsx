import React from "react";
import SectionHeading from "../../../Components/SharedComponents/SectionHeading";
import useData from "../../../Hooks/useData";
import ProductCard from "../../../Components/SharedComponents/ProductCard";

const NewProducts = () => {
  const { products } = useData();
  return (
    <div>
      <div className="container mx-auto px-24">
        <div>
          <SectionHeading
            description={"Don't wait. The time will never be just right."}
            heading={"Day Of"}
            colorHeading={"The Deal"}
          ></SectionHeading>
        </div>
        <div>
          <div className="grid grid-cols-4 gap-4 flex-wrap justify-center mt-12">
            {products.slice(-4).map((p) => (
              <ProductCard product={p}></ProductCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewProducts;
