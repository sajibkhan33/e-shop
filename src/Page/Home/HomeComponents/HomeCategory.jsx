import { Link } from "react-router";
import useData from "../../../Hooks/useData";

const HomeCategory = () => {
  const { categorys } = useData();
  return (
    <div className="container mx-auto px-4 sm:px-8 md:px-12 lg:px-24">
      <div className="flex flex-wrap justify-center gap-8">
        {categorys.map((category, index) => (
          <Link key={index} to="/shop">
            <div className="flex flex-col items-center text-center bg-gray-100 rounded-md px-14 py-4 hover:scale-110 duration-500 transition-all">
              <img className="w-12 h-12 mb-3" src={category.image} alt="" />
              <p className="text-gray-600">{category.name}</p>
              <p className="text-xs text-gray-400">{category.items} Items</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomeCategory;
