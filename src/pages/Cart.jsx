import React from "react";
import { assets } from "@/assets/assets";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAppContext } from "@/context/AppContext";

const CartSummary = () => {
  const { currency, getCartCount, getCartAmount, router } = useAppContext();
  const cartAmount = getCartAmount();
  const taxAmount = Math.floor(cartAmount * 0.02);
  const totalAmount = cartAmount + taxAmount;

  return (
    <div className="w-full md:w-96 bg-gray-500/5 p-5 border border-gray-200 rounded self-start">
      <h2 className="text-xl md:text-2xl font-medium text-gray-700">
        Cart Summary
      </h2>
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
      <button
        onClick={() => router.push("/checkout")}
        disabled={cartAmount <= 0}
        className={`w-full text-white py-3 mt-5 transition text-center block ${
          cartAmount <= 0 ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        Proceed to Checkout
      </button>
    </div>
  );
};

const Cart = () => {
  const {
    products,
    router,
    cartItems,
    addToCart,
    updateCartQuantity,
    getCartCount,
    currency,
  } = useAppContext();

  const isCartEmpty = getCartCount() === 0;

  return (
    <>
      <Navbar />
      <div className="flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-32 pt-14 mb-20 min-h-[60vh]">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8 border-b border-gray-500/30 pb-6">
            <p className="text-2xl md:text-3xl text-gray-500">
              Your <span className="font-medium text-blue-600">Cart</span>
            </p>
            <p className="text-lg md:text-xl text-gray-500/80">
              {getCartCount()} Items
            </p>
          </div>

          {isCartEmpty ? (
            <div className="flex flex-col items-center justify-center py-10 space-y-4">
              <p className="text-gray-500 text-lg">Your cart is empty.</p>
              <button
                onClick={() => router.push("/all-products")}
                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                Shop Now
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead className="text-left">
                  <tr>
                    <th className="text-nowrap pb-6 md:px-4 px-1 text-gray-600 font-medium">
                      Product Details
                    </th>
                    <th className="pb-6 md:px-4 px-1 text-gray-600 font-medium">
                      Price
                    </th>
                    <th className="pb-6 md:px-4 px-1 text-gray-600 font-medium">
                      Quantity
                    </th>
                    <th className="pb-6 md:px-4 px-1 text-gray-600 font-medium">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(cartItems).map((itemId) => {
                    const product = products.find(
                      (product) => product._id === itemId
                    );

                    if (!product || cartItems[itemId] <= 0) return null;

                    const displayImage = product.image && product.image[0] ? product.image[0] : assets.apple_earphone_image;

                    return (
                      <tr key={itemId} className="border-b border-gray-100">
                        <td className="flex items-center gap-4 py-4 md:px-4 px-1">
                          <div>
                            <div className="rounded-lg overflow-hidden bg-gray-500/10 p-2">
                              <img
                                src={displayImage}
                                alt={product.name}
                                className="w-16 h-16 object-contain mix-blend-multiply"
                              />
                            </div>
                            <button
                              className="md:hidden text-xs text-blue-600 mt-1"
                              onClick={() => updateCartQuantity(product._id, 0)}
                            >
                              Remove
                            </button>
                          </div>
                          <div className="text-sm hidden md:block">
                            <p className="text-gray-800 font-medium">{product.name}</p>
                            <button
                              className="text-xs text-blue-600 mt-1 hover:underline"
                              onClick={() => updateCartQuantity(product._id, 0)}
                            >
                              Remove
                            </button>
                          </div>
                        </td>
                        <td className="py-4 md:px-4 px-1 text-gray-600">
                          {currency}
                          {product.offerPrice}
                        </td>
                        <td className="py-4 md:px-4 px-1">
                          <div className="flex items-center md:gap-2 gap-1">
                            <button
                              onClick={() =>
                                updateCartQuantity(
                                  product._id,
                                  cartItems[itemId] - 1
                                )
                              }
                            >
                              <img
                                src={assets.decrease_arrow}
                                alt="decrease_arrow"
                                className="w-4 h-4 hover:opacity-80"
                              />
                            </button>
                            <input
                              onChange={(e) =>
                                updateCartQuantity(
                                  product._id,
                                  Number(e.target.value)
                                )
                              }
                              type="number"
                              value={cartItems[itemId]}
                              className="w-8 border text-center appearance-none text-gray-700 bg-white"
                            />
                            <button onClick={() => addToCart(product._id)}>
                              <img
                                src={assets.increase_arrow}
                                alt="increase_arrow"
                                className="w-4 h-4 hover:opacity-80"
                              />
                            </button>
                          </div>
                        </td>
                        <td className="py-4 md:px-4 px-1 text-gray-600">
                          {currency}
                          {(product.offerPrice * cartItems[itemId]).toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <button
            onClick={() => router.push("/all-products")}
            className="group flex items-center mt-6 gap-2 text-blue-600 hover:text-blue-700 transition"
          >
            <img
              className="group-hover:-translate-x-1 transition"
              src={assets.arrow_right_icon_colored}
              alt="arrow_right_icon_colored"
            />
            Continue Shopping
          </button>
        </div>
        
        {!isCartEmpty && <CartSummary />}
      </div>
      <Footer />
    </>
  );
};

export default Cart;
