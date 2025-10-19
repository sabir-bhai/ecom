import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Star, Plus, Minus } from "lucide-react";
import { Product_Data } from "../../Data/Product_Data";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { toggleWishlist } from "../../redux/slices/wishlistSlice";
import { toggleCart } from "../../redux/slices/cartSlice";

function SingleProduct() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { id } = useParams<{ id: string }>();

  // Get product data
  const product = Product_Data.find((p) => String(p.id) === String(id));

  // Redux state
  const wishlistItems = useAppSelector((state) => state.wishlist.items);
  const cartItems = useAppSelector((state) => state.cart.items);

  // Local state
  const [quantity, setQuantity] = useState(1);

  // Check if product is in wishlist/cart
  const isInWishlist = wishlistItems.includes(Number(id));
  const isInCart = cartItems.some((item) => item.id === Number(id));

  // Handle wishlist toggle
  const handleWishlistToggle = () => {
    if (product) {
      dispatch(toggleWishlist(product.id));
    }
  };

  // Handle cart toggle
  const handleCartToggle = () => {
    if (product) {
      dispatch(toggleCart(product));
    }
  };

  // Handle buy now
  const handleBuyNow = () => {
    if (product) {
      dispatch(toggleCart(product));
      navigate("/Cart");
    }
  };

  // Product not found
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-12 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-600 mb-4">
            Product not found
          </h1>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  // Get product image
  const getProductImage = () => {
    if (Array.isArray(product.image)) {
      return product.image[0];
    }
    return product.image || product.images || "";
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6 transition"
        >
          ← Back
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
                <img
                  src={getProductImage()}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              {/* Category & Title */}
              <div>
                <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {product.category}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {product.rating}
                    {/* {product.rating} ({product?.reviews?.length || 0} reviews) */}
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-2">
                  <span className="text-3xl font-bold text-gray-900">
                    ₹
                    {typeof product.price === "number"
                      ? product.price.toLocaleString()
                      : product.price}
                  </span>
                  <span className="text-lg text-gray-500 line-through">
                    ₹{Math.round(Number(product.price) * 1.2)}
                  </span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                    20% OFF
                  </span>
                </div>
                <p className="text-green-600 font-medium">
                  Free delivery on orders above ₹500
                </p>
              </div>

              {/* Description */}
              {product.description && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Description
                  </h3>
                  <p className="text-gray-600">{product.description}</p>
                </div>
              )}

              {/* Quantity Selector */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center border border-gray-300 rounded-lg w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-gray-100 transition"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={handleCartToggle}
                  className={`flex items-center justify-center gap-2 flex-1 py-3 px-6 rounded-lg font-semibold transition ${
                    isInCart
                      ? "bg-green-500 text-white hover:bg-green-600"
                      : "bg-blue-500 text-white hover:bg-blue-600"
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {isInCart ? "Added to Cart" : "Add to Cart"}
                </button>

                <button
                  onClick={handleWishlistToggle}
                  className={`p-3 rounded-lg border-2 transition ${
                    isInWishlist
                      ? "border-red-500 text-red-500 bg-red-50"
                      : "border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500"
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${isInWishlist ? "fill-current" : ""}`}
                  />
                </button>
              </div>

              {/* Buy Now Button */}
              <button
                onClick={handleBuyNow}
                className="w-full py-3 px-6 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
