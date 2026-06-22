import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OrderSummary from "@/components/OrderSummary";
import { useAppContext } from "@/context/AppContext";
import toast from "react-hot-toast";

const Checkout = () => {
  const { products, cartItems, currency, router, user, userAddresses, placeOrder } = useAppContext();

  
  const [customerInfo, setCustomerInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod"); 

  useEffect(() => {
    if (userAddresses && userAddresses.length > 0) {
      setSelectedAddress(userAddresses[0]);
    }
  }, [userAddresses]);

  
  useEffect(() => {
    if (user) {
      const names = user.name ? user.name.split(" ") : ["", ""];
      setCustomerInfo({
        firstName: names[0] || "",
        lastName: names.slice(1).join(" ") || "",
        email: user.email || "",
        phone: userAddresses[0]?.phoneNumber || "",
      });
    }
  }, [user, userAddresses]);

  const handleAddressSelect = (address) => {
    setSelectedAddress(address);
    setIsDropdownOpen(false);
  };

  const items = Object.keys(cartItems)
    .map((itemId) => {
      const product = products.find((p) => p._id === itemId);
      return product ? { ...product, quantity: cartItems[itemId] } : null;
    })
    .filter((item) => item !== null && item.quantity > 0);

  const handleFinalPlaceOrder = (e) => {
    e.preventDefault();

    if (!user) {
      return toast.error("Please login to place an order");
    }

    if (!customerInfo.firstName || !customerInfo.lastName || !customerInfo.email || !customerInfo.phone) {
      return toast.error("Please fill in all customer information fields");
    }

    if (!selectedAddress) {
      return toast.error("Please select or add a shipping address");
    }

    
    const success = placeOrder(selectedAddress);
    if (success) {
      router.push("/order-placed");
    }
  };

  return (
    <>
      <Navbar />
      <div className="px-6 md:px-16 lg:px-32 pt-10 pb-20 bg-slate-50/40 min-h-[80vh]">
        <div className="flex flex-col items-start mb-8 border-b border-gray-200 pb-5">
          <p className="text-2xl md:text-3xl text-gray-800 font-medium">
            Checkout <span className="font-semibold text-blue-600">Process</span>
          </p>
          <div className="w-16 h-0.5 bg-blue-600 rounded-full mt-2"></div>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white border border-gray-200 rounded-xl w-full">
            <p className="text-gray-500 text-lg mb-4">Your cart is empty. Nothing to checkout.</p>
            <button
              onClick={() => router.push("/")}
              className="px-6 py-2.5 bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition"
            >
              Go Shopping
            </button>
          </div>
        ) : (
          <form onSubmit={handleFinalPlaceOrder} className="flex flex-col lg:flex-row gap-10">
            {}
            <div className="flex-1 space-y-8 bg-white p-6 md:p-8 border border-gray-200 rounded-xl shadow-sm">
              
              {}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold">1</span>
                  Customer Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">First Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded outline-none focus:border-blue-500 transition text-gray-700 bg-white"
                      placeholder="John"
                      value={customerInfo.firstName}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, firstName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded outline-none focus:border-blue-500 transition text-gray-700 bg-white"
                      placeholder="Doe"
                      value={customerInfo.lastName}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, lastName: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded outline-none focus:border-blue-500 transition text-gray-700 bg-white"
                      placeholder="john.doe@example.com"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded outline-none focus:border-blue-500 transition text-gray-700 bg-white"
                      placeholder="017XXXXXXXX"
                      value={customerInfo.phone}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              {}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold">2</span>
                  Shipping Address
                </h3>
                
                <div className="relative w-full text-sm border border-gray-300 rounded bg-white">
                  <button
                    type="button"
                    className="w-full text-left px-4 py-3 bg-white text-gray-700 focus:outline-none flex justify-between items-center"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <span className="truncate">
                      {selectedAddress
                        ? `${selectedAddress.fullName}, ${selectedAddress.area}, ${selectedAddress.city}, ${selectedAddress.state}`
                        : "Select Shipping Address"}
                    </span>
                    <svg
                      className={`w-5 h-5 inline transition-transform duration-200 ${
                        isDropdownOpen ? "rotate-0" : "-rotate-90"
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="#6B7280"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isDropdownOpen && (
                    <ul className="absolute w-full bg-white border border-gray-200 shadow-md mt-1 z-10 py-1.5 max-h-40 overflow-y-auto rounded-md">
                      {userAddresses?.map((address, index) => (
                        <li
                          key={index}
                          className="px-4 py-2.5 hover:bg-blue-50 cursor-pointer truncate text-gray-700"
                          onClick={() => handleAddressSelect(address)}
                        >
                          {address.fullName}, {address.area}, {address.city}, {address.state}
                        </li>
                      ))}
                      <li
                        onClick={() => {
                          setIsDropdownOpen(false);
                          router.push("/add-address");
                        }}
                        className="px-4 py-2.5 hover:bg-blue-50 cursor-pointer text-center text-blue-600 font-semibold border-t border-gray-100"
                      >
                        + Add New Address
                      </li>
                    </ul>
                  )}
                </div>
                
                {selectedAddress && (
                  <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-lg text-sm text-gray-600 space-y-1">
                    <p className="font-semibold text-gray-800">{selectedAddress.fullName}</p>
                    <p>{selectedAddress.area}</p>
                    <p>{`${selectedAddress.city}, ${selectedAddress.state} - ${selectedAddress.zipcode}`}</p>
                    <p>Phone: {selectedAddress.phoneNumber}</p>
                  </div>
                )}
              </div>

              {}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-3">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold">3</span>
                  Payment Method
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {}
                  <div
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-4 border rounded-xl cursor-pointer flex flex-col items-center justify-center text-center gap-2 transition duration-300 bg-white ${
                      paymentMethod === "cod" ? "border-blue-500 bg-blue-50/20 shadow-sm" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <svg className={`w-7 h-7 ${paymentMethod === "cod" ? "text-blue-600" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">Cash on Delivery</p>
                      <p className="text-xxs text-gray-400 mt-0.5">Pay in cash when delivered</p>
                    </div>
                  </div>

                  {}
                  <div
                    onClick={() => setPaymentMethod("card")}
                    className={`p-4 border rounded-xl cursor-pointer flex flex-col items-center justify-center text-center gap-2 transition duration-300 bg-white ${
                      paymentMethod === "card" ? "border-blue-500 bg-blue-50/20 shadow-sm" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <svg className={`w-7 h-7 ${paymentMethod === "card" ? "text-blue-600" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">Credit / Debit Card</p>
                      <p className="text-xxs text-gray-400 mt-0.5">Visa, Mastercard, AMEX</p>
                    </div>
                  </div>

                  {}
                  <div
                    onClick={() => setPaymentMethod("mobile")}
                    className={`p-4 border rounded-xl cursor-pointer flex flex-col items-center justify-center text-center gap-2 transition duration-300 bg-white ${
                      paymentMethod === "mobile" ? "border-blue-500 bg-blue-50/20 shadow-sm" : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <svg className={`w-7 h-7 ${paymentMethod === "mobile" ? "text-blue-600" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-bold text-gray-800 text-sm">Mobile Banking</p>
                      <p className="text-xxs text-gray-400 mt-0.5">bkash, Nagad, Rocket</p>
                    </div>
                  </div>
                </div>
              </div>

              {}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-lg hover:bg-blue-700 transition shadow-md hover:shadow-lg focus:outline-none"
              >
                Place Order (Total: {currency}
                {products.reduce((acc, p) => acc + (cartItems[p._id] ? p.offerPrice * cartItems[p._id] : 0), 0) + Math.floor(products.reduce((acc, p) => acc + (cartItems[p._id] ? p.offerPrice * cartItems[p._id] : 0), 0) * 0.02)})
              </button>
            </div>

            {}
            <div className="space-y-6">
              {}
              <div className="bg-white p-5 border border-gray-200 rounded-xl shadow-sm w-full md:w-96">
                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b border-gray-100 pb-2">Your Order</h3>
                <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-gray-100 pr-1">
                  {items.map((item, idx) => (
                    <div key={item._id} className={`flex justify-between items-center ${idx > 0 ? "pt-3" : ""}`}>
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image && item.image[0] ? item.image[0] : ""}
                          alt={item.name}
                          className="w-10 h-10 object-contain bg-gray-50 rounded p-1 mix-blend-multiply"
                        />
                        <div>
                          <p className="text-xs font-semibold text-gray-700 truncate w-36">{item.name}</p>
                          <p className="text-xxs text-gray-400">Qty: {item.quantity}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-700">
                        {currency}
                        {(item.offerPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {}
              <OrderSummary hideButton={true} />
            </div>
          </form>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Checkout;
