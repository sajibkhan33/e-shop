import React from "react";
import Hero from "./HomeComponents/Hero";
import HomeCategory from "./HomeComponents/HomeCategory";
import PopularProducts from "./HomeComponents/PopularProducts/PopularProducts";
import LatestExclusive from "./HomeComponents/LatestExclusive";
import NewProducts from "./HomeComponents/NewProducts";
import Collection from "./HomeComponents/Collection";
import Support from "./HomeComponents/Support";

const Home = () => {
  return (
    <div>
      <Hero />
      <HomeCategory />
      <PopularProducts />
      <LatestExclusive />
      <NewProducts />
      <Collection />
      <Support />
    </div>
  );
};

export default Home;
