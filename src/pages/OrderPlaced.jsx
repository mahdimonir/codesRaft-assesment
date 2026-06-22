import React, { useEffect } from "react";
import { assets } from "@/assets/assets";
import { useAppContext } from "@/context/AppContext";

const OrderPlaced = () => {
  const { router } = useAppContext();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/my-orders");
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen flex flex-col justify-center items-center gap-5 bg-white text-gray-800">
      <div className="flex justify-center items-center relative">
        <img className="absolute p-5 w-16 h-16 object-contain" src={assets.checkmark} alt="checkmark" />
        <div className="animate-spin rounded-full h-24 w-24 border-4 border-t-green-300 border-gray-200"></div>
      </div>
      <div className="text-center text-2xl font-semibold">
        Order Placed Successfully
      </div>
      <p className="text-gray-500 text-sm">Redirecting to order history in 5 seconds...</p>
    </div>
  );
};

export default OrderPlaced;
