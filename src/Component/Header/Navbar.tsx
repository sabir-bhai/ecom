import {
  FaHome,
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaInfoCircle,
  FaBoxOpen,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import Logo from "../Logo/Logo";
import Search from "./Search";
import { useAppSelector } from "../../redux/hooks";

interface NavbarProps {
  onSearch: (query: string) => void;
}

function Navbar({ onSearch }: NavbarProps) {
  // Get cart and wishlist counts from Redux
  const cartItems = useAppSelector((state) => state.cart.items);
  const wishlistItems = useAppSelector((state) => state.wishlist.items);

  const cartCount = cartItems.length;
  const wishlistCount = wishlistItems.length;

  return (
    <nav className="fixed z-20 flex bg-gradient-to-r from-blue-600 via-purple-400 to-pink-400 justify-between items-center p-7 h-12 w-full top-0">
      <Logo />
      <Search onSearch={onSearch} />
      <div className="flex gap-14 mr-[110px]">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `relative group ${isActive ? "border-b-2 border-yellow-400" : ""}`
          }
        >
          <FaHome
            size={28}
            className="transition-transform duration-300 hover:scale-125"
          />
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Home
          </span>
        </NavLink>

        <NavLink
          to="/Products"
          className={({ isActive }) =>
            `relative group ${isActive ? "border-b-2 border-yellow-400" : ""}`
          }
        >
          <FaBoxOpen
            size={28}
            className="transition-transform duration-300 hover:scale-125"
          />
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Products
          </span>
        </NavLink>

        {/* Cart with Count Badge */}
        <NavLink
          to="/Cart"
          className={({ isActive }) =>
            `relative group ${isActive ? "border-b-2 border-yellow-400" : ""}`
          }
        >
          <div className="relative">
            <FaShoppingCart
              size={28}
              className="transition-transform duration-300 hover:scale-125"
            />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse shadow-lg">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </div>
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Cart {cartCount > 0 && `(${cartCount})`}
          </span>
        </NavLink>

        {/* Wishlist with Count Badge */}
        <NavLink
          to="/Wishlist"
          className={({ isActive }) =>
            `relative group ${isActive ? "border-b-2 border-yellow-400" : ""}`
          }
        >
          <div className="relative">
            <FaHeart
              size={28}
              className="transition-transform duration-300 hover:scale-125"
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse shadow-lg">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </div>
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
          </span>
        </NavLink>

        <NavLink
          to="/Login"
          className={({ isActive }) =>
            `relative group ${isActive ? "border-b-2 border-yellow-400" : ""}`
          }
        >
          <FaUser
            size={28}
            className="transition-transform duration-300 hover:scale-125"
          />
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            Login
          </span>
        </NavLink>

        <NavLink
          to="/Aboutus"
          className={({ isActive }) =>
            `relative group ${isActive ? "border-b-2 border-yellow-400" : ""}`
          }
        >
          <FaInfoCircle
            size={28}
            className="transition-transform duration-300 hover:scale-125"
          />
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition">
            AboutUs
          </span>
        </NavLink>
      </div>
    </nav>
  );
}
export default Navbar;
