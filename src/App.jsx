import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Home from "@/pages/Home";
import ProductDetails from "@/pages/ProductDetails";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import AddAddress from "@/pages/AddAddress";
import OrderPlaced from "@/pages/OrderPlaced";
import MyOrders from "@/pages/MyOrders";
import AllProducts from "@/pages/AllProducts";

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-850">
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/add-address" element={<AddAddress />} />
        <Route path="/order-placed" element={<OrderPlaced />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/all-products" element={<AllProducts />} />
      </Routes>
    </div>
  );
}

export default App;
