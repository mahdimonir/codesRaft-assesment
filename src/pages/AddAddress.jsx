import React, { useState } from "react";
import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useAppContext } from "@/context/AppContext";
import toast from "react-hot-toast";

const AddAddress = () => {
  const { addAddress, router } = useAppContext();

  const [address, setAddress] = useState({
    fullName: "",
    phoneNumber: "",
    zipcode: "",
    area: "",
    city: "",
    state: "",
  });

  const onSubmitHandler = (e) => {
    e.preventDefault();
    
    
    if (
      !address.fullName ||
      !address.phoneNumber ||
      !address.zipcode ||
      !address.area ||
      !address.city ||
      !address.state
    ) {
      return toast.error("Please fill in all address fields");
    }

    addAddress(address);
    router.push("/checkout");
  };

  return (
    <>
      <Navbar />
      <div className="px-6 md:px-16 lg:px-32 py-16 flex flex-col md:flex-row justify-between min-h-[70vh]">
        <form onSubmit={onSubmitHandler} className="w-full md:w-1/2">
          <p className="text-2xl md:text-3xl text-gray-500">
            Add Shipping{" "}
            <span className="font-semibold text-blue-600">Address</span>
          </p>
          <div className="space-y-3 max-w-sm mt-10">
            <input
              className="px-3 py-2.5 focus:border-blue-500 transition border border-gray-300 rounded outline-none w-full text-gray-700 bg-white"
              type="text"
              placeholder="Full name"
              onChange={(e) =>
                setAddress({ ...address, fullName: e.target.value })
              }
              value={address.fullName}
              required
            />
            <input
              className="px-3 py-2.5 focus:border-blue-500 transition border border-gray-300 rounded outline-none w-full text-gray-700 bg-white"
              type="text"
              placeholder="Phone number"
              onChange={(e) =>
                setAddress({ ...address, phoneNumber: e.target.value })
              }
              value={address.phoneNumber}
              required
            />
            <input
              className="px-3 py-2.5 focus:border-blue-500 transition border border-gray-300 rounded outline-none w-full text-gray-700 bg-white"
              type="text"
              placeholder="Zip code"
              onChange={(e) =>
                setAddress({ ...address, zipcode: e.target.value })
              }
              value={address.zipcode}
              required
            />
            <textarea
              className="px-3 py-2.5 focus:border-blue-500 transition border border-gray-300 rounded outline-none w-full text-gray-700 bg-white resize-none"
              rows={4}
              placeholder="Address (Area and Street)"
              onChange={(e) => setAddress({ ...address, area: e.target.value })}
              value={address.area}
              required
            ></textarea>
            <div className="flex space-x-3">
              <input
                className="px-3 py-2.5 focus:border-blue-500 transition border border-gray-300 rounded outline-none w-full text-gray-700 bg-white"
                type="text"
                placeholder="City/District/Town"
                onChange={(e) =>
                  setAddress({ ...address, city: e.target.value })
                }
                value={address.city}
                required
              />
              <input
                className="px-3 py-2.5 focus:border-blue-500 transition border border-gray-300 rounded outline-none w-full text-gray-700 bg-white"
                type="text"
                placeholder="State"
                onChange={(e) =>
                  setAddress({ ...address, state: e.target.value })
                }
                value={address.state}
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="max-w-sm w-full mt-6 bg-blue-600 text-white py-3 hover:bg-blue-700 uppercase font-medium transition rounded"
          >
            Save address
          </button>
        </form>
        <div className="hidden md:flex md:w-1/2 items-center justify-center">
          <img
            className="max-w-xs lg:max-w-sm"
            src={assets.my_location_image}
            alt="my_location_image"
          />
        </div>
      </div>
      <Footer />
    </>
  );
};

export default AddAddress;
