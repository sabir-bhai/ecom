import { Heart, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { toggleCart } from "../../redux/slices/cartSlice";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number | string;
  image?: string | string[];
  images?: string;
}

interface ProductCardProps {
  item: Product;
}

function ProductCard({ item }: ProductCardProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Get state from Redux store
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const cartItems = useAppSelector((state) => state.cart.items);

  const isInWishlist = wishlistItems.includes(item.id);
  const isInCart = cartItems.some((cartItem) => cartItem.id === item.id);

  // Toggle wishlist using Redux action
  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleWishlist(item.id));
  };

  // Toggle cart using Redux action
  const handleCartToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(toggleCart(item));
  };

  // Navigate to product details
  const handleProductClick = () => {
    navigate(`/product/${item.id}`);
  };

  return (
    <div
      className="relative border rounded-xl shadow-md p-3 bg-white hover:shadow-2xl transition-all duration-300 cursor-pointer group"
      onClick={handleProductClick}
    >
      {/* Wishlist Button */}
      <div className="absolute top-3 right-3 z-10">
        <button
          onClick={handleWishlistToggle}
          className="relative group/wishlist"
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-6 h-6 transition-all duration-300 ${
              isInWishlist
                ? "fill-red-500 text-red-500"
                : "text-gray-400 hover:text-red-500 hover:scale-110"
            }`}
          />
          <span className="absolute whitespace-nowrap text-xs px-2 py-1 text-white bg-gray-800 rounded right-0 top-8 opacity-0 group-hover/wishlist:opacity-100 transition-opacity pointer-events-none">
            {isInWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
          </span>
        </button>
      </div>

      {/* Product Image */}
      <div className="overflow-hidden rounded-lg mb-3">
        <img
          src={
            Array.isArray(item.image)
              ? item.image[0]
              : item.image || item.images
          }
          alt={item.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <h3 className="text-xs mt-2 text-gray-500 uppercase tracking-wide font-medium">
        {item.category}
      </h3>
      <p className="text-gray-800 font-semibold text-lg mt-1 line-clamp-1">
        {item.name}
      </p>
      <p className="text-xl text-blue-600 font-bold mt-2">
        ₹
        {typeof item.price === "number"
          ? item.price.toLocaleString()
          : item.price}
      </p>

      {/* Add to Cart Button */}
      <button
        onClick={handleCartToggle}
        className={`w-full mt-4 py-2.5 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
          isInCart
            ? "bg-green-500 text-white hover:bg-green-600"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        <ShoppingCart className="w-5 h-5" />
        {isInCart ? "Added to Cart" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
