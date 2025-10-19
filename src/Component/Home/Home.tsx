// import { useNavigate } from "react-router-dom";
// import { FaArrowUpRightFromSquare } from "react-icons/fa6";
// import {
//   FurnitureProduct,
//   GroceriesProduct,
//   Product_Data,
// } from "../../Data/Product_Data";
// import ProductCard from "../Products/ProductCard";
// import CategoriesHeader from "../../common/CatogoreisHeader";
// import { ElectricProduct } from "../../Data/Product_Data";
// interface HomeProps {
//   searchQuery?: string; // made optional so component won't crash if not provided
// }

// function Home({ searchQuery }: HomeProps) {
//   const navigate = useNavigate();

//   function handleShop() {
//     navigate("/Products");
//   }

//   return (
//     <>
//       <section
//         className="flex flex-col justify-center rounded-2xl items-center h-[80vh] w-full md:pt-12"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(124, 121, 121, 0.6), rgba(2, 2, 2, 0.6)), url('/src/Picture/BannerEe.jpg')",
//         }}
//       >
//         <h1 className="text-white mb-4 text-4xl md:text-6xl">
//           Discover Amazing Details
//         </h1>
//         <p className="text-lg md:text-xl text-white mb-6">
//           Shop the latest trends at unbeatable prices
//         </p>
//         <button
//           onClick={handleShop}
//           className="flex gap-2 bg-blue-500 py-3 px-6 font-semibold rounded-lg text-xl hover:bg-blue-700 text-white"
//           aria-label="Shop Now"
//         >
//           Shop Now
//           <FaArrowUpRightFromSquare size={18} className="mt-[2px]" />
//         </button>
//       </section>

//       <section className="p-6 bg-gray-50 rounded">
//         <div>
//           <CategoriesHeader title={"Electrice"} link={"electirce"} />

//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
//             {ElectricProduct.map((item) => (
//               <ProductCard key={item.id} item={item} />
//             ))}
//           </div>
//         </div>
//         <div>
//           <CategoriesHeader title={"Grocies"} link={"electirce"} />

//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
//             {GroceriesProduct.map((item) => (
//               <ProductCard key={item.id} item={item} />
//             ))}
//           </div>
//         </div>

//         <div>
//           <CategoriesHeader title={"Furniture"} link={"furniture-product"} />

//           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
//             {FurnitureProduct.map((item) => (
//               <ProductCard key={item.id} item={item} />
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Home;

import { useNavigate } from "react-router-dom";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import {
  FurnitureProduct,
  GroceriesProduct,
  ElectricProduct,
} from "../../Data/Product_Data";
import ProductCard from "../Products/ProductCard";
import CategoriesHeader from "../../common/CatogoreisHeader";

interface HomeProps {
  searchQuery?: string;
}

function Home({ searchQuery }: HomeProps) {
  const navigate = useNavigate();

  function handleShop() {
    navigate("/Products");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section with Modern Gradient Overlay */}
          <section
        className="flex flex-col justify-center rounded-2xl items-center h-[80vh] w-full md:pt-12"
        style={{
          backgroundImage:
            "linear-gradient(rgba(124, 121, 121, 0.6), rgba(2, 2, 2, 0.6)), url('/src/Picture/BannerEe.jpg')",
        }}
      >
        <h1 className="text-white mb-4 text-4xl md:text-6xl">
         Discover Amazing Details
       </h1>
         <p className="text-lg md:text-xl text-white mb-6">
           Shop the latest trends at unbeatable prices
         </p>
         <button
           onClick={handleShop}
           className="flex gap-2 bg-blue-500 py-3 px-6 font-semibold rounded-lg text-xl hover:bg-blue-700 text-white"
           aria-label="Shop Now"
         >
           Shop Now
           <FaArrowUpRightFromSquare size={18} className="mt-[2px]" />
         </button>       </section>

      {/* Products Section with Modern Card Layout */}
      <section className="px-4 md:px-8 lg:px-16 py-16 max-w-7xl mx-auto">
        {/* Electronics Section */}
        <div className="mb-20">
          <CategoriesHeader title="Electronics" link="electirce" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ElectricProduct.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Groceries Section */}
        <div className="mb-20">
          <CategoriesHeader title="Groceries" link="groceries" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GroceriesProduct.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* Furniture Section */}
        <div className="mb-20">
          <CategoriesHeader title="Furniture" link="furniture-product" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FurnitureProduct.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
