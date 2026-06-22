import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { products as productsDummyData, userDummyData, addressDummyData } from "@/assets/productData";

export const AppContext = createContext();

export const useAppContext = () => {
  return useContext(AppContext);
};

export const AppContextProvider = (props) => {
  const currency = "৳";
  const navigate = useNavigate();

  
  const router = {
    push: (path) => navigate(path),
    back: () => navigate(-1),
  };

  const [products] = useState(productsDummyData);
  const [user, setUser] = useState(userDummyData);
  const [userData, setUserData] = useState(userDummyData);
  const [isSeller, setIsSeller] = useState(false);

  
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : {};
  });

  
  const [userAddresses, setUserAddresses] = useState(() => {
    const savedAddresses = localStorage.getItem("userAddresses");
    return savedAddresses ? JSON.parse(savedAddresses) : addressDummyData;
  });

  
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("userAddresses", JSON.stringify(userAddresses));
  }, [userAddresses]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const getToken = async () => "mock-jwt-token";

  const fetchUserData = async () => {
    
    return { success: true, user: userData };
  };

  const fetchProductData = async () => {
    
    return { success: true, products };
  };

  const addToCart = (itemId, quantity = 1) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[itemId]) {
        updated[itemId] += quantity;
      } else {
        updated[itemId] = quantity;
      }
      toast.success("Item added to cart");
      return updated;
    });
  };

  const updateCartQuantity = (itemId, quantity) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (quantity <= 0) {
        delete updated[itemId];
      } else {
        updated[itemId] = quantity;
      }
      toast.success("Cart updated successfully");
      return updated;
    });
  };

  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItems) {
      if (cartItems[itemId] > 0) {
        totalCount += cartItems[itemId];
      }
    }
    return totalCount;
  };

  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItems) {
      const itemInfo = products.find((product) => product._id === itemId);
      if (itemInfo && cartItems[itemId] > 0) {
        totalAmount += itemInfo.offerPrice * cartItems[itemId];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  const addAddress = (newAddress) => {
    const addressWithId = {
      ...newAddress,
      _id: "addr_" + Date.now(),
      userId: user._id,
    };
    setUserAddresses((prev) => [...prev, addressWithId]);
    toast.success("Address added successfully");
    return addressWithId;
  };

  const placeOrder = (selectedAddress) => {
    const orderItems = Object.keys(cartItems)
      .map((key) => {
        const product = products.find((p) => p._id === key);
        return product ? { product, quantity: cartItems[key] } : null;
      })
      .filter((item) => item !== null && item.quantity > 0);

    if (orderItems.length === 0) {
      toast.error("Cart is empty");
      return false;
    }

    const totalAmount = getCartAmount();
    const taxAmount = Math.floor(totalAmount * 0.02);
    const finalAmount = totalAmount + taxAmount;

    const newOrder = {
      _id: "order_" + Date.now(),
      userId: user._id,
      items: orderItems,
      amount: finalAmount,
      address: selectedAddress,
      status: "Order Placed",
      date: Date.now(),
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems({});
    toast.success("Order placed successfully");
    return true;
  };

  const value = {
    user,
    setUser,
    getToken,
    currency,
    router,
    isSeller,
    setIsSeller,
    userData,
    setUserData,
    fetchUserData,
    products,
    fetchProductData,
    cartItems,
    setCartItems,
    addToCart,
    updateCartQuantity,
    getCartCount,
    getCartAmount,
    userAddresses,
    setUserAddresses,
    addAddress,
    orders,
    placeOrder,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
