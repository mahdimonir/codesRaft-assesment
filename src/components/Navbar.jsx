import React, { useState } from "react";
import { Link } from "react-router-dom";
import { assets, BagIcon, CartIcon, HomeIcon, BoxIcon } from "@/assets/assets";
import { useAppContext } from "@/context/AppContext";
import toast from "react-hot-toast";

const Navbar = () => {
  const { isSeller, router, user, setUser, getCartCount } = useAppContext();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    setUser(null);
    setDropdownOpen(false);
    toast.success("Logged out successfully");
  };

  const handleLogin = () => {
    setUser({
      _id: "user_bdmartify_1",
      name: "BDMartify User",
      email: "user@bdmartify.com",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      cartItems: {},
    });
    toast.success("Mock login successful");
  };

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 lg:px-32 py-3 border-b border-gray-300 text-gray-700 relative z-50 bg-white">
      <img
        className="cursor-pointer w-28 md:w-32"
        onClick={() => router.push("/")}
        src={assets.logo}
        alt="logo"
      />
      <div className="flex items-center gap-4 lg:gap-8 max-md:hidden">
        <Link to="/" className="hover:text-gray-900 transition">
          Home
        </Link>
        <Link to="/all-products" className="hover:text-gray-900 transition">
          Shop
        </Link>
        <Link to="/" className="hover:text-gray-900 transition">
          About Us
        </Link>
        <Link to="/" className="hover:text-gray-900 transition">
          Contact
        </Link>

        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full hover:bg-gray-50 transition"
          >
            Seller Dashboard
          </button>
        )}
      </div>

      
      <div className="hidden md:flex items-center gap-4 relative">
        <img className="w-4 h-4 cursor-pointer hover:opacity-80 transition" src={assets.search_icon} alt="search icon" />
        
        {user ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center focus:outline-none"
            >
              <img
                src={user.imageUrl}
                alt="user avatar"
                className="w-8 h-8 rounded-full border border-gray-300 object-cover"
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1.5 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push("/cart");
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <CartIcon />
                  Cart ({getCartCount()})
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push("/my-orders");
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <BagIcon />
                  My Orders
                </button>
                <hr className="my-1" />
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            className="flex items-center gap-2 hover:text-gray-900 transition font-medium"
            onClick={handleLogin}
          >
            <img src={assets.user_icon} alt="user icon" />
            Account
          </button>
        )}
      </div>

      
      <div className="flex items-center md:hidden gap-3 relative">
        {isSeller && (
          <button
            onClick={() => router.push("/seller")}
            className="text-xs border px-4 py-1.5 rounded-full"
          >
            Seller Dashboard
          </button>
        )}

        {user ? (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center focus:outline-none"
            >
              <img
                src={user.imageUrl}
                alt="user avatar"
                className="w-8 h-8 rounded-full border border-gray-300 object-cover"
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1.5 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                </div>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push("/");
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <HomeIcon />
                  Home
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push("/all-products");
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <BoxIcon />
                  Products
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push("/cart");
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <CartIcon />
                  Cart ({getCartCount()})
                </button>
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    router.push("/my-orders");
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <BagIcon />
                  My Orders
                </button>
                <hr className="my-1" />
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            className="flex items-center gap-2 hover:text-gray-900 transition"
            onClick={handleLogin}
          >
            <img src={assets.user_icon} alt="user icon" />
            Account
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
