import React, { useEffect, useState } from "react";
import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Loading from "@/components/Loading";
import Navbar from "@/components/Navbar";
import { useAppContext } from "@/context/AppContext";

const MyOrders = () => {
  const { currency, orders, user } = useAppContext();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <div className="flex flex-col justify-between px-6 md:px-16 lg:px-32 py-6 min-h-screen">
        <div className="space-y-5 flex-grow">
          <h2 className="text-xl font-medium mt-6 text-gray-800">My Orders</h2>
          
          {loading ? (
            <Loading />
          ) : !user ? (
            <p className="text-gray-500 text-sm">Please log in to view your orders.</p>
          ) : orders.length === 0 ? (
            <div className="py-12 border-t border-gray-300">
              <p className="text-gray-500 text-sm">You haven't placed any orders yet.</p>
            </div>
          ) : (
            <div className="max-w-5xl border-t border-gray-300 text-sm text-gray-700 divide-y divide-gray-200">
              {orders.map((order, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row gap-5 justify-between p-5"
                >
                  <div className="flex-1 flex gap-5 max-w-sm">
                    <img
                      className="w-12 h-12 md:w-16 md:h-16 object-contain self-start bg-gray-100 p-2 rounded"
                      src={assets.box_icon}
                      alt="box_icon"
                    />
                    <div className="flex flex-col gap-1.5">
                      <span className="font-medium text-base text-gray-900 leading-snug">
                        {order.items
                          .map((item) => `${item.product.name} x ${item.quantity}`)
                          .join(", ")}
                      </span>
                      <span className="text-xs text-gray-500">Items: {order.items.length}</span>
                    </div>
                  </div>
                  <div>
                    <p className="leading-relaxed">
                      <span className="font-medium text-gray-900">
                        {order.address.fullName}
                      </span>
                      <br />
                      <span className="text-gray-500 text-xs">{order.address.area}</span>
                      <br />
                      <span className="text-gray-500 text-xs">{`${order.address.city}, ${order.address.state}`}</span>
                      <br />
                      <span className="text-gray-500 text-xs">{order.address.phoneNumber}</span>
                    </p>
                  </div>
                  <p className="font-semibold my-auto text-gray-900 text-base">
                    {currency}
                    {order.amount}
                  </p>
                  <div>
                    <p className="flex flex-col gap-1 text-xs text-gray-500">
                      <span className="text-gray-700 font-medium">Method: COD</span>
                      <span>
                        Date: {new Date(order.date).toLocaleDateString()}
                      </span>
                      <span className="text-blue-600 font-semibold">Payment: Pending</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default MyOrders;
