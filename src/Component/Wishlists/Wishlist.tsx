
import { Product_Data } from "../../Data/Product_Data";
import ProductCard from "../Products/ProductCard";
import { Heart } from "lucide-react";
import { useAppSelector } from "../../redux/hooks";

function Wishlist() {
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  // Filter products based on wishlist IDs
  const wishlistProducts = Product_Data.filter((product) =>
    wishlistItems.includes(product.id)
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 pt-12 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500" />
            My Wishlist
          </h1>
          <p className="text-gray-600 mt-2">
            {wishlistProducts.length > 0
              ? `${wishlistProducts.length} ${
                  wishlistProducts.length === 1 ? "item" : "items"
                } in your wishlist`
              : "Start adding items you love"}
          </p>
        </div>

        {/* Wishlist Content */}
        {wishlistProducts.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <Heart className="w-24 h-24 mx-auto text-gray-300 mb-6" />
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">
              Your wishlist is empty
            </h2>
            <p className="text-gray-500 mb-6">
              Add some items to your wishlist to see them here
            </p>
            <button
              onClick={() => window.history.back()}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlistProducts.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
