import React, { useEffect, useState } from "react";
import { useAppContext } from "@/context/AppContext";
import toast from "react-hot-toast";

const OrderSummary = ({ hideButton = false }) => {
  const {
    currency,
    router,
    getCartCount,
    getCartAmount,
    user,
    cartItems,
    userAddresses,
    placeOrder,
  } = useAppContext();
  
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    if (userAddresses && userAddresses.length > 0) {
      setSelectedAddress(userAddresses[0]);
    } else {
      setSelectedAddress(null);
    }
  }, [userAddresses]);

  const handleAddressSelect = (address) => {
    setSelectedAddress(address);
    setIsDropdownOpen(false);
  };

  const handlePlaceOrder = () => {
    if (!user) {
      return toast.error("Please login to place an order");
    }

    if (!selectedAddress) {
      return toast.error("Please select a shipping address");
    }

    const success = placeOrder(selectedAddress);
    if (success) {
      router.push("/order-placed");
    }
  };

  const cartAmount = getCartAmount();
  const taxAmount = Math.floor(cartAmount * 0.02);
  const totalAmount = cartAmount + taxAmount;

  return (
    <div className="w-full md:w-96 bg-gray-500/5 p-5 border border-gray-200 rounded">
      <h2 className="text-xl md:text-2xl font-medium text-gray-700">
        Order Summary
      </h2>
      <hr className="border-gray-500/30 my-5" />
      <div className="space-y-6">
        <div>
          <label className="text-base font-medium uppercase text-gray-600 block mb-2">
            Select Address
          </label>
          <div className="relative inline-block w-full text-sm border bg-white">
            <button
              className="peer w-full text-left px-4 pr-2 py-2 bg-white text-gray-700 focus:outline-none flex justify-between items-center"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span className="truncate">
                {selectedAddress
                  ? `${selectedAddress.fullName}, ${selectedAddress.area}, ${selectedAddress.city}, ${selectedAddress.state}`
                  : "Select Address"}
              </span>
              <svg
                className={`w-5 h-5 inline float-right transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-0" : "-rotate-90"
                }`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#6B7280"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {isDropdownOpen && (
              <ul className="absolute w-full bg-white border border-gray-200 shadow-md mt-1 z-10 py-1.5 max-h-40 overflow-y-auto">
                {userAddresses?.map((address, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 hover:bg-gray-500/10 cursor-pointer truncate"
                    onClick={() => handleAddressSelect(address)}
                  >
                    {address.fullName}, {address.area}, {address.city},{" "}
                    {address.state}
                  </li>
                ))}
                <li
                  onClick={() => {
                    setIsDropdownOpen(false);
                    router.push("/add-address");
                  }}
                  className="px-4 py-2 hover:bg-gray-500/10 cursor-pointer text-center text-blue-600 font-medium border-t"
                >
                  + Add New Address
                </li>
              </ul>
            )}
          </div>
        </div>

        <div>
          <label className="text-base font-medium uppercase text-gray-600 block mb-2">
            Promo Code
          </label>
          <div className="flex flex-col items-start gap-3">
            <input
              type="text"
              placeholder="Enter promo code"
              className="flex-grow w-full outline-none p-2.5 text-gray-600 border bg-white"
            />
            <button className="bg-blue-600 text-white px-9 py-2 hover:bg-blue-700 w-full md:w-auto transition rounded">
              Apply
            </button>
          </div>
        </div>

        <hr className="border-gray-500/30 my-5" />

        <div className="space-y-4">
          <div className="flex justify-between text-base font-medium">
            <p className="uppercase text-gray-600">Items {getCartCount()}</p>
            <p className="text-gray-800">
              {currency}
              {cartAmount}
            </p>
          </div>
          <div className="flex justify-between">
            <p className="text-gray-600">Shipping Fee</p>
            <p className="font-medium text-gray-800">Free</p>
          </div>
          <div className="flex justify-between">
            <p className="text-gray-600">Tax (2%)</p>
            <p className="font-medium text-gray-800">
              {currency}
              {taxAmount}
            </p>
          </div>
          <div className="flex justify-between text-lg md:text-xl font-medium border-t pt-3">
            <p>Total</p>
            <p>
              {currency}
              {totalAmount}
            </p>
          </div>
        </div>
      </div>

      {!hideButton && (
        <button
          onClick={handlePlaceOrder}
          className="w-full bg-blue-600 text-white py-3 mt-5 hover:bg-blue-700 transition font-medium rounded"
        >
          Place Order
        </button>
      )}
    </div>
  );
};

export default OrderSummary;
