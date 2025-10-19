import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import SingleProduct from "../SingleProduct/SingleProduct";

function Product() {
  const navigate = useNavigate();

  return (
    <div className="pt-12 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition"
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>

        <SingleProduct />
      </div>
    </div>
  );
}

export default Product;
