import React from "react";
import { assets } from "@/assets/assets";

const reviews = [
  {
    name: "Alex Johnson",
    role: "Verified Buyer",
    rating: 5,
    text: "Absolutely stunning quality! The Apple Earphones arrived quickly and the active noise cancellation is top notch. Highly recommend this store.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "Sarah Miller",
    role: "Tech Enthusiast",
    rating: 5,
    text: "The Bose headphones sound pristine and are extremely comfortable for my work-from-home shifts. Excellent service and zero page reloads on checkout!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  },
  {
    name: "David Chen",
    role: "Developer",
    rating: 4,
    text: "Got the PlayStation 5 here. Experience was very clean, local tracking worked and customer support helped with my address addition. 4.5/5!",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];

const CustomerReviews = () => {
  return (
    <div className="mt-20">
      <div className="flex flex-col items-center">
        <p className="text-3xl font-medium text-gray-800">
          Customer <span className="font-semibold text-blue-600">Reviews</span>
        </p>
        <div className="w-28 h-0.5 bg-blue-600 mt-2 rounded"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 md:px-14 px-4">
        {reviews.map((rev, index) => (
          <div
            key={index}
            className="flex flex-col justify-between p-6 border border-gray-100 rounded-xl bg-white shadow-sm hover:shadow-md transition duration-300 relative"
          >
            <div>
              {}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <img
                    key={i}
                    className="h-4 w-4"
                    src={i < rev.rating ? assets.star_icon : assets.star_dull_icon}
                    alt="star"
                  />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed italic">
                "{rev.text}"
              </p>
            </div>

            <div className="flex items-center gap-4 mt-6 border-t border-gray-100 pt-4">
              <img
                className="w-10 h-10 rounded-full object-cover"
                src={rev.avatar}
                alt={rev.name}
              />
              <div>
                <h4 className="font-semibold text-gray-800 text-sm">{rev.name}</h4>
                <p className="text-xs text-gray-400">{rev.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerReviews;
